/**
 * Shared procedural illustration primitives for Mirror Market's six scenes.
 */

export function roundRectPath(ctx, x, y, w, h, r = 8) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function fillStrokeRect(ctx, x, y, w, h, fill, stroke = '#241c18', lineWidth = 2.5, r = 6) {
  roundRectPath(ctx, x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function drawSkyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [offset, color] of stops) {
    g.addColorStop(offset, color);
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function drawCloud(ctx, x, y, scale = 1, color = 'rgba(255,255,255,0.92)') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(-28, 6, 18, 0, Math.PI * 2);
  ctx.arc(-6, -6, 24, 0, Math.PI * 2);
  ctx.arc(22, -2, 20, 0, Math.PI * 2);
  ctx.arc(40, 8, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBunting(ctx, x1, y1, x2, y2, sag, colors, count = 9) {
  ctx.save();
  ctx.strokeStyle = '#332924';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag;
  ctx.quadraticCurveTo(mx, my, x2, y2);
  ctx.stroke();

  for (let i = 1; i < count; i++) {
    const t = i / count;
    const inv = 1 - t;
    const px = inv * inv * x1 + 2 * inv * t * mx + t * t * x2;
    const py = inv * inv * y1 + 2 * inv * t * my + t * t * y2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(px - 7, py);
    ctx.lineTo(px + 7, py);
    ctx.lineTo(px, py + 16);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawAwning(ctx, x, y, w, h, colorA, colorB, mode = 'stripes') {
  ctx.save();
  const stripes = 7;
  const sw = w / stripes;
  if (mode === 'stripes') {
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
      ctx.fillRect(x + i * sw, y, sw + 0.5, h);
    }
  } else {
    ctx.fillStyle = colorA;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = colorB;
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 6; col++) {
        const cx = x + 16 + col * ((w - 32) / 5) + (row % 2 ? 12 : 0);
        const cy = y + 14 + row * (h * 0.45);
        if (cx < x + w - 10) {
          ctx.beginPath();
          ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  // Scalloped bottom trim
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = mode === 'stripes' ? (i % 2 === 0 ? colorA : colorB) : (i % 2 === 0 ? colorA : colorB);
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#241c18';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(x, y, w, h);
  ctx.restore();
}

export function drawPaperLantern(ctx, cx, cy, bodyColor, glow = true) {
  ctx.save();
  if (glow) {
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
    g.addColorStop(0, 'rgba(255, 224, 110, 0.55)');
    g.addColorStop(1, 'rgba(255, 224, 110, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#2b201b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 30);
  ctx.lineTo(cx, cy - 16);
  ctx.stroke();

  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 16, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ribs
  ctx.strokeStyle = 'rgba(40,20,10,0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 8, 20, 0, 0, Math.PI * 2);
  ctx.stroke();

  fillStrokeRect(ctx, cx - 7, cy - 21, 14, 5, '#f6c945', '#2b201b', 1.8, 2);
  fillStrokeRect(ctx, cx - 7, cy + 16, 14, 5, '#f6c945', '#2b201b', 1.8, 2);

  // Tassel
  ctx.strokeStyle = '#e03e52';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 21);
  ctx.lineTo(cx, cy + 31);
  ctx.stroke();
  ctx.restore();
}

export function drawCrate(ctx, x, y, w, h, wood = '#c8874b', trim = '#9b602d') {
  fillStrokeRect(ctx, x, y, w, h, wood, '#2a1d14', 2.4, 4);
  ctx.strokeStyle = trim;
  ctx.lineWidth = 2;
  for (let i = 1; i <= 2; i++) {
    const py = y + (h / 3) * i;
    ctx.beginPath();
    ctx.moveTo(x + 3, py);
    ctx.lineTo(x + w - 3, py);
    ctx.stroke();
  }
  ctx.strokeStyle = '#5c381a';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(x + 4, y + 4, w - 8, h - 8);
}

export function drawSignBoard(ctx, cx, cy, w, h, text, bg = '#253238', fg = '#fff7e0', border = '#d89b48') {
  ctx.save();
  fillStrokeRect(ctx, cx - w / 2, cy - h / 2, w, h, bg, border, 3.5, 7);
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, cx - w / 2 - 2, cy - h / 2 - 2, w + 4, h + 4, 8);
  ctx.stroke();

  ctx.fillStyle = fg;
  ctx.font = `900 ${Math.round(h * 0.56)}px "Trebuchet MS", "Segoe UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 1);
  ctx.restore();
}

export function drawBush(ctx, cx, cy, r, leafColor = '#2da44e', highlight = '#4ad16b') {
  ctx.save();
  ctx.fillStyle = leafColor;
  ctx.strokeStyle = '#1b4725';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx - r * 0.55, cy + r * 0.12, r * 0.65, 0, Math.PI * 2);
  ctx.arc(cx + r * 0.55, cy + r * 0.12, r * 0.65, 0, Math.PI * 2);
  ctx.arc(cx, cy - r * 0.18, r * 0.78, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = highlight;
  ctx.beginPath();
  ctx.arc(cx - r * 0.25, cy - r * 0.28, r * 0.36, 0, Math.PI * 2);
  ctx.arc(cx + r * 0.22, cy - r * 0.15, r * 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCat(ctx, cx, cy, bodyColor = '#ff8c38', stripeColor = '#c95610', bowColor = null) {
  ctx.save();
  // Tail
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 14, cy + 14);
  ctx.quadraticCurveTo(cx + 32, cy + 6, cx + 26, cy - 10);
  ctx.stroke();
  ctx.strokeStyle = bodyColor;
  ctx.lineWidth = 5;
  ctx.stroke();

  // Body
  ctx.fillStyle = bodyColor;
  ctx.strokeStyle = '#241c18';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 8, 16, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.beginPath();
  ctx.arc(cx, cy - 13, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ears
  for (const dir of [-1, 1]) {
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.moveTo(cx + dir * 4, cy - 22);
    ctx.lineTo(cx + dir * 13, cy - 30);
    ctx.lineTo(cx + dir * 12, cy - 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Stripes or tuxedo bib
  if (bowColor) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 9, 8, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = bowColor;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 1);
    ctx.lineTo(cx - 8, cy - 6);
    ctx.lineTo(cx - 8, cy + 4);
    ctx.closePath();
    ctx.moveTo(cx, cy - 1);
    ctx.lineTo(cx + 8, cy - 6);
    ctx.lineTo(cx + 8, cy + 4);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.strokeStyle = stripeColor;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 6, cy + 2);
    ctx.lineTo(cx + 6, cy + 2);
    ctx.moveTo(cx - 8, cy + 9);
    ctx.lineTo(cx + 8, cy + 9);
    ctx.stroke();
  }

  // Eyes + nose
  ctx.fillStyle = '#1b1d26';
  ctx.beginPath();
  ctx.arc(cx - 4.5, cy - 14, 2.2, 0, Math.PI * 2);
  ctx.arc(cx + 4.5, cy - 14, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff6b8b';
  ctx.beginPath();
  ctx.arc(cx, cy - 10, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
