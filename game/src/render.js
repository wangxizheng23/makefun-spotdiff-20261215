import {
  CANVAS_H,
  CANVAS_W,
  GUTTER_W,
  GUTTER_X,
  LEFT_PANEL_X,
  PALETTE,
  PANEL_H,
  PANEL_W,
  PANEL_Y,
  RIGHT_PANEL_X,
} from './config.js';
import { LEVELS } from './levels.js';
import { drawLevelScene } from './scenes.js';
import { roundRectPath } from './draw-helpers.js';
import { drawHud } from './hud.js';

function drawFoundMarker(ctx, x, y, r, animProgress = 1) {
  const pulse = 0.94 + Math.sin(animProgress * Math.PI) * 0.14;
  const ringR = Math.max(24, r * 0.78) * (animProgress < 1 ? pulse : 1);

  ctx.save();
  // Dark outer halo for contrast on bright skies/snow
  ctx.strokeStyle = 'rgba(15, 22, 38, 0.72)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(x, y, ringR, 0, Math.PI * 2);
  ctx.stroke();

  // Thick bright gold ring
  ctx.strokeStyle = '#ffd23f';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(x, y, ringR, 0, Math.PI * 2);
  ctx.stroke();

  // Checkmark badge on upper-right edge
  const bx = x + ringR * 0.72;
  const by = y - ringR * 0.72;
  ctx.fillStyle = PALETTE.emerald;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(bx, by, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 5, by + 0.5);
  ctx.lineTo(bx - 1, by + 4.5);
  ctx.lineTo(bx + 5.5, by - 4);
  ctx.stroke();
  ctx.restore();
}

