// Full-bleed Ligne-Claire / Painterly Architectural Illustration Engine (600x580).
import { createRng, hashSeed } from './prng.js';

const TAU = Math.PI * 2;
const INK = '#241710';
const grainCache = new Map();

const disc = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
const line = (ctx, x1, y1, x2, y2) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
const box = (ctx, x, y, w, h) => { ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h); };
const ell = (ctx, x, y, rx, ry, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fill(); };

export const A = (id, x, y, hitRadius, label, category, clue) => ({ id, x, y, hitRadius, label, category, clue });

export function drawBirds(ctx, pts, col = '#241710') {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2;
  for (const [bx, by] of pts) {
    ctx.beginPath(); ctx.moveTo(bx - 7, by + 2); ctx.quadraticCurveTo(bx - 3, by - 4, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 4, bx + 7, by + 2); ctx.stroke();
  }
  ctx.restore();
}

export function drawSkyPanorama(ctx, x, y, w, h, opt) {
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, opt.top); g.addColorStop(0.55, opt.mid ?? opt.top); g.addColorStop(1, opt.bot);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  const rng = createRng(opt.seed ?? 1);
  if (opt.stars) {
    ctx.fillStyle = '#fef9c3'; ctx.strokeStyle = 'rgba(254,249,195,0.65)'; ctx.lineWidth = 0.9;
    for (let i = 0; i < opt.stars; i++) {
      const sx = x + rng() * w, sy = y + rng() * (h * 0.72), sr = 0.8 + rng() * 1.3;
      ctx.globalAlpha = 0.35 + rng() * 0.65; disc(ctx, sx, sy, sr);
      if (i % 5 === 0) { line(ctx, sx - 4, sy, sx + 4, sy); line(ctx, sx, sy - 4, sx, sy + 4); }
    }
    ctx.globalAlpha = 1;
  }
  if (opt.sun) {
    const sx = x + opt.sun.x, sy = y + opt.sun.y, r = opt.sun.r ?? 110;
    const sg = ctx.createRadialGradient(sx, sy, 8, sx, sy, r);
    sg.addColorStop(0, opt.sun.core ?? 'rgba(255,248,204,0.92)');
    sg.addColorStop(0.45, opt.sun.mid ?? 'rgba(253,224,140,0.38)');
    sg.addColorStop(1, 'rgba(253,224,140,0)');
    ctx.fillStyle = sg; disc(ctx, sx, sy, r);
  }
  if (opt.moon) {
    const mx = x + opt.moon.x, my = y + opt.moon.y, r = opt.moon.r ?? 18;
    const mg = ctx.createRadialGradient(mx, my, 4, mx, my, r * 3.8);
    mg.addColorStop(0, 'rgba(254,243,199,0.4)'); mg.addColorStop(1, 'rgba(254,243,199,0)');
    ctx.fillStyle = mg; disc(ctx, mx, my, r * 3.8);
    ctx.fillStyle = '#fef3c7'; disc(ctx, mx, my, r);
    if (opt.moon.crescent) { ctx.fillStyle = opt.top; disc(ctx, mx + r * 0.36, my - r * 0.16, r * 0.86); }
  }
  if (opt.clouds) {
    ctx.fillStyle = opt.clouds;
    for (let i = 0; i < 6; i++) {
      const cx = x + (i / 5.2) * w + rng() * 24, cy = y + 26 + rng() * (h * 0.32), rx = 26 + rng() * 24;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * 0.34, 0, 0, TAU);
      ctx.ellipse(cx - rx * 0.52, cy + 4, rx * 0.56, rx * 0.27, 0, 0, TAU);
      ctx.ellipse(cx + rx * 0.54, cy + 4, rx * 0.56, rx * 0.27, 0, 0, TAU); ctx.fill();
    }
  }
  if (opt.mountains) {
    ctx.fillStyle = opt.mountains;
    ctx.beginPath(); ctx.moveTo(x, y + h);
    for (let i = 0; i <= 6; i++) {
      const px = x + (i / 6) * w;
      const py = y + h * (i % 2 === 0 ? 0.62 : 0.42 + rng() * 0.12);
      ctx.lineTo(px, py);
    }
    ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  }
  if (opt.skyline) {
    ctx.fillStyle = opt.skyline;
    let bx = x - 8;
    while (bx < x + w) {
      const bw = 24 + rng() * 32, bh = h * (0.2 + rng() * 0.22);
      ctx.fillRect(bx, y + h - bh, bw, bh);
      if (rng() > 0.55) {
        ctx.beginPath(); ctx.moveTo(bx, y + h - bh); ctx.lineTo(bx + bw * 0.5, y + h - bh - 16);
        ctx.lineTo(bx + bw, y + h - bh); ctx.closePath(); ctx.fill();
      }
      bx += bw - 2;
    }
  }
  ctx.restore();
}

