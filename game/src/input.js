import {
  CANVAS_H,
  CANVAS_W,
  CURSOR_SPEED,
  LEFT_PANEL_X,
  PANEL_H,
  PANEL_W,
  PANEL_Y,
  RIGHT_PANEL_X,
} from './config.js';

export function mapClientToCanvas(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return { x: -1, y: -1 };
  const scale = Math.min(rect.width / CANVAS_W, rect.height / CANVAS_H);
  const drawnW = CANVAS_W * scale;
  const drawnH = CANVAS_H * scale;
  const offsetX = rect.left + (rect.width - drawnW) / 2;
  const offsetY = rect.top + (rect.height - drawnH) / 2;
  return {
    x: (clientX - offsetX) / scale,
    y: (clientY - offsetY) / scale,
  };
}

export class InputController {
  constructor({ canvas, game, sound, getButtons, isShotMode = false }) {
    this.canvas = canvas;
    this.game = game;
    this.sound = sound;
    this.getButtons = getButtons;
    this.isShotMode = isShotMode;
    this.keysDown = new Set();

    this._onPointerDown = this._onPointerDown.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);
    this._onKeyUp = this._onKeyUp.bind(this);

    canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
  }

  destroy() {
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
  }

  _handleButton(id) {
    if (id === 'hint') {
      this.game.useHint();
    } else if (id === 'mute') {
      this.sound.toggleMute();
    } else if (id === 'pause' || id === 'resume') {
      this.game.togglePause();
    } else if (id === 'play') {
      this.game.startRun(0);
    } else if (id === 'next') {
      this.game.nextLevel();
    } else if (id === 'retry') {
      this.game.retryLevel();
    } else if (id === 'restart') {
      this.game.startRun(0);
    } else if (id.startsWith('start_level_')) {
      const idx = Number.parseInt(id.replace('start_level_', ''), 10);
      if (Number.isFinite(idx)) this.game.startRun(idx);
    }
  }

  _onPointerDown(e) {
    if (this.isShotMode) return;
    const { x, y } = mapClientToCanvas(this.canvas, e.clientX, e.clientY);
    if (x < 0 || x > CANVAS_W || y < 0 || y > CANVAS_H) return;

    const buttons = this.getButtons();
    for (const btn of buttons) {
      if (x >= btn.x && x <= btn.x + btn.w && y >= btn.y && y <= btn.y + btn.h) {
        this._handleButton(btn.id);
        return;
      }
    }

    if (this.game.state !== 'playing') return;

    if (y >= PANEL_Y && y <= PANEL_Y + PANEL_H) {
      if (x >= LEFT_PANEL_X && x <= LEFT_PANEL_X + PANEL_W) {
        this.game.cursor.visible = false;
        this.game.handlePanelClick('left', x - LEFT_PANEL_X, y - PANEL_Y);
      } else if (x >= RIGHT_PANEL_X && x <= RIGHT_PANEL_X + PANEL_W) {
        this.game.cursor.visible = false;
        this.game.handlePanelClick('right', x - RIGHT_PANEL_X, y - PANEL_Y);
      }
    }
  }

  _onKeyDown(e) {
    if (this.isShotMode) return;
    const key = e.key;
    const lower = key.toLowerCase();

    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Tab'].includes(key)) {
      e.preventDefault();
    }

    this.keysDown.add(lower);

    if (lower === 'm') {
      this.sound.toggleMute();
      return;
    }

    if (lower === 'p' || key === 'Escape') {
      this.game.togglePause();
      return;
    }

    if (lower === 'r') {
      this.game.startRun(0);
      return;
    }

    if (lower === 'h') {
      this.game.useHint();
      return;
    }

    if (key === 'Tab' && this.game.state === 'playing') {
      this.game.switchCursorPanel();
      return;
    }

    if (key === 'Enter' || key === ' ') {
      if (this.game.state === 'title') {
        this.game.startRun(0);
      } else if (this.game.state === 'clear') {
        this.game.nextLevel();
      } else if (this.game.state === 'gameover') {
        this.game.retryLevel();
      } else if (this.game.state === 'ledger') {
        this.game.startRun(0);
      } else if (this.game.state === 'playing') {
        this.game.clickAtCursor();
      }
    }
  }

  _onKeyUp(e) {
    this.keysDown.delete(e.key.toLowerCase());
  }

  update(dt) {
    if (this.isShotMode || this.game.state !== 'playing') return;
    let dx = 0;
    let dy = 0;
    if (this.keysDown.has('arrowleft') || this.keysDown.has('a')) dx -= 1;
    if (this.keysDown.has('arrowright') || this.keysDown.has('d')) dx += 1;
    if (this.keysDown.has('arrowup') || this.keysDown.has('w')) dy -= 1;
    if (this.keysDown.has('arrowdown') || this.keysDown.has('s')) dy += 1;
    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      this.game.moveCursor((dx / len) * CURSOR_SPEED, (dy / len) * CURSOR_SPEED, dt);
    }
  }
}
