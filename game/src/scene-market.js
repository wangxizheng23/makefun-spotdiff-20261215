import { createRng, randRange } from './random.js';
import {
  drawAwning,
  drawBunting,
  drawBush,
  drawCat,
  drawCloud,
  drawCrate,
  drawPaperLantern,
  drawSignBoard,
  drawSkyGradient,
  fillStrokeRect,
} from './draw-helpers.js';

export function drawMarketScene(ctx, { width, height, isRight, seed }) {
  const rng = createRng(seed * 101 + 1);
  const cloudShift = randRange(rng, -12, 12);

  // Dawn sky
  drawSkyGradient(ctx, width, 340, [
    [0, '#ff8e53'],
    [0.52, '#ffc971'],
    [1, '#fff1b8'],
  ]);

  // Rising sun
  ctx.fillStyle = '#fff5a8';
  ctx.beginPath();
  ctx.arc(110, 118, 44, 0, Math.PI * 2);
  ctx.fill();

  drawCloud(ctx, 180 + cloudShift, 72, 0.85, 'rgba(255,248,235,0.85)');
  drawCloud(ctx, 485 - cloudShift, 88, 0.95, 'rgba(255,248,235,0.85)');

  // Distant rolling hills
  ctx.fillStyle = '#4da688';
  ctx.beginPath();
  ctx.moveTo(0, 290);
  ctx.quadraticCurveTo(160, 220, 340, 275);
  ctx.quadraticCurveTo(490, 230, width, 280);
  ctx.lineTo(width, 350);
  ctx.lineTo(0, 350);
  ctx.closePath();
  ctx.fill();

  // Background town clock tower (center x=306)
  fillStrokeRect(ctx, 246, 52, 120, 260, '#f3d9b1', '#2b1e16', 2.5, 4);
  ctx.fillStyle = '#c84b31';
  ctx.strokeStyle = '#2b1e16';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(234, 56);
  ctx.lineTo(306, 14);
  ctx.lineTo(378, 56);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Clock face + time banner (DIFF: market-clock at 306, 98)
  ctx.fillStyle = '#fffdf5';
  ctx.beginPath();
  ctx.arc(306, 86, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#1f2430';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(306, 86);
  if (isRight) {
    ctx.lineTo(291, 86);
    ctx.moveTo(306, 86);
    ctx.lineTo(306, 104);
  } else {
    ctx.lineTo(295, 98);
    ctx.moveTo(306, 86);
    ctx.lineTo(306, 66);
  }
  ctx.stroke();
  drawSignBoard(ctx, 306, 124, 68, 22, isRight ? '09:30' : '07:00', '#202b3d', '#ffe066', '#d89b48');

  // Cobblestone plaza ground
  fillStrokeRect(ctx, 0, 326, width, height - 326, '#e5cfb0', null, 0, 0);
  ctx.strokeStyle = '#c5aa86';
  ctx.lineWidth = 2;
  for (let row = 0; row < 8; row++) {
    const py = 342 + row * 34;
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(width, py);
    ctx.stroke();
    const offset = (row % 2) * 28;
    for (let cx = offset; cx < width; cx += 56) {
      ctx.beginPath();
      ctx.moveTo(cx, py);
      ctx.lineTo(cx, py + 34);
      ctx.stroke();
    }
  }

  // Festive bunting across market
  drawBunting(ctx, 18, 134, 246, 152, 24, ['#ff595e', '#ffca3a', '#1982c4', '#8ac926'], 8);
  drawBunting(ctx, 366, 152, 594, 134, 24, ['#ff595e', '#ffca3a', '#1982c4', '#8ac926'], 8);

  // Left Market Stall (Fruit & Flowers)
  fillStrokeRect(ctx, 52, 195, 206, 190, '#fff4dc', '#241c18', 2.5, 4);
  fillStrokeRect(ctx, 64, 198, 16, 184, '#9a5b32', '#241c18', 2, 2);
  fillStrokeRect(ctx, 230, 198, 16, 184, '#9a5b32', '#241c18', 2, 2);
  // Stall counter
  fillStrokeRect(ctx, 48, 314, 214, 74, '#b86f3e', '#241c18', 2.5, 5);
  // Fruit jars on counter
  const jarColors = ['#ff595e', '#ffca3a', '#8ac926', '#ff924c'];
  for (let i = 0; i < 4; i++) {
    fillStrokeRect(ctx, 84 + i * 36, 286, 24, 28, jarColors[i], '#241c18', 2, 5);
  }
  // Left Awning (DIFF: market-awning at 155, 195)
  drawAwning(
    ctx,
    50,
    162,
    210,
    52,
    isRight ? '#d92672' : '#e63946',
    '#fff8e7',
    isRight ? 'dots' : 'stripes'
  );
  // Permanent left decorative lantern
  drawPaperLantern(ctx, 84, 250, '#ff9f1c');

  // Right Market Stall (Bakery & Produce)
  fillStrokeRect(ctx, 354, 195, 206, 190, '#fdf0d5', '#241c18', 2.5, 4);
  fillStrokeRect(ctx, 366, 198, 16, 184, '#7d4a2d', '#241c18', 2, 2);
  fillStrokeRect(ctx, 532, 198, 16, 184, '#7d4a2d', '#241c18', 2, 2);
  fillStrokeRect(ctx, 350, 314, 214, 74, '#9e5d34', '#241c18', 2.5, 5);
  drawAwning(ctx, 352, 162, 210, 52, '#2a9d8f', '#fff8e7', 'stripes');

  // Chalkboard sign (DIFF: market-sign at 430, 278)
  drawSignBoard(ctx, 430, 278, 72, 42, isRight ? '$9' : '$4', '#1d352e', '#fffdf0', '#d89b48');

  // Extra hanging red lantern on Right (DIFF: market-lantern at 526, 205)
  if (isRight) {
    drawPaperLantern(ctx, 526, 205, '#e63946');
  }

  // Center stone fountain
  ctx.fillStyle = '#9aa8b8';
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(306, 404, 62, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#48cae4';
  ctx.beginPath();
  ctx.ellipse(306, 400, 48, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  fillStrokeRect(ctx, 294, 344, 24, 56, '#aebbc9', '#241c18', 2, 4);
  ctx.fillStyle = '#90e0ef';
  ctx.beginPath();
  ctx.arc(306, 338, 14, 0, Math.PI * 2);
  ctx.fill();

  // Greenery bushes framing stalls
  drawBush(ctx, 36, 378, 28);
  drawBush(ctx, 578, 378, 28);

  // Left foreground crates & Cat (DIFF: market-cat at 105, 505)
  drawCrate(ctx, 56, 424, 88, 62);
  drawCrate(ctx, 148, 444, 72, 54);
  if (!isRight) {
    drawCat(ctx, 105, 505, '#ff8c38', '#b8490a');
  }

  // Right foreground fruit crate (DIFF: market-oranges at 472, 428)
  drawCrate(ctx, 422, 430, 100, 58);
  const fruitColor = isRight ? '#70e000' : '#ff7b00';
  const fruitHighlight = isRight ? '#b7f55b' : '#ffb703';
  const fruitSpots = [
    [442, 426], [464, 426], [486, 426], [504, 426],
    [452, 410], [474, 410], [494, 410],
    [463, 396], [484, 396],
  ];
  for (const [fx, fy] of fruitSpots) {
    ctx.fillStyle = fruitColor;
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(fx, fy, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = fruitHighlight;
    ctx.beginPath();
    ctx.arc(fx - 3, fy - 3, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Moved tulip planter in front (DIFF: market-flowerpot at 310, 488)
  const potX = isRight ? 336 : 284;
  const potY = 496;
  ctx.fillStyle = '#d96b43';
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(potX - 20, potY);
  ctx.lineTo(potX + 20, potY);
  ctx.lineTo(potX + 14, potY + 34);
  ctx.lineTo(potX - 14, potY + 34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  fillStrokeRect(ctx, potX - 23, potY - 7, 46, 10, '#e57c52', '#241c18', 2.2, 3);
  for (const dx of [-11, 0, 11]) {
    ctx.strokeStyle = '#2d9345';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(potX + dx, potY - 7);
    ctx.lineTo(potX + dx, potY - 28);
    ctx.stroke();
    ctx.fillStyle = '#b5179e';
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(potX + dx, potY - 30, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}
