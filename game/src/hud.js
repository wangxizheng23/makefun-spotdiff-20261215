import { CANVAS_H, CANVAS_W, FOOTER_H, HUD_H, PALETTE } from './config.js';
import { LEVELS } from './levels.js';
import { roundRectPath } from './draw-helpers.js';

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function drawHeart(ctx, cx, cy, r, filled) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, cy + r * 0.72);
  ctx.bezierCurveTo(cx - r * 1.15, cy + r * 0.05, cx - r * 1.1, cy - r * 0.88, cx, cy - r * 0.35);
  ctx.bezierCurveTo(cx + r * 1.1, cy - r * 0.88, cx + r * 1.15, cy + r * 0.05, cx, cy + r * 0.72);
  ctx.closePath();
  ctx.fillStyle = filled ? PALETTE.crimson : '#232e4d';
  ctx.fill();
  ctx.strokeStyle = filled ? '#ffd6dc' : '#4a5a82';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.restore();
}

function drawPillButton(ctx, x, y, w, h, label, bg, border, fg) {
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 9);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.font = '800 16px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}

/**
 * Draws the top HUD bar and bottom level strip, returning clickable button hitboxes.
 */
export function drawHud(ctx, game, muted) {
  const buttons = [];

  // Top bar background
  ctx.fillStyle = PALETTE.hudBg;
  ctx.fillRect(0, 0, CANVAS_W, HUD_H);
  ctx.fillStyle = PALETTE.hudBorder;
  ctx.fillRect(0, HUD_H - 3, CANVAS_W, 3);

  // 1) Level Badge & Scene Name
  roundRectPath(ctx, 14, 12, 266, 54, 10);
  ctx.fillStyle = '#1e2a47';
  ctx.fill();
  ctx.strokeStyle = '#3b4f7d';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '900 15px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText(`LEVEL ${game.level.number} / ${LEVELS.length}`, 26, 28);

  ctx.fillStyle = PALETTE.textLight;
  ctx.font = '900 22px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText(game.level.name.toUpperCase(), 26, 51);

  // 2) HUGE Found / Left Counter Pill
  roundRectPath(ctx, 290, 9, 294, 60, 12);
  ctx.fillStyle = '#1f3158';
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2.6;
  ctx.stroke();

  ctx.fillStyle = PALETTE.textLight;
  ctx.font = '900 28px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`FOUND ${game.foundCount}/7`, 304, 40);

  // Bright Remaining Pill inside counter box
  const left = game.remainingCount;
  roundRectPath(ctx, 474, 17, 100, 44, 9);
  ctx.fillStyle = left === 0 ? PALETTE.emerald : PALETTE.gold;
  ctx.fill();
  ctx.fillStyle = '#121826';
  ctx.font = '900 21px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${left} LEFT`, 524, 40);

  // 3) Timer + Hearts + Combo
  const urgent = game.timeLeft <= 20 && game.state === 'playing';
  roundRectPath(ctx, 594, 9, 134, 60, 12);
  ctx.fillStyle = urgent ? '#4a1825' : '#1b2642';
  ctx.fill();
  ctx.strokeStyle = urgent ? PALETTE.crimson : '#4c6294';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ctx.fillStyle = urgent ? '#ff8fa3' : PALETTE.textLight;
  ctx.font = '900 32px "Trebuchet MS", "Segoe UI", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(formatTime(game.timeLeft), 661, 41);

  // Hearts box
  roundRectPath(ctx, 736, 9, 122, 60, 12);
  ctx.fillStyle = '#1b2642';
  ctx.fill();
  ctx.strokeStyle = '#4c6294';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    drawHeart(ctx, 761 + i * 36, 39, 14, i < game.hearts);
  }

  // Combo Badge
  const hasCombo = game.combo >= 2;
  roundRectPath(ctx, 866, 9, 86, 60, 12);
  ctx.fillStyle = hasCombo ? PALETTE.gold : '#1b2642';
  ctx.fill();
  ctx.strokeStyle = hasCombo ? '#fff3b0' : '#4c6294';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.fillStyle = hasCombo ? '#141a29' : PALETTE.textMuted;
  ctx.font = '900 28px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`x${game.combo}`, 909, 41);

  // 4) Score + Action Buttons
  roundRectPath(ctx, 960, 9, 128, 60, 12);
  ctx.fillStyle = '#1b2642';
  ctx.fill();
  ctx.strokeStyle = '#4c6294';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = PALETTE.textMuted;
  ctx.font = '800 12px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText('SCORE', 1024, 23);
  ctx.fillStyle = '#ffe58f';
  ctx.font = '900 25px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText(game.score.toLocaleString('en-US'), 1024, 48);

  // Hint Button
  const hintAvail = game.hintsLeft > 0 && game.state === 'playing';
  const hintBox = { id: 'hint', x: 1096, y: 12, w: 84, h: 54 };
  drawPillButton(
    ctx,
    hintBox.x,
    hintBox.y,
    hintBox.w,
    hintBox.h,
    `HINT ${game.hintsLeft}`,
    hintAvail ? '#164666' : '#1b2236',
    hintAvail ? PALETTE.cyan : '#3a4563',
    hintAvail ? '#e0faff' : '#6c7999'
  );
  buttons.push(hintBox);

  // Mute & Pause Buttons stacked cleanly on far right
  const muteBox = { id: 'mute', x: 1188, y: 11, w: 78, h: 25 };
  drawPillButton(
    ctx,
    muteBox.x,
    muteBox.y,
    muteBox.w,
    muteBox.h,
    muted ? 'MUTED' : 'SFX ON',
    muted ? '#3a2230' : '#1d364d',
    muted ? '#ff758f' : '#5390d9',
    '#ffffff'
  );
  buttons.push(muteBox);

  const pauseBox = { id: 'pause', x: 1188, y: 41, w: 78, h: 25 };
  drawPillButton(
    ctx,
    pauseBox.x,
    pauseBox.y,
    pauseBox.w,
    pauseBox.h,
    game.state === 'paused' ? 'RESUME' : 'PAUSE',
    game.state === 'paused' ? '#2e6f40' : '#253152',
    game.state === 'paused' ? PALETTE.emerald : '#657cb5',
    '#ffffff'
  );
  buttons.push(pauseBox);

  // Bottom Footer Strip
  const fy = CANVAS_H - FOOTER_H;
  ctx.fillStyle = '#0d1321';
  ctx.fillRect(0, fy, CANVAS_W, FOOTER_H);
  ctx.fillStyle = '#253356';
  ctx.fillRect(0, fy, CANVAS_W, 2);

  // 6 Level Progress Pips
  for (let i = 0; i < LEVELS.length; i++) {
    const lv = LEVELS[i];
    const px = 16 + i * 96;
    const isCurrent = i === game.levelIndex;
    const isDone = i < game.levelIndex || game.state === 'ledger';
    roundRectPath(ctx, px, fy + 6, 88, 22, 6);
    ctx.fillStyle = isDone ? '#1e563c' : isCurrent ? '#4d3a14' : '#19223a';
    ctx.fill();
    ctx.strokeStyle = isDone ? PALETTE.emerald : isCurrent ? PALETTE.gold : '#334266';
    ctx.lineWidth = isCurrent ? 2 : 1.4;
    ctx.stroke();

    ctx.fillStyle = isDone ? '#a8f5cc' : isCurrent ? '#ffe58f' : '#8d9ec2';
    ctx.font = '700 12px "Trebuchet MS", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${lv.number}.${lv.name.split(' ')[1] ?? lv.name}`, px + 44, fy + 18);
  }

  ctx.textAlign = 'right';
  ctx.fillStyle = '#97a9ce';
  ctx.font = '700 13px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.fillText(
    'CLICK OR ARROWS + ENTER: Spot  ·  H: Hint  ·  P: Pause  ·  M: Mute  ·  R: Restart',
    CANVAS_W - 16,
    fy + 18
  );

  return buttons;
}
