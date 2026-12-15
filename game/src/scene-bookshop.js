import { createRng, randRange } from './random.js';
import {
  drawSignBoard,
  fillStrokeRect,
} from './draw-helpers.js';

export function drawBookshopScene(ctx, { width, height, isRight, seed }) {
  const rng = createRng(seed * 109 + 4);
  const dustShift = randRange(rng, -4, 4);

  // Warm bookshop wall
  fillStrokeRect(ctx, 0, 0, width, 440, '#f4dfc8', null, 0, 0);
  // Honey-oak floorboards
  fillStrokeRect(ctx, 0, 440, width, height - 440, '#b0713e', null, 0, 0);
  ctx.strokeStyle = '#7f4c24';
  ctx.lineWidth = 2;
  for (let py = 468; py < height; py += 28) {
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(width, py);
    ctx.stroke();
  }

  // Left & Right tall oak bookcases
  for (const bx of [26, 404]) {
    fillStrokeRect(ctx, bx, 56, 182, 390, '#8d5524', '#2b1b10', 2.8, 5);
    for (let s = 0; s < 4; s++) {
      const sy = 136 + s * 80;
      fillStrokeRect(ctx, bx + 6, sy, 170, 12, '#6c3e18', '#2b1b10', 2, 2);
    }
  }

  // Books on left bookcase (DIFF: book-spines at 118, 232 on shelf 2)
  const bookPalette = ['#e76f51', '#2a9d8f', '#e9c46a', '#457b9d', '#9b5de5', '#f4a261'];
  for (let shelf = 0; shelf < 4; shelf++) {
    const baseY = 136 + shelf * 80;
    let cx = 36;
    for (let b = 0; b < 7; b++) {
      const bw = 20;
      const bh = 48 + ((shelf + b) % 3) * 8;
      let color = bookPalette[(shelf * 3 + b) % bookPalette.length];
      if (shelf === 1 && b >= 2 && b <= 5) {
        color = isRight ? '#e63946' : '#2ec476';
      }
      fillStrokeRect(ctx, cx, baseY - bh, bw, bh, color, '#241c18', 2, 2);
      cx += bw + 3;
    }
  }

  // Books on right bookcase (leaving ledge open at shelf 2 right for owl)
  for (let shelf = 0; shelf < 4; shelf++) {
    const baseY = 136 + shelf * 80;
    let cx = 414;
    const count = shelf === 2 ? 4 : 7;
    for (let b = 0; b < count; b++) {
      const bw = 20;
      const bh = 46 + ((shelf + b * 2) % 3) * 9;
      const color = bookPalette[(shelf * 5 + b + 1) % bookPalette.length];
      fillStrokeRect(ctx, cx, baseY - bh, bw, bh, color, '#241c18', 2, 2);
      cx += bw + 3;
    }
  }

  // Center Arched Window (DIFF: book-window at 306, 140)
  ctx.save();
  ctx.beginPath();
  ctx.arc(306, 126, 70, Math.PI, 0);
  ctx.lineTo(376, 250);
  ctx.lineTo(236, 250);
  ctx.closePath();
  ctx.fillStyle = isRight ? '#1b264f' : '#72d5ff';
  ctx.fill();
  ctx.strokeStyle = '#5c3818';
  ctx.lineWidth = 6;
  ctx.stroke();

  if (isRight) {
    // Stars & crescent moon
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(334, 114, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1b264f';
    ctx.beginPath();
    ctx.arc(341, 110, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff9c4';
    for (const [sx, sy] of [[270, 108], [295, 90], [278, 152], [342, 162]]) {
      ctx.beginPath();
      ctx.arc(sx, sy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Bright sun & cloud
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(274, 112, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(325 + dustShift, 134, 16, 0, Math.PI * 2);
    ctx.arc(342 + dustShift, 134, 13, 0, Math.PI * 2);
    ctx.fill();
  }
  // Window mullions
  ctx.strokeStyle = '#5c3818';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(306, 56);
  ctx.lineTo(306, 250);
  ctx.moveTo(236, 152);
  ctx.lineTo(376, 152);
  ctx.stroke();
  ctx.restore();

  // Shop Banner (DIFF: book-sign at 492, 165)
  drawSignBoard(ctx, 492, 165, 96, 40, isRight ? 'SALE' : 'OPEN', '#1d3557', '#ffd166', '#f4a261');

  // Perched Owl figurine on right shelf ledge (DIFF: book-owl at 515, 290)
  if (!isRight) {
    ctx.save();
    ctx.fillStyle = '#b5651d';
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(515, 292, 16, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f3d5b5';
    ctx.beginPath();
    ctx.ellipse(515, 297, 10, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const ex of [508, 522]) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex, 281, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(ex, 281, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffb703';
    ctx.beginPath();
    ctx.moveTo(512, 286);
    ctx.lineTo(518, 286);
    ctx.lineTo(515, 292);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Rolling wooden ladder on left bookcase
  ctx.strokeStyle = '#5c3818';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(208, 72);
  ctx.lineTo(186, 452);
  ctx.moveTo(234, 72);
  ctx.lineTo(212, 452);
  ctx.stroke();
  for (let r = 0; r < 7; r++) {
    const ry = 110 + r * 50;
    const rx = 206 - r * 3;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + 26, ry);
    ctx.stroke();
  }

  // Cozy rug under armchair
  ctx.fillStyle = '#d62828';
  ctx.strokeStyle = '#fcbf49';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(310, 524, 154, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Emerald Reading Armchair (center)
  fillStrokeRect(ctx, 246, 382, 128, 120, '#2a9d8f', '#1d352e', 2.8, 24);
  fillStrokeRect(ctx, 232, 434, 30, 74, '#21867a', '#1d352e', 2.5, 10);
  fillStrokeRect(ctx, 358, 434, 30, 74, '#21867a', '#1d352e', 2.5, 10);
  fillStrokeRect(ctx, 256, 466, 108, 36, '#38b5a5', '#1d352e', 2.5, 8);

  // Throw Cushion on armchair (DIFF: book-cushion at 315, 478)
  ctx.save();
  fillStrokeRect(ctx, 288, 456, 54, 44, '#ff7b54', '#241c18', 2.4, 10);
  if (isRight) {
    ctx.fillStyle = '#fff3b0';
    for (const [dx, dy] of [[302, 470], [328, 470], [315, 480], [302, 490], [328, 490]]) {
      ctx.beginPath();
      ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.strokeStyle = '#fff3b0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(294, 492);
    ctx.lineTo(324, 462);
    ctx.moveTo(310, 496);
    ctx.lineTo(338, 468);
    ctx.stroke();
  }
  ctx.restore();

  // Side table on left + Teapot (DIFF: book-teacup at 155, 455)
  fillStrokeRect(ctx, 118, 476, 74, 12, '#7f4c24', '#241c18', 2.2, 4);
  fillStrokeRect(ctx, 148, 488, 14, 46, '#6c3e18', '#241c18', 2.2, 3);
  if (isRight) {
    ctx.save();
    ctx.fillStyle = '#3a86ff';
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(155, 460, 18, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Lid + spout
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(155, 444, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#3a86ff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(171, 460);
    ctx.lineTo(183, 448);
    ctx.stroke();
    ctx.restore();
  }

  // Right counter + Moved Desk Globe (DIFF: book-globe at 448, 432)
  fillStrokeRect(ctx, 398, 460, 166, 72, '#9e5d34', '#241c18', 2.5, 5);
  const gx = isRight ? 474 : 422;
  ctx.save();
  ctx.fillStyle = '#38b6ff';
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(gx, 424, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#52b788';
  ctx.beginPath();
  ctx.arc(gx - 6, 420, 8, 0, Math.PI * 2);
  ctx.arc(gx + 7, 428, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d4a338';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(gx, 424, 25, -Math.PI * 0.4, Math.PI * 0.6);
  ctx.stroke();
  fillStrokeRect(ctx, gx - 12, 449, 24, 9, '#d4a338', '#241c18', 2, 3);
  ctx.restore();
}
