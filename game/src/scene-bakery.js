import { createRng, randRange } from './random.js';
import {
  drawAwning,
  drawCloud,
  drawSignBoard,
  drawSkyGradient,
  fillStrokeRect,
} from './draw-helpers.js';

export function drawBakeryScene(ctx, { width, height, isRight, seed }) {
  const rng = createRng(seed * 113 + 5);
  const cloudShift = randRange(rng, -10, 10);

  // Alpine sky
  drawSkyGradient(ctx, width, 300, [
    [0, '#3a86ff'],
    [0.65, '#8ecae6'],
    [1, '#e0f4ff'],
  ]);
  drawCloud(ctx, 130 + cloudShift, 68, 0.9);
  drawCloud(ctx, 320 - cloudShift, 54, 0.75);

  // Snow-capped alpine peaks
  const peaks = [
    [0, 290, 110, 118, 230, 290],
    [190, 290, 320, 104, 460, 290],
    [390, 290, 520, 128, width, 290],
  ];
  for (const [x1, y1, tx, ty, x2, y2] of peaks) {
    ctx.fillStyle = '#577590';
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(tx, ty);
    ctx.lineTo(x2, y2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx - 34, ty + 52);
    ctx.lineTo(tx - 10, ty + 42);
    ctx.lineTo(tx + 12, ty + 54);
    ctx.lineTo(tx + 34, ty + 50);
    ctx.closePath();
    ctx.fill();
  }

  // Meadow & bakery patio
  fillStrokeRect(ctx, 0, 285, width, 160, '#70e000', null, 0, 0);
  fillStrokeRect(ctx, 0, 435, width, height - 435, '#e8d5b7', null, 0, 0);

  // Stone chimney on right roof (DIFF: bakery-chimney at 458, 92)
  fillStrokeRect(ctx, 438, 116, 40, 72, '#9e4738', '#241c18', 2.4, 3);
  fillStrokeRect(ctx, 432, 110, 52, 12, '#7d3428', '#241c18', 2.2, 3);
  if (!isRight) {
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = '#b8c4d0';
    ctx.lineWidth = 2;
    for (const [sx, sy, sr] of [[458, 92, 16], [472, 68, 19], [492, 46, 22]]) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Timber-framed Chalet Bakery body
  fillStrokeRect(ctx, 134, 180, 412, 290, '#fff3db', '#2b1e16', 2.8, 6);
  // Pitched chalet roof
  ctx.fillStyle = '#8b3e2f';
  ctx.strokeStyle = '#2b1e16';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(106, 186);
  ctx.lineTo(340, 92);
  ctx.lineTo(574, 186);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Blue alpine songbird on left roof eave (DIFF: bakery-bird at 152, 152)
  if (isRight) {
    ctx.save();
    ctx.fillStyle = '#2563eb';
    ctx.strokeStyle = '#1b1e28';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(152, 156, 15, 11, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(164, 146, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffbe0b';
    ctx.beginPath();
    ctx.moveTo(171, 145);
    ctx.lineTo(180, 148);
    ctx.lineTo(171, 151);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(166, 145, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Upper chalet shuttered window (DIFF: bakery-window at 498, 295)
  fillStrokeRect(ctx, 466, 260, 64, 70, isRight ? '#1d2d44' : '#ffd166', '#2b1e16', 2.6, 5);
  ctx.strokeStyle = '#5c3818';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(498, 260);
  ctx.lineTo(498, 330);
  ctx.moveTo(466, 295);
  ctx.lineTo(530, 295);
  ctx.stroke();
  fillStrokeRect(ctx, 444, 260, 20, 70, '#3a86ff', '#2b1e16', 2, 3);
  fillStrokeRect(ctx, 532, 260, 20, 70, '#3a86ff', '#2b1e16', 2, 3);

  // Bakery Awning (DIFF: bakery-awning at 306, 205)
  drawAwning(
    ctx,
    156,
    182,
    300,
    48,
    isRight ? '#2ec4b6' : '#ff4d6d',
    '#ffffff',
    'stripes'
  );

  // Glass pastry display window & counter
  fillStrokeRect(ctx, 186, 280, 250, 165, '#d8f3ff', '#2b1e16', 2.8, 8);
  fillStrokeRect(ctx, 186, 405, 250, 40, '#c07a45', '#2b1e16', 2.5, 4);

  // Croissant tray on left side of display
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#f4a261';
    ctx.strokeStyle = '#2b1e16';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(222 + i * 26, 392, 12, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Centerpiece 2-tier Celebration Cake (DIFF: bakery-cake at 312, 392)
  ctx.save();
  fillStrokeRect(ctx, 278, 376, 68, 30, '#ffe5ec', '#2b1e16', 2.4, 5);
  fillStrokeRect(ctx, 290, 350, 44, 26, '#fff0f5', '#2b1e16', 2.4, 5);
  if (isRight) {
    // Blueberries & dots
    ctx.fillStyle = '#3a86ff';
    for (const [dx, dy] of [[292, 391], [312, 391], [332, 391], [302, 363], [322, 363]]) {
      ctx.beginPath();
      ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const bx of [298, 312, 326]) {
      ctx.fillStyle = '#4338ca';
      ctx.strokeStyle = '#241c18';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(bx, 344, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else {
    // Red strawberries & vertical stripes
    ctx.fillStyle = '#ff4d6d';
    for (const sx of [290, 306, 322, 336]) {
      ctx.fillRect(sx - 2, 378, 5, 26);
    }
    for (const bx of [298, 312, 326]) {
      ctx.fillStyle = '#e63946';
      ctx.strokeStyle = '#241c18';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(bx, 343, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();

  // Chalkboard Menu Board on left patio (DIFF: bakery-menu at 115, 345)
  fillStrokeRect(ctx, 72, 306, 86, 130, '#5c3818', '#241c18', 2.5, 5);
  drawSignBoard(ctx, 115, 345, 72, 54, isRight ? '42¢' : '24¢', '#1e352f', '#fff3b0', '#c07a45');
  drawSignBoard(ctx, 115, 404, 66, 22, 'BREAD', '#1e352f', '#ffffff', '#1e352f');

  // Moved Pretzel sign basket on right patio (DIFF: bakery-pretzel at 462, 488)
  const px = isRight ? 488 : 436;
  ctx.save();
  fillStrokeRect(ctx, 412, 456, 100, 12, '#8d5524', '#241c18', 2.2, 3);
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(px - 10, 494, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(px + 10, 494, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#e09f3e';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.arc(px - 10, 494, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(px + 10, 494, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