export function drawRoomShell(ctx, w, h, opt) {
  const floorY = opt.floorY ?? 405;
  const ceilH = opt.ceilH ?? 46;
  // Back Wall
  const wg = ctx.createLinearGradient(0, ceilH, 0, floorY);
  wg.addColorStop(0, opt.wallTop); wg.addColorStop(1, opt.wallBot ?? opt.wallTop);
  ctx.fillStyle = wg; ctx.fillRect(0, 0, w, floorY);

  // Wall pattern
  if (opt.wallPattern === 'stripe') {
    ctx.fillStyle = opt.stripeCol ?? 'rgba(255,255,255,0.06)';
    for (let x = 0; x < w; x += 24) ctx.fillRect(x, ceilH, 10, floorY - ceilH);
  } else if (opt.wallPattern === 'brick') {
    ctx.strokeStyle = opt.brickCol ?? 'rgba(36,23,16,0.16)'; ctx.lineWidth = 1;
    for (let row = 0, ry = ceilH; ry < floorY; row++, ry += 18) {
      line(ctx, 0, ry, w, ry);
      const off = (row % 2) * 18;
      for (let rx = off; rx < w; rx += 36) line(ctx, rx, ry, rx, ry + 18);
    }
  } else if (opt.wallPattern === 'shoji') {
    ctx.strokeStyle = opt.gridCol ?? 'rgba(62,40,26,0.28)'; ctx.lineWidth = 2;
    for (let x = 20; x < w; x += 40) line(ctx, x, ceilH, x, floorY);
    for (let y = ceilH; y < floorY; y += 34) line(ctx, 0, y, w, y);
  }

  // Wainscoting lower wall panel
  if (opt.wainscot) {
    const wy = floorY - (opt.wainscotH ?? 92);
    ctx.fillStyle = opt.wainscot; ctx.fillRect(0, wy, w, floorY - wy);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; line(ctx, 0, wy, w, wy);
    ctx.fillStyle = opt.trim ?? '#8c5e35'; box(ctx, 0, wy - 5, w, 7);
    ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1.2;
    for (let x = 14; x < w - 14; x += 58) ctx.strokeRect(x, wy + 12, 46, floorY - wy - 24);
  }

  // Ceiling timber beams / cornice
  if (ceilH > 0) {
    ctx.fillStyle = opt.ceilCol ?? '#3b2517'; ctx.fillRect(0, 0, w, ceilH);
    ctx.fillStyle = opt.trim ?? '#6c462b'; ctx.fillRect(0, ceilH - 8, w, 8);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; line(ctx, 0, ceilH, w, ceilH);
    for (let x = 60; x < w; x += 120) {
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 6, 0, 12, ceilH);
    }
  }

  // Perspective Floor
  const fg = ctx.createLinearGradient(0, floorY, 0, h);
  fg.addColorStop(0, opt.floorTop); fg.addColorStop(1, opt.floorBot ?? opt.floorTop);
  ctx.fillStyle = fg; ctx.fillRect(0, floorY, w, h - floorY);
  ctx.strokeStyle = opt.floorLine ?? 'rgba(36,23,16,0.24)'; ctx.lineWidth = 1.2;
  if (opt.floorStyle === 'checker') {
    const rows = 7, cols = 10;
    for (let r = 0; r < rows; r++) {
      const y0 = floorY + ((h - floorY) * r) / rows, y1 = floorY + ((h - floorY) * (r + 1)) / rows;
      for (let c = 0; c < cols; c++) {
        if ((r + c) % 2 === 0) {
          ctx.fillStyle = opt.checkerCol ?? 'rgba(255,248,232,0.22)';
          ctx.fillRect((w * c) / cols, y0, w / cols, y1 - y0);
        }
      }
      line(ctx, 0, y0, w, y0);
    }
  } else {
    for (let y = floorY + 18; y < h; y += 22) line(ctx, 0, y, w, y);
    for (let i = -3; i <= 9; i++) {
      const tx = (w * i) / 6;
      line(ctx, tx, floorY, w * 0.5 + (tx - w * 0.5) * 1.75, h);
    }
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 2; line(ctx, 0, floorY, w, floorY);

  // Rug
  if (opt.rug) {
    const r = opt.rug;
    ctx.save();
    ctx.fillStyle = 'rgba(15,10,6,0.28)';
    ctx.beginPath(); ctx.moveTo(r.x - 4, r.y + 4); ctx.lineTo(r.x + r.w + 4, r.y + 4);
    ctx.lineTo(r.x + r.w + 22, r.y + r.h + 6); ctx.lineTo(r.x - 22, r.y + r.h + 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = r.col; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x + r.w, r.y);
    ctx.lineTo(r.x + r.w + 18, r.y + r.h); ctx.lineTo(r.x - 18, r.y + r.h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = r.border ?? '#eab308'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(r.x + 12, r.y + 8); ctx.lineTo(r.x + r.w - 12, r.y + 8);
    ctx.lineTo(r.x + r.w + 2, r.y + r.h - 8); ctx.lineTo(r.x - 2, r.y + r.h - 8); ctx.closePath(); ctx.stroke();
    ctx.restore();
  }
}

export function drawArchedWindow(ctx, x, y, w, h, opt) {
  ctx.save();
  const archR = w * 0.5;
  ctx.beginPath();
  if (opt.rect) ctx.rect(x, y, w, h);
  else { ctx.moveTo(x, y + h); ctx.lineTo(x, y + archR); ctx.arc(x + archR, y + archR, archR, Math.PI, 0); ctx.lineTo(x + w, y + h); ctx.closePath(); }
  ctx.save(); ctx.clip();
  drawSkyPanorama(ctx, x, y, w, h, opt.sky);
  // Glass sheen
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * 0.45, y); ctx.lineTo(x + w * 0.15, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
  // Mullions
  ctx.strokeStyle = opt.frame ?? '#3b2416'; ctx.lineWidth = 3;
  const cols = opt.cols ?? 2, rows = opt.rows ?? 3;
  for (let c = 1; c < cols; c++) line(ctx, x + (w * c) / cols, y, x + (w * c) / cols, y + h);
  for (let r = 1; r < rows; r++) line(ctx, x, y + (h * r) / rows, x + w, y + (h * r) / rows);
  if (opt.curtain) {
    ctx.fillStyle = opt.curtain; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * 0.24, y); ctx.quadraticCurveTo(x + w * 0.18, y + h * 0.55, x + w * 0.06, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w * 0.76, y); ctx.quadraticCurveTo(x + w * 0.82, y + h * 0.55, x + w * 0.94, y + h); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
  // Frame & Sill
  ctx.strokeStyle = opt.frame ?? '#4a2e1b'; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = opt.sill ?? '#6c462b'; ctx.fillRect(x - 8, y + h - 2, w + 16, 11); ctx.strokeRect(x - 8, y + h - 2, w + 16, 11);
  // Volumetric light beam
  if (opt.beam) {
    const bg = ctx.createLinearGradient(x + w * 0.5, y + h * 0.3, x + w * 0.8 + 70, y + h + 150);
    bg.addColorStop(0, opt.beam); bg.addColorStop(1, 'rgba(255,248,210,0)');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(x + 8, y + h * 0.4); ctx.lineTo(x + w - 8, y + h * 0.4);
    ctx.lineTo(x + w + 82, y + h + 160); ctx.lineTo(x + 24, y + h + 160); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

export function drawBookshelf(ctx, x, y, w, h, opt = {}) {
  const rng = createRng(opt.seed ?? 11), rows = opt.rows ?? 4;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x + 5, y + 6, w, h);
  ctx.fillStyle = opt.wood ?? '#5c3820'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6; box(ctx, x, y, w, h);
  ctx.fillStyle = opt.back ?? '#2e1a0e'; ctx.fillRect(x + 7, y + 8, w - 14, h - 14);
  const cols = opt.palette ?? ['#991b1b', '#1e40af', '#166534', '#b45309', '#5b21b6', '#0f766e', '#7c2d12', '#c2410c'];
  const rowH = (h - 14) / rows;
  for (let r = 0; r < rows; r++) {
    const sy = y + 8 + (r + 1) * rowH;
    let bx = x + 10;
    while (bx < x + w - 16) {
      const bw = 7 + Math.floor(rng() * 7), bh = rowH * (0.62 + rng() * 0.24);
      if (bx + bw > x + w - 10) break;
      ctx.fillStyle = cols[Math.floor(rng() * cols.length)];
      ctx.strokeStyle = 'rgba(20,12,8,0.55)'; ctx.lineWidth = 0.8; box(ctx, bx, sy - bh - 3, bw, bh);
      ctx.fillStyle = 'rgba(253,230,138,0.6)'; ctx.fillRect(bx + 1, sy - bh + 2, bw - 2, 2);
      bx += bw + 1;
    }
    ctx.fillStyle = opt.wood ?? '#6c4226'; ctx.strokeStyle = INK; ctx.lineWidth = 1.2; box(ctx, x + 5, sy - 4, w - 10, 6);
  }
  ctx.fillStyle = opt.trim ?? '#7c4d2d'; box(ctx, x - 4, y - 4, w + 8, 9);
  ctx.restore();
}

export function drawFramedArt(ctx, x, y, w, h, motif, opt = {}) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(x + 4, y + 5, w, h);
  ctx.fillStyle = opt.frame ?? '#c89b3c'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6; box(ctx, x, y, w, h);
  const ix = x + 6, iy = y + 6, iw = w - 12, ih = h - 12;
  ctx.fillStyle = opt.bg ?? '#e5d5b3'; ctx.fillRect(ix, iy, iw, ih);
  ctx.save(); ctx.beginPath(); ctx.rect(ix, iy, iw, ih); ctx.clip();
  if (motif === 'mountain') {
    ctx.fillStyle = '#93c5fd'; ctx.fillRect(ix, iy, iw, ih * 0.65);
    ctx.fillStyle = '#3b6e5c'; ctx.beginPath(); ctx.moveTo(ix, iy + ih); ctx.lineTo(ix + iw * 0.42, iy + ih * 0.25); ctx.lineTo(ix + iw * 0.85, iy + ih); ctx.fill();
    ctx.fillStyle = opt.accent ?? '#f59e0b'; disc(ctx, ix + iw * 0.75, iy + ih * 0.26, 6);
  } else if (motif === 'botanical') {
    ctx.fillStyle = '#f5eedc'; ctx.fillRect(ix, iy, iw, ih);
    ctx.strokeStyle = '#166534'; ctx.lineWidth = 2; line(ctx, ix + iw * 0.5, iy + ih - 4, ix + iw * 0.5, iy + ih * 0.3);
    ctx.fillStyle = '#22c55e'; ell(ctx, ix + iw * 0.35, iy + ih * 0.6, 8, 4, -0.5); ell(ctx, ix + iw * 0.65, iy + ih * 0.52, 8, 4, 0.5);
    ctx.fillStyle = opt.accent ?? '#e11d48'; disc(ctx, ix + iw * 0.5, iy + ih * 0.3, 7);
  } else if (motif === 'planet') {
    ctx.fillStyle = '#1e1b4b'; ctx.fillRect(ix, iy, iw, ih);
    ctx.fillStyle = opt.accent ?? '#f59e0b'; disc(ctx, ix + iw * 0.5, iy + ih * 0.5, 9);
    ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(ix + iw * 0.5, iy + ih * 0.5, 16, 4.5, -0.35, 0, TAU); ctx.stroke();
  } else {
    ctx.fillStyle = '#1e293b'; ctx.fillRect(ix, iy, iw, ih);
    ctx.fillStyle = opt.accent ?? '#fbbf24'; disc(ctx, ix + iw * 0.5, iy + ih * 0.5, 8);
  }
  ctx.restore();
  ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(ix, iy, iw, ih);
  ctx.restore();
}

export function drawClock(ctx, x, y, r, hourDeg, minDeg, opt = {}) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; disc(ctx, 2, 3, r + 1);
  ctx.fillStyle = opt.rim ?? '#d4a64a'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  disc(ctx, 0, 0, r); ctx.stroke();
  ctx.fillStyle = opt.face ?? '#fef8e7'; disc(ctx, 0, 0, r * 0.82); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 1;
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12;
    line(ctx, Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76);
  }
  const ha = ((hourDeg - 90) * Math.PI) / 180, ma = ((minDeg - 90) * Math.PI) / 180;
  ctx.lineCap = 'round';
  ctx.lineWidth = 2.6; line(ctx, 0, 0, Math.cos(ha) * r * 0.45, Math.sin(ha) * r * 0.45);
  ctx.lineWidth = 1.7; line(ctx, 0, 0, Math.cos(ma) * r * 0.68, Math.sin(ma) * r * 0.68);
  ctx.fillStyle = '#b91c1c'; disc(ctx, 0, 0, 2.2);
  ctx.restore();
}

