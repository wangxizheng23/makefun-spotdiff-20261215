import { createRng, randRange } from './random.js';
import {
  drawCat,
  drawSignBoard,
  drawSkyGradient,
  fillStrokeRect,
} from './draw-helpers.js';

export function drawFairScene(ctx, { width, height, isRight, seed }) {
  const rng = createRng(seed * 127 + 6);

  // Rich twilight fairground sky
  drawSkyGradient(ctx, width, 420, [
    [0, '#131d47'],
    [0.55, '#2b3270'],
    [1, '#5b3c88'],
  ]);

  // Twinkling stars
  ctx.fillStyle = '#fff5b8';
  for (let i = 0; i < 24; i++) {
    const sx = randRange(rng, 20, width - 20);
    const sy = randRange(rng, 18, 250);
    const sr = randRange(rng, 1.5, 3.2);
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crescent Moon (DIFF: fair-moon at 485, 92)
  const mx = isRight ? 508 : 462;
  const my = 92;
  ctx.save();
  ctx.fillStyle = '#ffe066';
  ctx.beginPath();
  ctx.arc(mx, my, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1b2454';
  ctx.beginPath();
  ctx.arc(mx + (isRight ? -11 : 11), my - 5, 23, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Fairground boardwalk plaza
  fillStrokeRect(ctx, 0, 430, width, height - 430, '#3e2d5c', null, 0, 0);
  fillStrokeRect(ctx, 0, 430, width, 16, '#845ec2', '#1d1530', 2, 0);

  // Giant Ferris Wheel (centered at 195, 315; top gondola at 195, 205)
  const fx = 195;
  const fy = 315;
  const fr = 110;
  // Support legs
  ctx.strokeStyle = '#b8c4e0';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.lineTo(fx - 72, 438);
  ctx.moveTo(fx, fy);
  ctx.lineTo(fx + 72, 438);
  ctx.stroke();

  // Outer glowing rim + spokes
  ctx.strokeStyle = '#ffbe0b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(fx, fy, fr, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + Math.cos(a) * fr, fy + Math.sin(a) * fr);
    ctx.stroke();
  }

  // Gondola cars (top car i=0 is at 195, 205 -> DIFF: fair-ferris)
  const carPalette = ['#38b000', '#00bbf9', '#ff9f1c', '#fee440', '#00f5d4', '#ff595e', '#9b5de5', '#4cc9f0'];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const gx = fx + Math.cos(a) * fr;
    const gy = fy + Math.sin(a) * fr;
    let carColor = carPalette[i];
    if (i === 0) {
      carColor = isRight ? '#ff2a85' : '#70e000';
    }
    fillStrokeRect(ctx, gx - 16, gy - 12, 32, 24, carColor, '#16132b', 2.4, 7);
    fillStrokeRect(ctx, gx - 9, gy - 8, 18, 9, '#fff9d6', '#16132b', 1.4, 2);
  }

  // Center hub
  ctx.fillStyle = '#ff595e';
  ctx.strokeStyle = '#ffe066';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(fx, fy, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ticket Kiosk on center-left (DIFF: fair-booth-window at 285, 445)
  fillStrokeRect(ctx, 240, 386, 90, 126, '#e07a5f', '#1a1426', 2.5, 6);
  ctx.fillStyle = '#ffbe0b';
  ctx.beginPath();
  ctx.moveTo(232, 386);
  ctx.lineTo(285, 352);
  ctx.lineTo(338, 386);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  fillStrokeRect(
    ctx,
    256,
    412,
    58,
    66,
    isRight ? '#1f1a3d' : '#ffd166',
    '#1a1426',
    2.5,
    8
  );
  if (!isRight) {
    ctx.fillStyle = '#e07a5f';
    ctx.beginPath();
    ctx.arc(285, 456, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  // Floating Balloons on left rail (DIFF: fair-balloons at 115, 375)
  fillStrokeRect(ctx, 56, 434, 118, 12, '#6d4c41', '#1a1426', 2, 3);
  if (!isRight) {
    const balloons = [
      [94, 372, '#ff4d6d'],
      [116, 354, '#ffbe0b'],
      [136, 378, '#00bbf9'],
    ];
    for (const [bx, by, col] of balloons) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx, by + 18);
      ctx.lineTo(115, 434);
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.strokeStyle = '#1a1426';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(bx, by, 15, 19, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Carnival Prize Booth on right (center x=448)
  fillStrokeRect(ctx, 366, 344, 164, 154, '#fff1d6', '#1a1426', 2.8, 6);
  fillStrokeRect(ctx, 362, 436, 172, 62, '#d62828', '#1a1426', 2.5, 4);

  // Carnival Tent Roof (DIFF: fair-tent at 448, 305)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(352, 348);
  ctx.lineTo(448, 252);
  ctx.lineTo(544, 348);
  ctx.closePath();
  ctx.fillStyle = '#d62828';
  ctx.fill();
  ctx.clip();

  if (isRight) {
    ctx.fillStyle = '#ffe066';
    for (const [dx, dy] of [[448, 286], [420, 314], [476, 314], [394, 336], [448, 332], [502, 336]]) {
      ctx.beginPath();
      ctx.arc(dx, dy, 9, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = '#ffe066';
    for (let sx = 368; sx < 540; sx += 36) {
      ctx.fillRect(sx, 250, 18, 102);
    }
  }
  ctx.restore();

  ctx.strokeStyle = '#1a1426';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(352, 348);
  ctx.lineTo(448, 252);
  ctx.lineTo(544, 348);
  ctx.closePath();
  ctx.stroke();

  // Neon Booth Sign (DIFF: fair-sign at 448, 405)
  drawSignBoard(ctx, 448, 405, 114, 44, isRight ? 'FUN!' : 'WIN!', '#1b1035', '#72efdd', '#ffbe0b');

  // String lights along booth & boardwalk
  for (let lx = 364; lx <= 532; lx += 24) {
    ctx.fillStyle = lx % 48 === 0 ? '#ffe066' : '#ff4d6d';
    ctx.beginPath();
    ctx.arc(lx, 352, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tuxedo Fairground Kitten on right (DIFF: fair-cat at 522, 512)
  if (isRight) {
    drawCat(ctx, 522, 512, '#1f2433', '#1f2433', '#ff3355');
  }
}