function drawHintMarker(ctx, hint, animTime) {
  const wave = (Math.sin(animTime * 6.5) + 1) * 0.5;
  const r1 = hint.r * (0.88 + wave * 0.24);
  const r2 = hint.r * (1.08 + (1 - wave) * 0.18);

  ctx.save();
  ctx.strokeStyle = 'rgba(12, 20, 38, 0.75)';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(hint.x, hint.y, r1, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.cyan;
  ctx.lineWidth = 5;
  ctx.setLineDash([12, 6]);
  ctx.beginPath();
  ctx.arc(hint.x, hint.y, r1, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(54, 217, 255, 0.58)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(hint.x, hint.y, r2, 0, Math.PI * 2);
  ctx.stroke();

  roundRectPath(ctx, hint.x - 28, Math.max(8, hint.y - r1 - 26), 56, 22, 6);
  ctx.fillStyle = PALETTE.cyan;
  ctx.fill();
  ctx.strokeStyle = '#0b1829';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#091524';
  ctx.font = '900 13px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HINT', hint.x, Math.max(19, hint.y - r1 - 15));
  ctx.restore();
}

function drawWrongRipple(ctx, ripple) {
  const t = Math.min(1, ripple.age / ripple.duration);
  const alpha = 1 - t * 0.65;
  const rad = 18 + t * 34;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(ripple.x, ripple.y, rad, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.crimson;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(ripple.x, ripple.y, rad, 0, Math.PI * 2);
  ctx.stroke();

  // Bold X badge
  ctx.fillStyle = PALETTE.crimson;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(ripple.x, ripple.y, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(ripple.x - 7, ripple.y - 7);
  ctx.lineTo(ripple.x + 7, ripple.y + 7);
  ctx.moveTo(ripple.x + 7, ripple.y - 7);
  ctx.lineTo(ripple.x - 7, ripple.y + 7);
  ctx.stroke();
  ctx.restore();
}

function drawMagnifierCursor(ctx, cursor) {
  ctx.save();
  ctx.translate(cursor.x, cursor.y);
  ctx.strokeStyle = '#0f1626';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.cyan;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.stroke();

  // Handle
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(16, 16);
  ctx.lineTo(29, 29);
  ctx.stroke();

  // Center dot
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawOverlayButton(ctx, x, y, w, h, label, bg, border = '#fff4c2', fg = '#121826') {
  roundRectPath(ctx, x, y, w, h, 12);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.font = '900 21px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  return { x, y, w, h };
}

function drawTitleOverlay(ctx, game, buttons) {
  ctx.fillStyle = 'rgba(11, 17, 32, 0.72)';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  const cx = CANVAS_W / 2;
  roundRectPath(ctx, cx - 430, 56, 860, 608, 22);
  ctx.fillStyle = '#141e38';
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '900 56px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText('MIRROR MARKET', cx, 118);

  ctx.fillStyle = '#cfe0ff';
  ctx.font = '700 20px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText('Spot 7 differences per scene across 6 illustrated worlds', cx, 162);

  // How to Play strip
  const tips = [
    ['SPOT 7 DIFFERENCES', 'Click either side on color swaps, signs & missing props'],
    ['BUILD x5 COMBOS', 'Fast consecutive finds multiply points up to x5'],
    ['3 HEARTS · 3 HINTS', 'Wrong clicks cost 1♥ & -5s · Press H for a hint'],
  ];
  for (let i = 0; i < 3; i++) {
    const bx = cx - 392 + i * 268;
    roundRectPath(ctx, bx, 196, 252, 92, 12);
    ctx.fillStyle = '#1d2b4d';
    ctx.fill();
    ctx.strokeStyle = '#3b538a';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = PALETTE.gold;
    ctx.font = '900 15px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(tips[i][0], bx + 126, 222);

    ctx.fillStyle = '#e5eefc';
    ctx.font = '600 13px "Trebuchet MS", "Segoe UI", sans-serif';
    const words = tips[i][1].split(' ');
    const mid = Math.ceil(words.length / 2);
    ctx.fillText(words.slice(0, mid).join(' '), bx + 126, 248);
    ctx.fillText(words.slice(mid).join(' '), bx + 126, 268);
  }

  // 6 Level Preview Cards (clickable)
  ctx.fillStyle = '#9db4df';
  ctx.font = '800 14px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText('SELECT A SCENE OR PRESS ENTER TO START FROM LEVEL 1', cx, 314);

  for (let i = 0; i < LEVELS.length; i++) {
    const lv = LEVELS[i];
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cw = 252;
    const ch = 92;
    const lx = cx - 392 + col * 268;
    const ly = 334 + row * 106;

    roundRectPath(ctx, lx, ly, cw, ch, 12);
    ctx.fillStyle = '#1b2847';
    ctx.fill();
    ctx.strokeStyle = lv.accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = lv.accent;
    ctx.font = '900 14px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(`SCENE ${lv.number} · ${lv.timeLimit}s`, lx + 16, ly + 25);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 20px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(lv.name, lx + 16, ly + 50);

    ctx.fillStyle = '#b4c6e7';
    ctx.font = '600 13px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(lv.subtitle, lx + 16, ly + 73);

    buttons.push({ id: `start_level_${i}`, x: lx, y: ly, w: cw, h: ch });
  }

  // Best score & Primary Play Button
  ctx.textAlign = 'center';
  if (game.bestScore > 0) {
    ctx.fillStyle = '#ffe58f';
    ctx.font = '800 16px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(`BEST SCORE: ${game.bestScore.toLocaleString('en-US')}`, cx, 566);
  }

  const playBtn = drawOverlayButton(ctx, cx - 150, 584, 300, 56, 'START HUNT  [ENTER]', PALETTE.gold);
  buttons.push({ id: 'play', ...playBtn });
}

function drawLedgerOverlay(ctx, game, buttons) {
  // Compact centered ledger card so Moonlit Fair panels & found rings stay clearly visible on both sides!
  const w = 480;
  const h = 420;
  const x = (CANVAS_W - w) / 2;
  const y = 172;
  const cx = CANVAS_W / 2;

  ctx.save();
  ctx.fillStyle = 'rgba(10, 15, 30, 0.35)';
  ctx.fillRect(0, 80, CANVAS_W, CANVAS_H - 114);

  roundRectPath(ctx, x, y, w, h, 20);
  ctx.fillStyle = 'rgba(19, 28, 52, 0.94)';
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '900 24px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText('FINAL LEDGER · ALL 6 SCENES CLEAR!', cx, y + 36);

  // Huge Grade Medallion
  const grade = game.getGrade();
  roundRectPath(ctx, cx - 56, y + 62, 112, 102, 18);
  ctx.fillStyle = '#253661';
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.fillStyle = '#ffe066';
  ctx.font = '900 74px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText(grade, cx, y + 116);

  // Stats Grid
  const accPct = `${Math.round(game.accuracy * 100)}%`;
  const mins = Math.floor(game.totalTimeUsed / 60);
  const secs = Math.round(game.totalTimeUsed % 60);
  const timeStr = `${mins}m ${String(secs).padStart(2, '0')}s`;

  const stats = [
    ['TOTAL SCORE', game.score.toLocaleString('en-US')],
    ['ACCURACY', accPct],
    ['BEST COMBO', `x${game.bestCombo}`],
    ['TIME USED', timeStr],
  ];

  for (let i = 0; i < stats.length; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const sx = x + 28 + col * 220;
    const sy = y + 182 + row * 72;
    roundRectPath(ctx, sx, sy, 204, 60, 10);
    ctx.fillStyle = '#1b2847';
    ctx.fill();
    ctx.strokeStyle = '#3c5387';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = '#9bb0da';
    ctx.font = '800 13px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(stats[i][0], sx + 102, sy + 18);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 24px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(stats[i][1], sx + 102, sy + 42);
  }

  ctx.fillStyle = '#a8f5cc';
  ctx.font = '800 16px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText(`BEST RECORD: ${game.bestScore.toLocaleString('en-US')}`, cx, y + 338);

  const restartBtn = drawOverlayButton(ctx, cx - 135, y + 356, 270, 48, 'PLAY AGAIN  [ENTER]', PALETTE.gold);
  buttons.push({ id: 'restart', ...restartBtn });
  ctx.restore();
}

function drawModalOverlay(ctx, game, buttons) {
  const cx = CANVAS_W / 2;
  const cy = CANVAS_H / 2 + 10;

  ctx.fillStyle = 'rgba(10, 15, 30, 0.56)';
  ctx.fillRect(0, 80, CANVAS_W, CANVAS_H - 114);

  roundRectPath(ctx, cx - 230, cy - 150, 460, 300, 20);
  ctx.fillStyle = '#141e38';
  ctx.fill();
  ctx.strokeStyle = game.state === 'gameover' ? PALETTE.crimson : PALETTE.gold;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (game.state === 'paused') {
    ctx.fillStyle = PALETTE.gold;
    ctx.font = '900 40px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText('PAUSED', cx, cy - 78);
    ctx.fillStyle = '#cfe0ff';
    ctx.font = '700 18px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(`${game.level.name} · ${game.remainingCount} differences left`, cx, cy - 30);
    const resBtn = drawOverlayButton(ctx, cx - 130, cy + 8, 260, 50, 'RESUME  [P]', PALETTE.emerald, '#d8ffe8');
    const rstBtn = drawOverlayButton(ctx, cx - 130, cy + 72, 260, 46, 'RESTART RUN  [R]', '#2a395e', '#748ec4', '#ffffff');
    buttons.push({ id: 'resume', ...resBtn }, { id: 'restart', ...rstBtn });
  } else if (game.state === 'clear') {
    ctx.fillStyle = PALETTE.emerald;
    ctx.font = '900 36px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText('SCENE CLEAR!', cx, cy - 92);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 22px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(`${game.level.name} Complete`, cx, cy - 48);
    ctx.fillStyle = PALETTE.gold;
    ctx.font = '900 24px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(`TIME BONUS +${game.lastLevelBonus.toLocaleString('en-US')}`, cx, cy - 4);
    ctx.fillStyle = '#cfe0ff';
    ctx.font = '700 18px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(`Total Score: ${game.score.toLocaleString('en-US')}`, cx, cy + 32);
    const nextBtn = drawOverlayButton(ctx, cx - 140, cy + 68, 280, 52, 'NEXT SCENE  [ENTER]', PALETTE.gold);
    buttons.push({ id: 'next', ...nextBtn });
  } else if (game.state === 'gameover') {
    ctx.fillStyle = PALETTE.crimson;
    ctx.font = '900 38px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(game.failReason === 'hearts' ? 'OUT OF HEARTS!' : "TIME'S UP!", cx, cy - 92);
    ctx.fillStyle = '#e5eefc';
    ctx.font = '700 20px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.fillText(`Found ${game.foundCount} / 7 in ${game.level.name}`, cx, cy - 42);
    const retryBtn = drawOverlayButton(ctx, cx - 135, cy + 4, 270, 52, 'RETRY LEVEL  [ENTER]', PALETTE.gold);
    const restartBtn = drawOverlayButton(ctx, cx - 135, cy + 72, 270, 46, 'RESTART RUN  [R]', '#2a395e', '#748ec4', '#ffffff');
    buttons.push({ id: 'retry', ...retryBtn }, { id: 'restart', ...restartBtn });
  }
}

function drawPopup(ctx, popup) {
  const t = Math.min(1, popup.age / popup.duration);
  const alpha = 1 - Math.pow(t, 2);
  const py = popup.y - t * 24;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = '900 24px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 5;
  ctx.strokeText(popup.text, popup.x, py);
  ctx.fillStyle = popup.color;
  ctx.fillText(popup.text, popup.x, py);
  ctx.restore();
}

function renderPanel(ctx, game, panelSide, xOffset) {
  ctx.save();
  ctx.translate(xOffset, PANEL_Y);

  // Panel frame shadow & clip
  roundRectPath(ctx, 0, 0, PANEL_W, PANEL_H, 12);
  ctx.save();
  ctx.clip();

  drawLevelScene(ctx, game.level.id, {
    width: PANEL_W,
    height: PANEL_H,
    isRight: panelSide === 'right',
    seed: game.seed,
  });

  // Found markers on BOTH panels
  for (const diff of game.level.differences) {
    if (game.foundIds.has(diff.id)) {
      drawFoundMarker(ctx, diff.x, diff.y, diff.r, game.findAnims[diff.id] ?? 1);
    }
  }

  // Active Hint Pulse Ring on BOTH panels
  if (game.activeHint && !game.foundIds.has(game.activeHint.diffId)) {
    drawHintMarker(ctx, game.activeHint, game.animTime);
  }

  // Wrong click ripples
  for (const ripple of game.ripples) {
    if (ripple.panel === panelSide) {
      drawWrongRipple(ctx, ripple);
    }
  }

  // Floating score/penalty popups
  for (const popup of game.popups) {
    if (popup.panel === panelSide) {
      drawPopup(ctx, popup);
    }
  }

  // Keyboard magnifier cursor
  if (game.state === 'playing' && game.cursor.visible && game.cursor.panel === panelSide) {
    drawMagnifierCursor(ctx, game.cursor);
  }

  ctx.restore();

  // Crisp frame border + corner label
  roundRectPath(ctx, 0, 0, PANEL_W, PANEL_H, 12);
  ctx.strokeStyle = PALETTE.frameBorder;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  roundRectPath(ctx, 10, 10, 118, 28, 7);
  ctx.fillStyle = 'rgba(15, 22, 38, 0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(248, 210, 119, 0.65)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#fdf8ee';
  ctx.font = '800 13px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(panelSide === 'left' ? 'ORIGINAL' : 'MIRROR', 69, 25);

  ctx.restore();
}

export function renderFrame(ctx, game, { muted = false } = {}) {
  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Render Left and Right panels side-by-side
  renderPanel(ctx, game, 'left', LEFT_PANEL_X);
  renderPanel(ctx, game, 'right', RIGHT_PANEL_X);

  // Center gutter divider emblem
  const gx = GUTTER_X + GUTTER_W / 2;
  ctx.fillStyle = '#29375a';
  ctx.fillRect(gx - 2, PANEL_Y + 18, 4, PANEL_H - 36);
  roundRectPath(ctx, GUTTER_X + 3, PANEL_Y + PANEL_H / 2 - 22, GUTTER_W - 6, 44, 8);
  ctx.fillStyle = '#1b2642';
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '900 13px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VS', gx, PANEL_Y + PANEL_H / 2 + 1);

  const hudButtons = drawHud(ctx, game, muted);
  const overlayButtons = [];

  if (game.state === 'title') {
    drawTitleOverlay(ctx, game, overlayButtons);
  } else if (game.state === 'ledger') {
    drawLedgerOverlay(ctx, game, overlayButtons);
  } else if (game.state === 'paused' || game.state === 'clear' || game.state === 'gameover') {
    drawModalOverlay(ctx, game, overlayButtons);
  }

  return [...overlayButtons, ...hudButtons];
}