export function drawGrandfatherClock(ctx, x, y, w, h, hourDeg, minDeg, opt = {}) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(x + 5, y + 6, w, h);
  ctx.fillStyle = opt.wood ?? '#4e2d18'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6; box(ctx, x, y + 14, w, h - 14);
  ctx.beginPath(); ctx.moveTo(x - 4, y + 16); ctx.quadraticCurveTo(x + w * 0.5, y - 6, x + w + 4, y + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#24140a'; box(ctx, x + w * 0.2, y + h * 0.42, w * 0.6, h * 0.44);
  const swing = opt.pendulumOffset ?? 0;
  ctx.strokeStyle = '#eab308'; ctx.lineWidth = 2; line(ctx, x + w * 0.5, y + h * 0.44, x + w * 0.5 + swing, y + h * 0.76);
  ctx.fillStyle = '#facc15'; disc(ctx, x + w * 0.5 + swing, y + h * 0.76, 7); ctx.stroke();
  drawClock(ctx, x + w * 0.5, y + h * 0.24, Math.min(w * 0.36, 20), hourDeg, minDeg, opt);
  ctx.restore();
}

export function drawChandelier(ctx, x, y, w, count, litCount = count, opt = {}) {
  ctx.save();
  ctx.strokeStyle = opt.metal ?? '#c89b3c'; ctx.lineWidth = 2.4; line(ctx, x, y - 34, x, y);
  ctx.beginPath(); ctx.moveTo(x - w * 0.5, y + 6); ctx.quadraticCurveTo(x, y + 22, x + w * 0.5, y + 6); ctx.stroke();
  for (let i = 0; i < count; i++) {
    const cx = count === 1 ? x : x - w * 0.5 + (w * i) / (count - 1);
    const cy = y + 6 + Math.sin((i / Math.max(1, count - 1)) * Math.PI) * 6;
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = INK; ctx.lineWidth = 1; box(ctx, cx - 3, cy - 10, 6, 12);
    if (i < litCount) {
      const g = ctx.createRadialGradient(cx, cy - 15, 1, cx, cy - 15, 14);
      g.addColorStop(0, 'rgba(253,224,71,0.75)'); g.addColorStop(1, 'rgba(253,224,71,0)');
      ctx.fillStyle = g; disc(ctx, cx, cy - 15, 14);
      ctx.fillStyle = '#f59e0b'; ell(ctx, cx, cy - 15, 3, 5.5);
    }
  }
  ctx.restore();
}

