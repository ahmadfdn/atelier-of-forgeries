// Painterly storybook gouache, ink contour, and architectural illustration primitives.
import { createRng, hashSeed } from './prng.js';

export const INK = '#231914';
const paperCache = new Map();

export function getPaperGrain(width, height, seed = 42) {
  const key = `${width}x${height}:${seed}`;
  if (paperCache.has(key)) return paperCache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const rng = createRng(seed);
  for (let i = 0; i < 1600; i++) {
    const x = rng() * width, y = rng() * height, r = 0.6 + rng() * 1.4;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,248,232,0.045)' : 'rgba(42,28,18,0.045)';
    ctx.fillRect(x, y, r, r);
  }
  for (let i = 0; i < 45; i++) {
    const x = rng() * width, y = rng() * height, len = 10 + rng() * 28, ang = rng() * Math.PI;
    ctx.strokeStyle = 'rgba(70,48,30,0.03)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); ctx.stroke();
  }
  paperCache.set(key, canvas);
  return canvas;
}

export function applyPaperFinish(ctx, width, height, seed, vignetteAlpha = 0.22) {
  ctx.drawImage(getPaperGrain(width, height, seed), 0, 0);
  const vig = ctx.createRadialGradient(width * 0.5, height * 0.45, width * 0.28, width * 0.5, height * 0.5, width * 0.78);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, `rgba(18,11,7,${vignetteAlpha})`);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y); ctx.lineTo(x + w - rad, y); ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad); ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad); ctx.quadraticCurveTo(x, y, x + rad, y); ctx.closePath();
}

export function drawGradientRect(ctx, x, y, w, h, topColor, bottomColor, strokeWidth = 0) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, topColor); grad.addColorStop(1, bottomColor);
  ctx.fillStyle = grad; ctx.fillRect(x, y, w, h);
  if (strokeWidth > 0) { ctx.strokeStyle = INK; ctx.lineWidth = strokeWidth; ctx.strokeRect(x, y, w, h); }
}

