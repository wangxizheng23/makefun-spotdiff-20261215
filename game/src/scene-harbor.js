import { createRng, randRange } from './random.js';
import {
  drawBunting,
  drawCloud,
  drawSignBoard,
  drawSkyGradient,
  fillStrokeRect,
} from './draw-helpers.js';

export function drawHarborScene(ctx, { width, height, isRight, seed }) {
  const rng = createRng(seed * 103 + 2);
  const waveShift = randRange(rng, -8, 8);

  // Crisp coastal sky
  drawSkyGradient(ctx, width, 300, [
    [0, '#2b95d6'],
    [0.6, '#7cd1f5'],
    [1, '#d8f4ff'],
  ]);

  drawCloud(ctx, 210, 72, 1.0);
  drawCloud(ctx, 415, 62, 0.8);

  // Distant turquoise mountains
  ctx.fillStyle = '#4e91a8';
  ctx.beginPath();
  ctx.moveTo(0, 275);
  ctx.lineTo(130, 215);
  ctx.lineTo(270, 268);
  ctx.lineTo(430, 204);
  ctx.lineTo(width, 262);
  ctx.lineTo(width, 305);
  ctx.lineTo(0, 305);
  ctx.closePath();
  ctx.fill();

  // Sparkling harbor sea (y=295..height only, preserving sky/clouds/mountains above)
  const seaGrad = ctx.createLinearGradient(0, 295, 0, height);
  seaGrad.addColorStop(0, '#18a4c8');
  seaGrad.addColorStop(1, '#0c5c85');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, 295, width, height - 295);

  // Wave sparkles
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (let row = 0; row < 6; row++) {
    const wy = 322 + row * 46;
    for (let wx = 30 + (row % 2) * 40 + waveShift; wx < width - 30; wx += 95) {
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + 16, wy - 5, wx + 32, wy);
      ctx.stroke();
    }
  }

  // Rocky headland + Lighthouse on left
  ctx.fillStyle = '#5c6b73';
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 315);
  ctx.quadraticCurveTo(80, 275, 165, 318);
  ctx.lineTo(165, 336);
  ctx.lineTo(0, 336);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Lighthouse stripes
  for (let i = 0; i < 4; i++) {
    const ty = 200 + i * 26;
    fillStrokeRect(ctx, 74 + i * 0, ty, 48, 26, i % 2 === 0 ? '#ffffff' : '#e63946', '#241c18', 2.2, 2);
  }
  fillStrokeRect(ctx, 68, 194, 60, 8, '#2b2d42', '#241c18', 2, 2);

  // Lighthouse lantern room (DIFF: harbor-lighthouse at 98, 180)
  if (!isRight) {
    const beam = ctx.createLinearGradient(98, 180, 240, 140);
    beam.addColorStop(0, 'rgba(255, 226, 90, 0.65)');
    beam.addColorStop(1, 'rgba(255, 226, 90, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(98, 174);
    ctx.lineTo(255, 118);
    ctx.lineTo(255, 226);
    ctx.closePath();
    ctx.fill();
  }
  fillStrokeRect(
    ctx,
    78,
    162,
    40,
    32,
    isRight ? '#1e2b48' : '#ffd166',
    '#241c18',
    2.4,
    3
  );
  ctx.fillStyle = '#e63946';
  ctx.beginPath();
  ctx.moveTo(72, 162);
  ctx.lineTo(98, 136);
  ctx.lineTo(124, 162);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Seagull in sky (DIFF: harbor-gull at 495, 118)
  if (!isRight) {
    ctx.save();
    ctx.strokeStyle = '#1b263b';
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(466, 118);
    ctx.quadraticCurveTo(482, 96, 495, 114);
    ctx.quadraticCurveTo(510, 96, 526, 118);
    ctx.quadraticCurveTo(506, 112, 495, 126);
    ctx.quadraticCurveTo(484, 112, 466, 118);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ff9f1c';
    ctx.beginPath();
    ctx.moveTo(495, 120);
    ctx.lineTo(505, 124);
    ctx.lineTo(495, 128);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Main sailboat in harbor
  // Mast & Boom
  ctx.strokeStyle = '#5c3a21';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(372, 314);
  ctx.lineTo(372, 138);
  ctx.stroke();

  // Main sail (DIFF: harbor-sail at 375, 225)
  ctx.fillStyle = isRight ? '#ff4d6d' : '#ffbe0b';
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(374, 146);
  ctx.lineTo(446, 286);
  ctx.lineTo(374, 286);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Jib sail (same both sides)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(368, 158);
  ctx.lineTo(318, 282);
  ctx.lineTo(368, 282);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Boat hull
  ctx.fillStyle = '#264653';
  ctx.beginPath();
  ctx.moveTo(304, 300);
  ctx.lineTo(454, 300);
  ctx.lineTo(434, 336);
  ctx.lineTo(324, 336);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  fillStrokeRect(ctx, 316, 306, 126, 8, '#f4a261', '#241c18', 1.6, 2);

  // Wooden Pier & Dock in foreground
  // Left pier post with flag mast (DIFF: harbor-flag at 282, 128)
  fillStrokeRect(ctx, 276, 108, 10, 260, '#7f4f24', '#241c18', 2.2, 3);
  ctx.fillStyle = '#ef476f';
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  if (isRight) {
    ctx.moveTo(276, 114);
    ctx.lineTo(234, 128);
    ctx.lineTo(276, 144);
  } else {
    ctx.moveTo(286, 114);
    ctx.lineTo(328, 128);
    ctx.lineTo(286, 144);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bunting from lighthouse cliff to pier mast
  drawBunting(ctx, 134, 200, 276, 182, 22, ['#ffd166', '#ef476f', '#06d6a0', '#ffffff'], 7);

  // Pier sign (DIFF: harbor-pier-sign at 205, 365)
  fillStrokeRect(ctx, 199, 368, 12, 62, '#6c4221', '#241c18', 2, 2);
  drawSignBoard(ctx, 205, 365, 104, 42, isRight ? 'PIER 8' : 'PIER 3', '#1d3557', '#fff8e7', '#e9c46a');

  // Foreground right wooden deck
  fillStrokeRect(ctx, 358, 434, width - 358, 162, '#a4693b', '#241c18', 2.5, 4);
  for (let px = 374; px < width; px += 38) {
    ctx.strokeStyle = '#6f4220';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, 436);
    ctx.lineTo(px, height);
    ctx.stroke();
  }
  // Dock pilings
  for (const bx of [372, 570]) {
    fillStrokeRect(ctx, bx, 404, 24, 96, '#7f4f24', '#241c18', 2.4, 4);
    fillStrokeRect(ctx, bx - 3, 400, 30, 10, '#c89b6e', '#241c18', 2, 3);
  }

  // Added teal tackle chest on dock (DIFF: harbor-crate at 505, 465)
  if (isRight) {
    fillStrokeRect(ctx, 472, 444, 66, 44, '#06b6d4', '#241c18', 2.5, 6);
    fillStrokeRect(ctx, 468, 438, 74, 14, '#0891b2', '#241c18', 2.2, 4);
    fillStrokeRect(ctx, 498, 448, 14, 10, '#ffd166', '#241c18', 1.8, 2);
  }

  // Harbor Buoy in foreground water (DIFF: harbor-buoy at 155, 498)
  ctx.save();
  ctx.fillStyle = '#e63946';
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.ellipse(155, 514, 34, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Buoy tower
  ctx.fillStyle = isRight ? '#e63946' : '#ffffff';
  ctx.beginPath();
  ctx.moveTo(136, 510);
  ctx.lineTo(145, 462);
  ctx.lineTo(165, 462);
  ctx.lineTo(174, 510);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (isRight) {
    ctx.fillStyle = '#fff8e7';
    for (const [dx, dy] of [[148, 495], [162, 495], [155, 478]]) {
      ctx.beginPath();
      ctx.arc(dx, dy, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    fillStrokeRect(ctx, 141, 478, 28, 11, '#e63946', '#241c18', 1.8, 1);
  }
  // Buoy top bell
  ctx.fillStyle = '#ffbe0b';
  ctx.beginPath();
  ctx.arc(155, 456, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