export function drawLantern(ctx, x, y, scale, opt = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  if (opt.post) { ctx.strokeStyle = '#2b2019'; ctx.lineWidth = 3.5; line(ctx, 0, 0, 0, 48); }
  else if (opt.chain) { ctx.strokeStyle = '#3b2b1f'; ctx.lineWidth = 1.6; line(ctx, 0, -24, 0, -10); }
  if (opt.lit !== false) {
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 32);
    g.addColorStop(0, opt.glow ?? 'rgba(253,224,71,0.75)'); g.addColorStop(1, 'rgba(253,224,71,0)');
    ctx.fillStyle = g; disc(ctx, 0, 0, 32);
  }
  ctx.fillStyle = opt.lit !== false ? (opt.body ?? '#fde047') : '#64748b'; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  if (opt.round) { ell(ctx, 0, 0, 11, 13); ctx.stroke(); } else box(ctx, -8, -10, 16, 20);
  ctx.fillStyle = opt.cap ?? '#2b2019'; ctx.fillRect(-10, -13, 20, 4); ctx.fillRect(-9, 10, 18, 4);
  ctx.restore();
}

export function drawTable(ctx, x, y, w, h, opt = {}) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.28)'; ell(ctx, x + w * 0.5, y + h + 4, w * 0.52, 9);
  ctx.fillStyle = opt.leg ?? '#4e2d18'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
  box(ctx, x + 12, y + 14, 10, h - 14); box(ctx, x + w - 22, y + 14, 10, h - 14);
  ctx.fillStyle = opt.top ?? '#7c4d2d';
  ctx.beginPath(); ctx.moveTo(x - 6, y + 14); ctx.lineTo(x + 8, y); ctx.lineTo(x + w - 8, y); ctx.lineTo(x + w + 6, y + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  box(ctx, x - 6, y + 14, w + 12, 9);
  if (opt.cloth) {
    ctx.fillStyle = opt.cloth;
    ctx.beginPath(); ctx.moveTo(x + w * 0.25, y); ctx.lineTo(x + w * 0.75, y); ctx.lineTo(x + w * 0.78, y + 32); ctx.lineTo(x + w * 0.22, y + 32); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function drawAwning(ctx, x, y, w, h, c1, c2, stripes = 7) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x + 4, y + h, w, 9);
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    const sx = x + i * sw;
    ctx.fillStyle = i % 2 === 0 ? c1 : c2; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(sx + 3, y); ctx.lineTo(sx + sw + 3, y); ctx.lineTo(sx + sw, y + h); ctx.lineTo(sx, y + h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(sx + sw * 0.5, y + h, sw * 0.5, 0, Math.PI); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function drawPottedPlant(ctx, x, y, scale, opt = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; ell(ctx, 0, 20, 16, 5);
  ctx.fillStyle = opt.pot ?? '#c96238'; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-14, -2); ctx.lineTo(14, -2); ctx.lineTo(10, 20); ctx.lineTo(-10, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
  box(ctx, -16, -6, 32, 6);
  for (const [lx, ly, rot] of opt.leaves ?? [[-14, -18, -0.5], [14, -18, 0.5], [-8, -28, -0.25], [8, -28, 0.25], [0, -34, 0]]) {
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(rot); ctx.fillStyle = opt.leafCol ?? '#2d6a4f'; ell(ctx, 0, 0, 7, 15); ctx.stroke(); ctx.restore();
  }
  if (opt.bloom) { ctx.fillStyle = opt.bloom; for (const [bx, by] of [[-10, -24], [10, -22], [0, -34]]) { disc(ctx, bx, by, 4.2); ctx.stroke(); } }
  ctx.restore();
}

export function drawVase(ctx, x, y, scale, col, rim = '#fde68a', blooms = null) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-7, -14); ctx.bezierCurveTo(-16, -4, -14, 14, -8, 18); ctx.lineTo(8, 18); ctx.bezierCurveTo(14, 14, 16, -4, 7, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = rim; box(ctx, -8, -17, 16, 4);
  if (blooms) {
    ctx.strokeStyle = '#166534'; ctx.lineWidth = 1.6;
    for (const [dx, dy, c] of blooms) { line(ctx, 0, -16, dx, dy); ctx.fillStyle = c; disc(ctx, dx, dy, 4.5); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke(); }
  }
  ctx.restore();
}

export function drawSignboard(ctx, x, y, w, h, label, bg = '#2b1c12', accent = '#fde68a') {
  ctx.save();
  ctx.strokeStyle = '#1c120c'; ctx.lineWidth = 2; line(ctx, x + 8, y - 10, x + 8, y); line(ctx, x + w - 8, y - 10, x + w - 8, y);
  ctx.fillStyle = bg; ctx.strokeStyle = accent; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = accent; ctx.font = '700 11px Georgia,serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w * 0.5, y + h * 0.5 + 0.5); ctx.restore();
}

export function drawWaterCanal(ctx, x, y, w, h, opt) {
  ctx.save();
  const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, opt.deep); g.addColorStop(1, opt.shallow);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  if (opt.reflections) for (const [rx, rc] of opt.reflections) { ctx.fillStyle = rc; for (let ry = y + 8; ry < y + h - 8; ry += 12) ctx.fillRect(rx - 10 + Math.sin(ry) * 4, ry, 20, 4); }
  ctx.strokeStyle = opt.shimmer ?? 'rgba(255,255,255,0.32)'; ctx.lineWidth = 1.3;
  for (let i = 1; i <= 6; i++) { const ry = y + (h * i) / 7; line(ctx, x + 16 + (i % 2) * 30, ry, x + w - 24 - (i % 2) * 20, ry); }
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; line(ctx, x, y, x + w, y); ctx.restore();
}

