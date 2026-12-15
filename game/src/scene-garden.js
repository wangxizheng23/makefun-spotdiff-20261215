import { createRng, randRange } from './random.js';
import {
  drawBush,
  drawCloud,
  drawSignBoard,
  drawSkyGradient,
  fillStrokeRect,
} from './draw-helpers.js';

export function drawGardenScene(ctx, { width, height, isRight, seed }) {
  const rng = createRng(seed * 107 + 3);
  const cloudDrift = randRange(rng, -10, 10);

  // Sunny garden sky
  drawSkyGradient(ctx, width, 260, [
    [0, '#4cc9f0'],
    [0.65, '#a8e6ff'],
    [1, '#e7fbff'],
  ]);
  drawCloud(ctx, 115 + cloudDrift, 64, 0.85);
  drawCloud(ctx, 500 - cloudDrift, 72, 0.9);

  // Distant hedge & lawn
  fillStrokeRect(ctx, 0, 240, width, 110, '#38b000', null, 0, 0);
  fillStrokeRect(ctx, 0, 320, width, height - 320, '#70e000', null, 0, 0);

  // Stone winding path
  ctx.fillStyle = '#ede0d4';
  ctx.strokeStyle = '#9c8978';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(210, height);
  ctx.quadraticCurveTo(240, 460, 306, 400);
  ctx.quadraticCurveTo(372, 460, 405, height);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glass Conservatory Dome in background (center x=310)
  // Left & Right wings
  fillStrokeRect(ctx, 180, 128, 260, 130, '#caf0f8', '#264653', 2.5, 4);
  // Dome roof
  ctx.fillStyle = '#90e0ef';
  ctx.strokeStyle = '#264653';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(310, 132, 92, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Central conservatory bay (DIFF: garden-dome-window at 310, 145)
  ctx.fillStyle = isRight ? '#216869' : '#ffe066';
  ctx.strokeStyle = '#264653';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(310, 142, 42, Math.PI, 0);
  ctx.lineTo(352, 236);
  ctx.lineTo(268, 236);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Mullions
  ctx.strokeStyle = '#1b3a4b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(310, 100);
  ctx.lineTo(310, 236);
  ctx.moveTo(268, 160);
  ctx.lineTo(352, 160);
  ctx.moveTo(268, 198);
  ctx.lineTo(352, 198);
  ctx.stroke();

  // Side conservatory panes
  for (const bx of [198, 232, 366, 400]) {
    fillStrokeRect(ctx, bx, 146, 24, 90, '#ade8f4', '#264653', 1.8, 3);
  }

  // Garden trellis arch on right
  ctx.strokeStyle = '#6c4f3d';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(465, 275, 58, Math.PI, 0);
  ctx.moveTo(407, 275);
  ctx.lineTo(407, 360);
  ctx.moveTo(523, 275);
  ctx.lineTo(523, 360);
  ctx.stroke();

  // Monarch butterfly above arch (DIFF: garden-butterfly at 448, 158)
  if (!isRight) {
    ctx.save();
    ctx.translate(448, 158);
    ctx.fillStyle = '#ff8800';
    ctx.strokeStyle = '#1d1917';
    ctx.lineWidth = 2.2;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(s * 13, -6, 14, 10, s * -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(s * 10, 8, 10, 8, s * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#1d1917';
    ctx.beginPath();
    ctx.ellipse(0, 1, 3.5, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Left Rose Bush (DIFF: garden-roses at 120, 260)
  drawBush(ctx, 120, 266, 62, '#1f8a3d', '#38b000');
  const roseColor = isRight ? '#2563eb' : '#e63946';
  const roseCenter = isRight ? '#93c5fd' : '#ffb3c1';
  const roseCoords = [
    [92, 248], [122, 232], [150, 250],
    [104, 276], [136, 278], [118, 258],
  ];
  for (const [rx, ry] of roseCoords) {
    ctx.fillStyle = roseColor;
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(rx, ry, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = roseCenter;
    ctx.beginPath();
    ctx.arc(rx - 2, ry - 2, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Koi Pond in middle
  ctx.fillStyle = '#0096c7';
  ctx.strokeStyle = '#7f8c8d';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(312, 368, 108, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#48cae4';
  ctx.beginPath();
  ctx.ellipse(312, 364, 92, 30, 0, 0, Math.PI * 2);
  ctx.fill();

  // Two Lily pads + Frog (DIFF: garden-frog at 312, 365)
  for (const lx of [282, 342]) {
    ctx.fillStyle = '#2dc653';
    ctx.strokeStyle = '#1b4332';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(lx, 368, 20, 0.25, Math.PI * 1.9);
    ctx.lineTo(lx, 368);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  const frogX = isRight ? 342 : 282;
  ctx.fillStyle = '#9ef01a';
  ctx.strokeStyle = '#1b4332';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(frogX, 364, 13, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(frogX - 5, 355, 4.5, 0, Math.PI * 2);
  ctx.arc(frogX + 5, 355, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(frogX - 5, 355, 2, 0, Math.PI * 2);
  ctx.arc(frogX + 5, 355, 2, 0, Math.PI * 2);
  ctx.fill();

  // Wrought-iron bench on left foreground
  fillStrokeRect(ctx, 56, 398, 110, 14, '#8d5b4c', '#241c18', 2, 3);
  fillStrokeRect(ctx, 52, 416, 118, 16, '#a47148', '#241c18', 2, 3);
  fillStrokeRect(ctx, 64, 432, 10, 26, '#2b2d42', '#111', 1.8, 2);
  fillStrokeRect(ctx, 148, 432, 10, 26, '#2b2d42', '#111', 1.8, 2);

  // Added copper/gold watering can (DIFF: garden-wateringcan at 178, 492)
  if (isRight) {
    ctx.save();
    fillStrokeRect(ctx, 158, 476, 38, 34, '#f4a261', '#241c18', 2.4, 6);
    // Spout
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(196, 498);
    ctx.lineTo(214, 474);
    ctx.stroke();
    ctx.strokeStyle = '#e76f51';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    // Handle
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(158, 490, 12, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    ctx.restore();
  }

  // Center Ceramic Urn (DIFF: garden-pots at 322, 486)
  ctx.save();
  ctx.fillStyle = '#0077b6';
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(298, 462);
  ctx.lineTo(346, 462);
  ctx.quadraticCurveTo(356, 492, 338, 520);
  ctx.lineTo(306, 520);
  ctx.quadraticCurveTo(288, 492, 298, 462);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (isRight) {
    ctx.fillStyle = '#ffd166';
    for (const [dx, dy] of [[310, 482], [334, 482], [322, 496], [312, 508], [332, 508]]) {
      ctx.beginPath();
      ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(298, 486);
    ctx.lineTo(310, 498);
    ctx.lineTo(322, 486);
    ctx.lineTo(334, 498);
    ctx.lineTo(346, 486);
    ctx.stroke();
  }
  drawBush(ctx, 322, 450, 22, '#2da44e', '#6ee787');
  ctx.restore();

  // Garden Plaque Sign (DIFF: garden-sign at 492, 435)
  fillStrokeRect(ctx, 486, 454, 12, 48, '#6f4518', '#241c18', 2, 2);
  drawSignBoard(ctx, 492, 435, 92, 40, isRight ? 'IRIS' : 'ROSE', '#2d6a4f', '#fffdf0', '#e9c46a');

  // Foreground colorful flowerbeds
  const bedColors = ['#ff595e', '#ffca3a', '#ff85a1', '#9b5de5'];
  for (let i = 0; i < 5; i++) {
    const fx = 420 + i * 36;
    const fy = 532 + (i % 2) * 10;
    ctx.fillStyle = bedColors[i % bedColors.length];
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(fx, fy, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}
