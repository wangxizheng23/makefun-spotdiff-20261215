import {
  BASE_FIND_POINTS,
  COMBO_WINDOW,
  DIFFS_PER_LEVEL,
  HINT_COST,
  HINT_DURATION,
  MAX_COMBO,
  MAX_HEARTS,
  MAX_HINTS,
  PANEL_H,
  PANEL_W,
  STORAGE_BEST_KEY,
  TIME_BONUS_PER_SEC,
  WRONG_TIME_PENALTY,
} from './config.js';
import { LEVELS, getLevel } from './levels.js';

function getDefaultStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export class MirrorMarketGame {
  constructor({ seed = 1, storage = getDefaultStorage(), onEvent = null } = {}) {
    this.seed = seed;
    this.storage = storage;
    this.onEvent = onEvent;

    this.state = 'title';
    this.levelIndex = 0;
    this.score = 0;
    this.bestScore = this._loadBestScore();
    this.hintsLeft = MAX_HINTS;

    this.hearts = MAX_HEARTS;
    this.timeLeft = LEVELS[0].timeLimit;
    this.foundIds = new Set();

    this.streak = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.bestCombo = 1;

    this.totalClicks = 0;
    this.totalFinds = 0;
    this.totalTimeUsed = 0;
    this.lastLevelBonus = 0;
    this.failReason = null;

    this.activeHint = null;
    this.popups = [];
    this.ripples = [];
    this.findAnims = {};
    this.animTime = 0;

    this.cursor = {
      panel: 'left',
      x: PANEL_W / 2,
      y: PANEL_H / 2,
      visible: false,
    };
  }

  get level() {
    return getLevel(this.levelIndex);
  }

  get foundCount() {
    return this.foundIds.size;
  }

  get remainingCount() {
    return DIFFS_PER_LEVEL - this.foundIds.size;
  }

  get accuracy() {
    if (this.totalClicks === 0) return 1;
    return this.totalFinds / this.totalClicks;
  }

  _emit(type, payload = {}) {
    if (typeof this.onEvent === 'function') {
      this.onEvent(type, payload);
    }
  }

  _loadBestScore() {
    if (!this.storage) return 0;
    try {
      const raw = this.storage.getItem(STORAGE_BEST_KEY);
      const val = Number.parseInt(raw ?? '0', 10);
      return Number.isFinite(val) && val > 0 ? val : 0;
    } catch {
      return 0;
    }
  }

  _saveBestScore(score) {
    if (score > this.bestScore) {
      this.bestScore = score;
    }
    if (!this.storage) return;
    try {
      this.storage.setItem(STORAGE_BEST_KEY, String(this.bestScore));
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }

  startRun(startLevelIndex = 0) {
    const idx = Math.max(0, Math.min(LEVELS.length - 1, startLevelIndex));
    this.score = 0;
    this.hintsLeft = MAX_HINTS;
    this.bestCombo = 1;
    this.totalClicks = 0;
    this.totalFinds = 0;
    this.totalTimeUsed = 0;
    this.lastLevelBonus = 0;
    this.failReason = null;
    this.startLevel(idx);
  }

  startLevel(index) {
    this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    this.state = 'playing';
    this.hearts = MAX_HEARTS;
    this.timeLeft = this.level.timeLimit;
    this.foundIds = new Set();
    this.streak = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.activeHint = null;
    this.popups = [];
    this.ripples = [];
    this.findAnims = {};
    this.failReason = null;
    this._emit('level_start', { levelIndex: this.levelIndex });
  }

  retryLevel() {
    this.streak = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.startLevel(this.levelIndex);
  }

  nextLevel() {
    if (this.levelIndex < LEVELS.length - 1) {
      this.startLevel(this.levelIndex + 1);
    } else {
      this.state = 'ledger';
    }
  }

  togglePause() {
    if (this.state === 'playing') {
      this.state = 'paused';
      this._emit('pause', { paused: true });
      return true;
    }
    if (this.state === 'paused') {
      this.state = 'playing';
      this._emit('pause', { paused: false });
      return false;
    }
    return false;
  }

  moveCursor(dx, dy, dt) {
    if (this.state !== 'playing') return;
    this.cursor.visible = true;
    const minX = 16;
    const maxX = PANEL_W - 16;
    let nx = this.cursor.x + dx * dt;
    let ny = this.cursor.y + dy * dt;
    if (nx > maxX && this.cursor.panel === 'left') {
      this.cursor.panel = 'right';
      nx = minX + (nx - maxX);
    } else if (nx < minX && this.cursor.panel === 'right') {
      this.cursor.panel = 'left';
      nx = maxX - (minX - nx);
    }
    this.cursor.x = Math.max(minX, Math.min(maxX, nx));
    this.cursor.y = Math.max(16, Math.min(PANEL_H - 16, ny));
  }

  switchCursorPanel() {
    this.cursor.visible = true;
    this.cursor.panel = this.cursor.panel === 'left' ? 'right' : 'left';
  }

  clickAtCursor() {
    if (this.state !== 'playing') return { outcome: 'ignored' };
    if (!this.cursor.visible) {
      this.cursor.visible = true;
      return { outcome: 'ignored' };
    }
    return this.handlePanelClick(this.cursor.panel, this.cursor.x, this.cursor.y);
  }

  handlePanelClick(panel, px, py) {
    if (this.state !== 'playing') return { outcome: 'ignored' };
    if (px < 0 || px > PANEL_W || py < 0 || py > PANEL_H) {
      return { outcome: 'ignored' };
    }

    const diffs = this.level.differences;
    let hitUnfound = null;
    let bestDist = Infinity;
    let hitFound = false;

    for (const d of diffs) {
      const dist = Math.hypot(px - d.x, py - d.y);
      if (dist <= d.r) {
        if (this.foundIds.has(d.id)) {
          hitFound = true;
        } else if (dist < bestDist) {
          bestDist = dist;
          hitUnfound = d;
        }
      }
    }

    if (!hitUnfound && hitFound) {
      return { outcome: 'already' };
    }

    this.totalClicks += 1;

    if (hitUnfound) {
      this.totalFinds += 1;
      this.foundIds.add(hitUnfound.id);
      this.findAnims[hitUnfound.id] = 0;

      if (this.activeHint && this.activeHint.diffId === hitUnfound.id) {
        this.activeHint = null;
      }

      if (this.comboTimer > 0) {
        this.streak += 1;
      } else {
        this.streak = 1;
      }
      this.combo = Math.min(MAX_COMBO, this.streak);
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      this.comboTimer = COMBO_WINDOW;

      const points = BASE_FIND_POINTS * this.combo;
      this.score += points;

      const label = this.combo > 1 ? `+${points}  x${this.combo}!` : `+${points}`;
      this.popups.push({
        panel,
        x: hitUnfound.x,
        y: Math.max(36, hitUnfound.y - 26),
        text: label,
        color: '#ffe066',
        age: 0,
        duration: 1.25,
      });

      this._emit('found', { diff: hitUnfound, points, combo: this.combo });

      if (this.foundIds.size >= diffs.length) {
        const timeBonus = Math.round(this.timeLeft * TIME_BONUS_PER_SEC);
        this.score += timeBonus;
        this.lastLevelBonus = timeBonus;
        this.totalTimeUsed += Math.max(0, this.level.timeLimit - this.timeLeft);

        if (this.levelIndex >= LEVELS.length - 1) {
          this._saveBestScore(this.score);
          this.state = 'ledger';
          this._emit('win', { score: this.score, timeBonus });
        } else {
          this.state = 'clear';
          this._emit('clear', { levelIndex: this.levelIndex, timeBonus });
        }
      }

      return { outcome: 'found', diff: hitUnfound, points, combo: this.combo };
    }

    // Wrong click penalty
    this.hearts = Math.max(0, this.hearts - 1);
    this.timeLeft = Math.max(0, this.timeLeft - WRONG_TIME_PENALTY);
    this.streak = 0;
    this.combo = 1;
    this.comboTimer = 0;

    this.ripples.push({
      panel,
      x: px,
      y: py,
      age: 0,
      duration: 1.2,
    });
    this.popups.push({
      panel,
      x: px,
      y: Math.max(36, py - 24),
      text: `-1♥  -${WRONG_TIME_PENALTY}s`,
      color: '#ff5d6e',
      age: 0,
      duration: 1.15,
    });

    this._emit('wrong', { hearts: this.hearts, timeLeft: this.timeLeft });

    if (this.hearts <= 0 || this.timeLeft <= 0) {
      this.failReason = this.hearts <= 0 ? 'hearts' : 'time';
      this.totalTimeUsed += Math.max(0, this.level.timeLimit - this.timeLeft);
      this.state = 'gameover';
      this._emit('gameover', { reason: this.failReason });
    }

    return { outcome: 'wrong', hearts: this.hearts, timeLeft: this.timeLeft };
  }

  useHint() {
    if (this.state !== 'playing') return { ok: false, reason: 'not_playing' };
    if (this.hintsLeft <= 0) return { ok: false, reason: 'no_hints' };

    const candidates = this.level.differences.filter((d) => !this.foundIds.has(d.id));
    if (candidates.length === 0) return { ok: false, reason: 'none_left' };
    if (this.activeHint && candidates.length === 1 && candidates[0].id === this.activeHint.diffId) {
      return { ok: false, reason: 'already_hinted' };
    }

    const target = candidates.find((d) => !this.activeHint || d.id !== this.activeHint.diffId) ?? candidates[0];
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - HINT_COST);
    this.streak = 0;
    this.combo = 1;
    this.comboTimer = 0;

    this.activeHint = {
      diffId: target.id,
      x: target.x,
      y: target.y,
      r: target.r,
      timer: HINT_DURATION,
    };

    this.popups.push({
      panel: 'left',
      x: target.x,
      y: Math.max(36, target.y - 34),
      text: `HINT -${HINT_COST}`,
      color: '#5ce1ff',
      age: 0,
      duration: 1.3,
    });

    this._emit('hint', { diff: target, hintsLeft: this.hintsLeft });
    return { ok: true, diff: target };
  }

  getGrade() {
    const acc = this.accuracy;
    if (this.score >= 25000 && acc >= 0.85) return 'S';
    if (this.score >= 18000 && acc >= 0.72) return 'A';
    if (this.score >= 11000 && acc >= 0.55) return 'B';
    return 'C';
  }

  tick(dt) {
    const clamped = Math.max(0, Math.min(0.1, dt));
    this.animTime += clamped;

    for (const id of Object.keys(this.findAnims)) {
      this.findAnims[id] = Math.min(1, this.findAnims[id] + clamped * 3.5);
    }

    this.popups = this.popups.filter((p) => {
      p.age += clamped;
      return p.age < p.duration;
    });

    this.ripples = this.ripples.filter((r) => {
      r.age += clamped;
      return r.age < r.duration;
    });

    if (this.state !== 'playing') return;

    this.timeLeft = Math.max(0, this.timeLeft - clamped);

    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - clamped);
      if (this.comboTimer === 0) {
        this.streak = 0;
        this.combo = 1;
      }
    }

    if (this.activeHint) {
      this.activeHint.timer = Math.max(0, this.activeHint.timer - clamped);
      if (this.activeHint.timer === 0) {
        this.activeHint = null;
      }
    }

    if (this.timeLeft <= 0) {
      this.failReason = 'time';
      this.totalTimeUsed += this.level.timeLimit;
      this.state = 'gameover';
      this._emit('gameover', { reason: 'time' });
    }
  }
}