export function drawBoat(ctx, x, y, scale, opt = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale((opt.flip ? -1 : 1) * scale, scale);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ell(ctx, 0, 12, 32, 6);
  ctx.fillStyle = opt.hull ?? '#5c341d'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-34, -2); ctx.quadraticCurveTo(0, 4, 34, -4); ctx.lineTo(22, 11); ctx.lineTo(-22, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (opt.sail) {
    ctx.strokeStyle = '#3b2416'; ctx.lineWidth = 2.4; line(ctx, 0, 0, 0, -44);
    ctx.fillStyle = opt.sail; ctx.beginPath(); ctx.moveTo(2, -40); ctx.quadraticCurveTo(24, -24, 20, -6); ctx.lineTo(2, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (opt.flag) { ctx.fillStyle = opt.flag; ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(-14, -39); ctx.lineTo(0, -34); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  }
  ctx.restore();
}

export function drawFountain(ctx, x, y, w, h, koiCount = 2) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.22)'; ell(ctx, 0, h * 0.36, w * 0.56, h * 0.25);
  ctx.fillStyle = '#d6cfc2'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ell(ctx, 0, h * 0.22, w * 0.5, h * 0.24); ctx.stroke();
  ctx.fillStyle = '#e7e1d6'; ell(ctx, 0, 0, w * 0.52, h * 0.24); ctx.stroke();
  ctx.fillStyle = '#2b8a99'; ell(ctx, 0, 0, w * 0.44, h * 0.19);
  const kois = [[-w * 0.22, -2, '#f97316'], [w * 0.2, 3, '#fef3c7'], [-2, h * 0.08, '#ef4444']];
  for (let i = 0; i < koiCount; i++) { ctx.fillStyle = kois[i][2]; ell(ctx, kois[i][0], kois[i][1], 8.5, 3.6, i * 0.5); }
  ctx.fillStyle = '#e5dfd3'; box(ctx, -7, -h * 0.45, 14, h * 0.45); ell(ctx, 0, -h * 0.45, 18, 7); ctx.stroke();
  ctx.restore();
}