export function drawSoftShadow(ctx, cx, cy, rx, ry, alpha = 0.24) {
  ctx.save(); ctx.fillStyle = `rgba(20,12,8,${alpha})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

export function drawLightShaft(ctx, x1, y1, x2, y2, x3, y3, x4, y4, colorInner, colorOuter) {
  ctx.save();
  const grad = ctx.createLinearGradient(x1, y1, (x3 + x4) * 0.5, y3);
  grad.addColorStop(0, colorInner); grad.addColorStop(1, colorOuter);
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.lineTo(x4, y4); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawWoodPlanks(ctx, x, y, w, h, cLight, cDark, seed, plankCount = 7) {
  drawGradientRect(ctx, x, y, w, h, cLight, cDark, 1.5);
  const rng = createRng(hashSeed(seed, 'floor')), rowH = h / plankCount;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  for (let i = 0; i < plankCount; i++) {
    const py = y + i * rowH;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,244,214,0.06)' : 'rgba(25,14,8,0.08)';
    ctx.fillRect(x, py, w, rowH);
    ctx.strokeStyle = 'rgba(35,25,20,0.45)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x, py); ctx.lineTo(x + w, py); ctx.stroke();
    const joints = 2 + Math.floor(rng() * 2);
    for (let j = 0; j < joints; j++) {
      const jx = x + ((j + 0.35 + rng() * 0.35) / joints) * w;
      ctx.beginPath(); ctx.moveTo(jx, py); ctx.lineTo(jx, py + rowH); ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawWoodShelf(ctx, x, y, w, h, topCol, faceCol) {
  drawSoftShadow(ctx, x + w * 0.5, y + h + 6, w * 0.48, 6, 0.22);
  ctx.fillStyle = topCol; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  roundRectPath(ctx, x, y, w, h, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = faceCol; ctx.fillRect(x + 2, y + h * 0.45, w - 4, h * 0.52);
  ctx.strokeStyle = 'rgba(255,240,210,0.3)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x + 4, y + 2); ctx.lineTo(x + w - 4, y + 2); ctx.stroke();
  for (const bx of [x + 18, x + w - 28]) {
    ctx.fillStyle = faceCol;
    ctx.beginPath(); ctx.moveTo(bx, y + h); ctx.lineTo(bx + 12, y + h); ctx.lineTo(bx, y + h + 14); ctx.closePath();
    ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  }
}

export function drawTerracottaPot(ctx, cx, cy, w, h, bodyColor, rimColor, stripeColor = null) {
  drawSoftShadow(ctx, cx, cy + h * 0.5, w * 0.46, 5, 0.26);
  ctx.save();
  const grad = ctx.createLinearGradient(cx - w * 0.5, cy, cx + w * 0.5, cy);
  grad.addColorStop(0, rimColor); grad.addColorStop(0.35, bodyColor); grad.addColorStop(1, '#3b1c12');
  ctx.fillStyle = grad; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.44, cy - h * 0.35); ctx.lineTo(cx + w * 0.44, cy - h * 0.35);
  ctx.lineTo(cx + w * 0.32, cy + h * 0.5); ctx.lineTo(cx - w * 0.32, cy + h * 0.5);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  if (stripeColor) {
    ctx.fillStyle = stripeColor; ctx.fillRect(cx - w * 0.37, cy + h * 0.02, w * 0.74, h * 0.14);
    ctx.strokeRect(cx - w * 0.37, cy + h * 0.02, w * 0.74, h * 0.14);
  }
  ctx.fillStyle = rimColor; roundRectPath(ctx, cx - w * 0.5, cy - h * 0.5, w, h * 0.22, 3); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function drawFernCluster(ctx, cx, cy, scale, leafColor, highlightColor, seed) {
  const rng = createRng(seed), fronds = 7;
  ctx.save();
  for (let i = 0; i < fronds; i++) {
    const t = i / (fronds - 1);
    const angle = -Math.PI * 0.88 + t * Math.PI * 0.76 + (rng() - 0.5) * 0.08;
    const len = (32 + rng() * 14) * scale;
    const ex = cx + Math.cos(angle) * len, ey = cy + Math.sin(angle) * len;
    const mx = cx + Math.cos(angle) * len * 0.55, my = cy + Math.sin(angle) * len * 0.55 - 8 * scale;
    ctx.fillStyle = i % 2 === 0 ? leafColor : highlightColor; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(mx - Math.sin(angle) * 9 * scale, my + Math.cos(angle) * 9 * scale, ex, ey);
    ctx.quadraticCurveTo(mx + Math.sin(angle) * 9 * scale, my - Math.cos(angle) * 9 * scale, cx, cy);
    ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function drawBookStack(ctx, x, baselineY, books) {
  let cursorX = x;
  for (const b of books) {
    const bw = b.w ?? 14, bh = b.h ?? 48, by = baselineY - bh;
    const grad = ctx.createLinearGradient(cursorX, by, cursorX + bw, by);
    grad.addColorStop(0, b.color); grad.addColorStop(0.85, b.shade ?? b.color); grad.addColorStop(1, '#1b1410');
    ctx.fillStyle = grad; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    roundRectPath(ctx, cursorX, by, bw, bh, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = b.band ?? '#e6c16d';
    ctx.fillRect(cursorX + 2, by + 7, bw - 4, 2.5); ctx.fillRect(cursorX + 2, by + bh - 10, bw - 4, 2.5);
    cursorX += bw + 1;
  }
}

export function drawClockDial(ctx, cx, cy, r, hourDeg, minDeg, rimColor = '#c89b44', faceColor = '#f7efda') {
  drawSoftShadow(ctx, cx + 2, cy + 4, r + 2, r + 2, 0.22);
  ctx.save();
  ctx.fillStyle = rimColor; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = faceColor; ctx.beginPath(); ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6, inner = i % 3 === 0 ? r * 0.58 : r * 0.68;
    ctx.strokeStyle = INK; ctx.lineWidth = i % 3 === 0 ? 1.8 : 1;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    ctx.lineTo(cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76); ctx.stroke();
  }
  const ha = ((hourDeg - 90) * Math.PI) / 180, ma = ((minDeg - 90) * Math.PI) / 180;
  ctx.strokeStyle = '#1f1713'; ctx.lineCap = 'round'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ha) * r * 0.45, cy + Math.sin(ha) * r * 0.45); ctx.stroke();
  ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ma) * r * 0.68, cy + Math.sin(ma) * r * 0.68); ctx.stroke();
  ctx.fillStyle = rimColor; ctx.beginPath(); ctx.arc(cx, cy, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawLantern(ctx, cx, cy, scale, frameColor, glowColor, lit = true) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(scale, scale);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -18); ctx.stroke();
  if (lit) {
    const glow = ctx.createRadialGradient(0, 4, 2, 0, 4, 34);
    glow.addColorStop(0, glowColor); glow.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 4, 34, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = lit ? glowColor : '#7c8a96'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-11, -12); ctx.lineTo(11, -12); ctx.lineTo(8, 16); ctx.lineTo(-8, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (lit) { ctx.fillStyle = '#fff9d6'; ctx.beginPath(); ctx.ellipse(0, 4, 3.2, 6, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = frameColor; ctx.beginPath(); ctx.moveTo(-14, -12); ctx.lineTo(0, -22); ctx.lineTo(14, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
  roundRectPath(ctx, -10, 16, 20, 5, 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function drawSleepingCat(ctx, cx, cy, furColor, stripeColor, tailSide = 'left') {
  drawSoftShadow(ctx, cx, cy + 12, 26, 7, 0.25);
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = INK; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
  ctx.beginPath();
  if (tailSide === 'left') { ctx.moveTo(-18, 6); ctx.quadraticCurveTo(-33, 2, -29, -11); }
  else { ctx.moveTo(18, 6); ctx.quadraticCurveTo(33, 2, 29, -11); }
  ctx.stroke(); ctx.strokeStyle = furColor; ctx.lineWidth = 3.8; ctx.stroke();
  ctx.fillStyle = furColor; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.ellipse(-2, 4, 21, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = stripeColor; ctx.lineWidth = 2;
  for (const sx of [-10, -3, 4]) { ctx.beginPath(); ctx.moveTo(sx, -5); ctx.lineTo(sx + 2, 4); ctx.stroke(); }
  ctx.fillStyle = furColor; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(14, 0, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  for (const ex of [9, 17]) {
    ctx.beginPath(); ctx.moveTo(ex - 3, -6); ctx.lineTo(ex, -15); ctx.lineTo(ex + 3, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(11.5, 0, 2, 0.1, Math.PI - 0.1); ctx.stroke();
  ctx.beginPath(); ctx.arc(17.5, 0, 2, 0.1, Math.PI - 0.1); ctx.stroke();
  ctx.restore();
}

export function drawBird(ctx, cx, cy, scale, bodyColor, facingRight = true) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(facingRight ? scale : -scale, scale);
  ctx.fillStyle = bodyColor; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(-3, -4, 7, 4, -0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 2, 9, 6, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(8, -2, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e8a232'; ctx.beginPath(); ctx.moveTo(12, -3); ctx.lineTo(17, -1); ctx.lineTo(12, 1); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(9.5, -2.5, 1.1, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawGlassBottle(ctx, cx, baselineY, w, h, glassColor, liquidColor, cork = true) {
  drawSoftShadow(ctx, cx, baselineY, w * 0.55, 3.5, 0.2);
  ctx.save(); ctx.fillStyle = glassColor; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.22, baselineY - h); ctx.lineTo(cx + w * 0.22, baselineY - h);
  ctx.lineTo(cx + w * 0.22, baselineY - h * 0.65); ctx.lineTo(cx + w * 0.5, baselineY - h * 0.45);
  ctx.lineTo(cx + w * 0.5, baselineY); ctx.lineTo(cx - w * 0.5, baselineY);
  ctx.lineTo(cx - w * 0.5, baselineY - h * 0.45); ctx.lineTo(cx - w * 0.22, baselineY - h * 0.65);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = liquidColor; ctx.fillRect(cx - w * 0.43, baselineY - h * 0.4, w * 0.86, h * 0.36);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(cx - w * 0.3, baselineY - h * 0.42); ctx.lineTo(cx - w * 0.3, baselineY - 4); ctx.stroke();
  if (cork) {
    ctx.fillStyle = '#c4955e'; ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
    ctx.fillRect(cx - w * 0.16, baselineY - h - 5, w * 0.32, 6); ctx.strokeRect(cx - w * 0.16, baselineY - h - 5, w * 0.32, 6);
  }
  ctx.restore();
}

export function drawTeaCup(ctx, cx, baselineY, cupColor, saucerColor) {
  drawSoftShadow(ctx, cx, baselineY + 1, 14, 3.5, 0.22);
  ctx.save(); ctx.fillStyle = saucerColor; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.ellipse(cx, baselineY - 1, 13, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = cupColor;
  ctx.beginPath(); ctx.moveTo(cx - 9, baselineY - 13); ctx.lineTo(cx + 9, baselineY - 13);
  ctx.quadraticCurveTo(cx + 8, baselineY - 2, cx, baselineY - 2); ctx.quadraticCurveTo(cx - 8, baselineY - 2, cx - 9, baselineY - 13);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5b3921'; ctx.beginPath(); ctx.ellipse(cx, baselineY - 12.5, 7.5, 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawRug(ctx, cx, cy, rx, ry, baseColor, borderColor, motifColor) {
  ctx.save(); ctx.fillStyle = baseColor; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = borderColor; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.84, ry * 0.84, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = motifColor; ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(cx, cy - ry * 0.45); ctx.lineTo(cx + rx * 0.35, cy);
  ctx.lineTo(cx, cy + ry * 0.45); ctx.lineTo(cx - rx * 0.35, cy); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function drawCandleStick(ctx, cx, baselineY, waxColor = '#f4ebd0', lit = true) {
  ctx.save(); ctx.fillStyle = '#c89b44'; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.ellipse(cx, baselineY, 10, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = waxColor; roundRectPath(ctx, cx - 4, baselineY - 20, 8, 19, 2); ctx.fill(); ctx.stroke();
  if (lit) {
    const g = ctx.createRadialGradient(cx, baselineY - 26, 1, cx, baselineY - 26, 16);
    g.addColorStop(0, 'rgba(255,220,115,0.85)'); g.addColorStop(1, 'rgba(255,180,60,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, baselineY - 26, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd15c'; ctx.beginPath(); ctx.ellipse(cx, baselineY - 25, 2.8, 5.2, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawFramedArtwork(ctx, x, y, w, h, frameColor, matColor, artRenderer) {
  drawSoftShadow(ctx, x + w * 0.5 + 2, y + h * 0.5 + 4, w * 0.52, h * 0.52, 0.2);
  ctx.save(); ctx.fillStyle = frameColor; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
  roundRectPath(ctx, x, y, w, h, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = matColor; ctx.fillRect(x + 6, y + 6, w - 12, h - 12); ctx.strokeRect(x + 6, y + 6, w - 12, h - 12);
  ctx.beginPath(); ctx.rect(x + 8, y + 8, w - 16, h - 16); ctx.clip();
  artRenderer(ctx, x + 8, y + 8, w - 16, h - 16);
  ctx.restore();
}

export function drawCloudBank(ctx, x, y, w, h, color, seed) {
  const rng = createRng(seed);
  ctx.save(); ctx.fillStyle = color;
  for (let i = 0; i < 6; i++) {
    const cx = x + (i / 5) * w * 0.85 + rng() * 18, cy = y + h * 0.45 + (rng() - 0.5) * h * 0.4;
    const rx = 24 + rng() * 24, ry = 10 + rng() * 10;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawDistantLandscape(ctx, x, y, w, h, style) {
  ctx.save();
  if (style === 'garden') {
    ctx.fillStyle = '#9ec39e';
    ctx.beginPath(); ctx.moveTo(x, y + h); ctx.quadraticCurveTo(x + w * 0.3, y + h * 0.3, x + w * 0.65, y + h * 0.6);
    ctx.quadraticCurveTo(x + w * 0.85, y + h * 0.35, x + w, y + h * 0.55); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#73a580';
    ctx.beginPath(); ctx.moveTo(x, y + h); ctx.quadraticCurveTo(x + w * 0.25, y + h * 0.55, x + w * 0.55, y + h * 0.72);
    ctx.quadraticCurveTo(x + w * 0.8, y + h * 0.5, x + w, y + h * 0.75); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
    // Distant Victorian cupola silhouette & organic cypresses
    ctx.fillStyle = 'rgba(72,107,84,0.65)';
    ctx.beginPath(); ctx.arc(x + w * 0.72, y + h * 0.46, 22, Math.PI, 0); ctx.fill();
    ctx.fillRect(x + w * 0.72 - 24, y + h * 0.46, 48, 36);
    for (const [tx, th] of [[0.1, 68], [0.22, 54], [0.46, 46], [0.88, 64]]) {
      ctx.beginPath(); ctx.ellipse(x + w * tx, y + h - th * 0.4, 13, th * 0.6, 0, 0, Math.PI * 2); ctx.fill();
    }
  } else if (style === 'rooftops') {
    ctx.fillStyle = '#091122';
    ctx.beginPath(); ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + h * 0.55); ctx.lineTo(x + w * 0.22, y + h * 0.34); ctx.lineTo(x + w * 0.42, y + h * 0.55);
    ctx.lineTo(x + w * 0.64, y + h * 0.48); ctx.lineTo(x + w * 0.74, y + h * 0.16); ctx.lineTo(x + w * 0.84, y + h * 0.48);
    ctx.lineTo(x + w, y + h * 0.42); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(x + w * 0.74, y + h * 0.44, 4.5, 0, Math.PI * 2); ctx.fill();
  } else if (style === 'mountains') {
    ctx.fillStyle = '#6da58e';
    ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w * 0.25, y + h * 0.35); ctx.lineTo(x + w * 0.55, y + h * 0.65);
    ctx.lineTo(x + w * 0.82, y + h * 0.28); ctx.lineTo(x + w, y + h * 0.6); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4c806c';
    ctx.fillRect(x + w * 0.79, y + h * 0.16, 16, 14);
    ctx.beginPath(); ctx.moveTo(x + w * 0.75, y + h * 0.16); ctx.lineTo(x + w * 0.82, y + h * 0.06); ctx.lineTo(x + w * 0.89, y + h * 0.16); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

export function drawTileFloor(ctx, x, y, w, h, c1, c2, groutCol, cols = 8, rows = 4) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const rowH = h / rows, colW = w / cols;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tx = x + c * colW, ty = y + r * rowH;
      ctx.fillStyle = (r + c) % 2 === 0 ? c1 : c2;
      ctx.fillRect(tx, ty, colW, rowH);
      ctx.strokeStyle = groutCol; ctx.lineWidth = 1.2; ctx.strokeRect(tx, ty, colW, rowH);
      ctx.fillStyle = 'rgba(255,248,225,0.08)'; ctx.fillRect(tx + 2, ty + 2, colW - 4, 3);
    }
  }
  ctx.restore();
}

export function drawBrassGear(ctx, cx, cy, r, teeth = 8, fillCol = '#b88b3a') {
  ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = fillCol; ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i * Math.PI) / teeth, rad = i % 2 === 0 ? r : r * 0.78;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2b2019'; ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function drawHangingBasket(ctx, cx, cy, scale, flowerCol, seed) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(scale, scale);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(-18, 0); ctx.moveTo(0, -48); ctx.lineTo(18, 0); ctx.stroke();
  drawFernCluster(ctx, 0, -2, 0.72, '#2d6a4f', '#52b788', seed);
  ctx.fillStyle = '#9c6644'; ctx.beginPath(); ctx.moveTo(-19, 0); ctx.lineTo(19, 0); ctx.lineTo(13, 14); ctx.lineTo(-13, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const [fx, fy] of [[-12, -10], [0, -14], [11, -8]]) {
    ctx.fillStyle = flowerCol; ctx.beginPath(); ctx.arc(fx, fy, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function drawOpenJournal(ctx, cx, cy, w, h, inkCol = '#5c3a21') {
  drawSoftShadow(ctx, cx, cy + h * 0.45, w * 0.52, 5, 0.22);
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = '#5c381f'; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f6ebd2';
  ctx.fillRect(-w * 0.46, -h * 0.42, w * 0.44, h * 0.84); ctx.strokeRect(-w * 0.46, -h * 0.42, w * 0.44, h * 0.84);
  ctx.fillRect(w * 0.02, -h * 0.42, w * 0.44, h * 0.84); ctx.strokeRect(w * 0.02, -h * 0.42, w * 0.44, h * 0.84);
  ctx.strokeStyle = inkCol; ctx.lineWidth = 1;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(-w * 0.4, i * 4); ctx.lineTo(-w * 0.08, i * 4);
    ctx.moveTo(w * 0.08, i * 4); ctx.lineTo(w * 0.4, i * 4); ctx.stroke();
  }
  ctx.restore();
}

export function drawDustMotes(ctx, x, y, w, h, count, color, seed) {
  const rng = createRng(seed);
  ctx.save(); ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = 0.25 + rng() * 0.55;
    ctx.beginPath(); ctx.arc(x + rng() * w, y + rng() * h, 1 + rng() * 1.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawWroughtFiligree(ctx, cx, cy, r, color = '#3b4e43') {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(cx - r * 0.5, cy, r * 0.5, Math.PI, 0); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx + r * 0.5, cy, r * 0.5, Math.PI, 0); ctx.stroke();
  ctx.restore();
}