export function drawCreature(ctx, x, y, kind, color, flip = false, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale((flip ? -1 : 1) * scale, scale); ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  if (kind === 'cat') {
    ctx.fillStyle = color; ell(ctx, 0, 0, 15, 9.5); ctx.stroke(); disc(ctx, 11, -6, 7.5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, -11); ctx.lineTo(8, -18); ctx.lineTo(12, -12); ctx.moveTo(12, -12); ctx.lineTo(16, -18); ctx.lineTo(17, -10); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = color; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(-12, 2); ctx.quadraticCurveTo(-24, -4, -19, -14); ctx.stroke();
  } else if (kind === 'owl') {
    ctx.fillStyle = color; ell(ctx, 0, -6, 10, 13); ctx.stroke();
    ctx.fillStyle = flip ? '#38bdf8' : '#f59e0b'; disc(ctx, -4, -11, 3.2); disc(ctx, 4, -11, 3.2);
    ctx.fillStyle = '#eab308'; ctx.beginPath(); ctx.moveTo(-2, -7); ctx.lineTo(2, -7); ctx.lineTo(0, -3); ctx.closePath(); ctx.fill();
  } else if (kind === 'bird') {
    ctx.fillStyle = color; ell(ctx, 0, 0, 8, 5, -0.15); ctx.stroke(); disc(ctx, 6.5, -4, 4); ctx.stroke();
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.moveTo(10, -5); ctx.lineTo(15, -3); ctx.lineTo(10, -1); ctx.closePath(); ctx.fill();
  } else if (kind === 'butterfly') {
    ctx.fillStyle = color; ell(ctx, -7, -3, 7.5, 5, -0.35); ctx.stroke(); ell(ctx, 7, -3, 7.5, 5, 0.35); ctx.stroke();
    ctx.fillStyle = INK; ctx.fillRect(-1, -7, 2, 10);
  }
  ctx.restore();
}

export function drawGear(ctx, x, y, r, teeth = 8, col = '#d4a64a') {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i * Math.PI) / teeth, rad = i % 2 === 0 ? r : r * 0.74;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#241710'; disc(ctx, 0, 0, r * 0.32);
  ctx.restore();
}

export function drawPotionRow(ctx, x, y, cols) {
  ctx.save();
  cols.forEach((c, i) => {
    const px = x + i * 16;
    ctx.fillStyle = c; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(px, y, 6.2, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillRect(px - 2.5, y - 11, 5, 6); ctx.strokeRect(px - 2.5, y - 11, 5, 6);
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; disc(ctx, px - 2, y - 2, 1.8);
  });
  ctx.restore();
}

export function drawPastryStand(ctx, x, y, topCount, berryCol = '#e11d48') {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#e5e0d5'; ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
  ctx.fillRect(-4, 0, 8, 16); ctx.strokeRect(-4, 0, 8, 16);
  ctx.beginPath(); ctx.ellipse(0, 16, 14, 4, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 6, 0, 0, TAU); ctx.fill(); ctx.stroke();
  for (let i = 0; i < topCount; i++) {
    const px = -14 + i * (topCount > 1 ? 28 / (topCount - 1) : 0);
    ctx.fillStyle = '#f5d0a9'; ctx.beginPath(); ctx.ellipse(px, -6, 6.5, 5, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = berryCol; disc(ctx, px, -10, 2.4);
  }
  ctx.restore();
}

export function drawVignettePaper(ctx, w, h, seed, alpha = 0.16) {
  const key = `${w}x${h}:${seed}`;
  let c = grainCache.get(key);
  if (!c) {
    c = document.createElement('canvas'); c.width = w; c.height = h;
    const gctx = c.getContext('2d'), rng = createRng(hashSeed(seed, 'paper'));
    for (let i = 0; i < 1800; i++) {
      gctx.fillStyle = rng() > 0.5 ? 'rgba(255,248,232,0.045)' : 'rgba(24,14,8,0.045)';
      gctx.fillRect(rng() * w, rng() * h, 1.5, 1.5);
    }
    grainCache.set(key, c);
  }
  ctx.drawImage(c, 0, 0);
  const v = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.34, w * 0.5, h * 0.5, w * 0.78);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(14,8,5,${alpha})`);
  ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
}
