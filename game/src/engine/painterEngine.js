// Multi-Pass Painterly Gouache & Atmospheric Lighting Engine (600x580).
import { createRng, hashSeed } from './prng.js';

const TAU = Math.PI * 2;
const grainCache = new Map();
export const A = (id, x, y, hitRadius, label, category, clue) => ({ id, x, y, hitRadius, label, category, clue });

const disc = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const ell = (c, x, y, rx, ry, rot = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fill(); };
const seg = (c, x1, y1, x2, y2) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
const lG = (c, x0, y0, x1, y1, a, b, m) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); if (m) g.addColorStop(0.55, m); g.addColorStop(1, b); return g; };
const rG = (c, x0, y0, r0, x1, y1, r1, a, b) => { const g = c.createRadialGradient(x0, y0, r0, x1, y1, r1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };

export function pGlow(c, x, y, r, a, b = 'rgba(0,0,0,0)', scr = true) {
  c.save(); if (scr) c.globalCompositeOperation = 'screen';
  c.fillStyle = rG(c, x, y, 1, x, y, r, a, b); disc(c, x, y, r); c.restore();
}

export function pShadow(c, x, y, rx, ry, a = 0.34) {
  c.save(); c.fillStyle = rG(c, 0, 0, rx * 0.1, 0, 0, rx, `rgba(12,7,5,${a})`, 'rgba(12,7,5,0)');
  c.translate(x, y); c.scale(1, ry / Math.max(1, rx)); disc(c, 0, 0, rx); c.restore();
}

export function pShaft(c, x1, y1, w1, x2, y2, w2, col = 'rgba(255,244,198,0.22)') {
  c.save(); c.globalCompositeOperation = 'screen';
  c.fillStyle = lG(c, x1, y1, x2, y2, col, 'rgba(255,244,198,0)');
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 + w1, y1); c.lineTo(x2 + w2, y2); c.lineTo(x2, y2); c.closePath(); c.fill(); c.restore();
}

export function pSky(c, x, y, w, h, o) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = lG(c, x, y, x, y + h, o.top, o.bot, o.mid); c.fillRect(x, y, w, h);
  const rng = createRng(o.seed ?? 1);
  if (o.nebula) { pGlow(c, x + w * 0.35, y + h * 0.35, w * 0.45, o.nebula); pGlow(c, x + w * 0.72, y + h * 0.25, w * 0.38, o.nebula2 ?? o.nebula); }
  if (o.stars) {
    c.fillStyle = '#fef9c3'; c.strokeStyle = 'rgba(254,249,195,0.6)'; c.lineWidth = 0.8;
    for (let i = 0; i < o.stars; i++) {
      const sx = x + rng() * w, sy = y + rng() * (h * 0.78);
      c.globalAlpha = 0.25 + rng() * 0.75; disc(c, sx, sy, 0.6 + rng() * 1.4);
      if (i % 6 === 0) { seg(c, sx - 4.5, sy, sx + 4.5, sy); seg(c, sx, sy - 4.5, sx, sy + 4.5); }
    }
    c.globalAlpha = 1;
  }
  if (o.sun) {
    const sx = x + o.sun.x, sy = y + o.sun.y;
    pGlow(c, sx, sy, o.sun.r ?? 130, o.sun.core ?? 'rgba(255,248,205,0.9)', 'rgba(255,210,130,0)');
    c.fillStyle = 'rgba(255,252,232,0.92)'; disc(c, sx, sy, o.sun.discR ?? 22);
  }
  if (o.moon) {
    const mx = x + o.moon.x, my = y + o.moon.y, r = o.moon.r ?? 19;
    pGlow(c, mx, my, r * 4.4, 'rgba(254,243,199,0.42)', 'rgba(254,243,199,0)');
    c.fillStyle = rG(c, mx - 4, my - 4, 2, mx, my, r, '#fffbeb', '#f3d89c'); disc(c, mx, my, r);
    if (o.moon.crescent) { c.fillStyle = o.top; disc(c, mx + r * 0.42, my - r * 0.14, r * 0.88); }
  }
  if (o.clouds) {
    for (let i = 0; i < 7; i++) {
      const cx = x + (i / 6.2) * w + (rng() - 0.5) * 40, cy = y + 26 + rng() * (h * 0.36), rx = 34 + rng() * 34;
      c.fillStyle = o.cloudShade ?? 'rgba(80,70,95,0.16)'; ell(c, cx, cy + 7, rx * 1.05, rx * 0.28);
      c.fillStyle = o.clouds; ell(c, cx, cy, rx, rx * 0.34); ell(c, cx - rx * 0.5, cy + 3, rx * 0.62, rx * 0.28);
      ell(c, cx + rx * 0.52, cy + 4, rx * 0.6, rx * 0.26); ell(c, cx - rx * 0.16, cy - rx * 0.14, rx * 0.48, rx * 0.24);
    }
  }
  if (o.ridges) {
    for (const r of o.ridges) {
      c.fillStyle = lG(c, x, y + h * r.yMin, x, y + h, r.top, r.bot ?? r.top);
      c.beginPath(); c.moveTo(x, y + h);
      for (let i = 0; i <= 10; i++) {
        const px = x + (i / 10) * w, pk = Math.sin(i * 1.35 + (r.phase ?? 0)) * 0.5 + 0.5;
        c.lineTo(px, y + h * (r.yMin + (1 - pk) * (r.amp ?? 0.18)));
      }
      c.lineTo(x + w, y + h); c.closePath(); c.fill();
      if (r.snow) {
        c.fillStyle = r.snow;
        for (let i = 1; i < 10; i += 2) {
          const px = x + (i / 10) * w, pk = Math.sin(i * 1.35 + (r.phase ?? 0)) * 0.5 + 0.5, py = y + h * (r.yMin + (1 - pk) * (r.amp ?? 0.18));
          c.beginPath(); c.moveTo(px, py); c.lineTo(px - 22, py + 24); c.lineTo(px - 6, py + 18); c.lineTo(px + 8, py + 24); c.lineTo(px + 22, py + 20); c.closePath(); c.fill();
        }
      }
    }
  }
  if (o.skyline) {
    c.fillStyle = o.skyline; let bx = x - 6;
    while (bx < x + w) {
      const bw = 22 + rng() * 34, bh = h * (0.18 + rng() * 0.24); c.fillRect(bx, y + h - bh, bw, bh);
      if (rng() > 0.5) { c.beginPath(); c.moveTo(bx - 2, y + h - bh); c.lineTo(bx + bw * 0.5, y + h - bh - 18 - rng() * 14); c.lineTo(bx + bw + 2, y + h - bh); c.closePath(); c.fill(); }
      bx += bw - 2;
    }
  }
  c.restore();
}

export function pWall(c, x, y, w, h, a, b, seed = 1, courses = 9) {
  c.save(); c.fillStyle = lG(c, x, y, x, y + h, a, b); c.fillRect(x, y, w, h);
  const rng = createRng(seed), rh = h / courses;
  for (let r = 0; r < courses; r++) {
    let bx = x - (r % 2) * 18;
    while (bx < x + w) {
      const bw = 28 + rng() * 24;
      c.fillStyle = rng() > 0.5 ? 'rgba(255,248,230,0.06)' : 'rgba(18,12,8,0.08)';
      c.fillRect(Math.max(x, bx), y + r * rh + 1, Math.min(bw - 2, x + w - bx), rh - 2); bx += bw;
    }
  }
  c.fillStyle = 'rgba(255,248,225,0.22)'; c.fillRect(x, y, w, 2);
  c.fillStyle = 'rgba(14,8,5,0.24)'; c.fillRect(x, y + h - 5, w, 5); c.restore();
}

export function pRoof(c, x, y, w, h, a, b, ov = 8) {
  c.save(); c.fillStyle = 'rgba(14,8,5,0.3)'; c.fillRect(x - ov + 4, y + h, w + ov * 2 - 4, 10);
  c.fillStyle = lG(c, x, y, x, y + h, a, b);
  c.beginPath(); c.moveTo(x + ov, y); c.lineTo(x + w - ov, y); c.lineTo(x + w + ov, y + h); c.lineTo(x - ov, y + h); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(20,10,6,0.24)'; c.lineWidth = 1;
  for (let ry = y + 9; ry < y + h - 3; ry += 9) seg(c, x, ry, x + w, ry);
  c.strokeStyle = 'rgba(255,245,220,0.28)'; c.lineWidth = 1.4; seg(c, x + ov, y + 1, x + w - ov, y + 1); c.restore();
}

export function pWater(c, x, y, w, h, o) {
  c.save(); c.fillStyle = lG(c, x, y, x, y + h, o.deep, o.shallow, o.mid); c.fillRect(x, y, w, h);
  c.fillStyle = lG(c, x, y, x, y + 22, 'rgba(8,12,20,0.42)', 'rgba(8,12,20,0)'); c.fillRect(x, y, w, 22);
  if (o.reflections) {
    c.save(); c.globalCompositeOperation = 'screen';
    for (const [rx, rc, rw] of o.reflections) {
      const sp = rw ?? 24;
      for (let ry = y + 8; ry < y + h - 6; ry += 8) {
        const f = 1 - (ry - y) / h; c.globalAlpha = 0.42 * f; c.fillStyle = rc;
        ell(c, rx + Math.sin(ry * 0.24 + rx * 0.1) * 6, ry, sp * (0.45 + f * 0.55), 2.6);
      }
    }
    c.restore();
  }
  const rng = createRng(o.seed ?? 7); c.strokeStyle = o.shimmer ?? 'rgba(255,248,225,0.26)'; c.lineWidth = 1.1;
  for (let i = 0; i < 18; i++) { const rx = x + rng() * (w - 40), ry = y + 12 + rng() * (h - 22); c.globalAlpha = 0.2 + rng() * 0.4; seg(c, rx, ry, rx + 16 + rng() * 36, ry); }
  c.restore();
}

export function pWin(c, x, y, w, h, o) {
  c.save(); const r = w * 0.5;
  c.fillStyle = o.surround ?? 'rgba(18,12,8,0.45)';
  c.beginPath();
  if (o.rect) c.rect(x - 4, y - 4, w + 8, h + 8);
  else { c.moveTo(x - 4, y + h + 4); c.lineTo(x - 4, y + r); c.arc(x + r, y + r, r + 4, Math.PI, 0); c.lineTo(x + w + 4, y + h + 4); c.closePath(); }
  c.fill();
  c.save(); c.beginPath();
  if (o.rect) c.rect(x, y, w, h);
  else { c.moveTo(x, y + h); c.lineTo(x, y + r); c.arc(x + r, y + r, r, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); }
  c.clip();
  if (o.sky) pSky(c, x, y, w, h, o.sky);
  else { c.fillStyle = rG(c, x + w * 0.5, y + h * 0.65, 4, x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.8, o.glowInner ?? '#fef08a', o.glowOuter ?? '#b45309'); c.fillRect(x, y, w, h); }
  c.fillStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * 0.42, y); c.lineTo(x + w * 0.14, y + h); c.lineTo(x, y + h); c.closePath(); c.fill();
  c.strokeStyle = o.frame ?? '#3d281b'; c.lineWidth = o.mullionW ?? 2.4;
  for (let i = 1; i < (o.cols ?? 2); i++) seg(c, x + (w * i) / (o.cols ?? 2), y, x + (w * i) / (o.cols ?? 2), y + h);
  for (let i = 1; i < (o.rows ?? 3); i++) seg(c, x, y + (h * i) / (o.rows ?? 3), x + w, y + (h * i) / (o.rows ?? 3));
  c.restore();
  if (o.spill) pGlow(c, x + w * 0.5, y + h * 0.55, Math.max(w, h) * 0.85, o.spill);
  if (o.sill !== false) {
    c.fillStyle = 'rgba(12,8,5,0.28)'; c.fillRect(x - 6, y + h + 7, w + 12, 5);
    c.fillStyle = lG(c, x, y + h - 1, x, y + h + 8, o.sill ?? '#9c7c58', '#4a3524'); c.fillRect(x - 6, y + h - 1, w + 12, 8);
    c.fillStyle = 'rgba(255,248,225,0.32)'; c.fillRect(x - 6, y + h - 1, w + 12, 1.5);
  }
  c.restore();
}

export function pFoliage(c, x, y, r, cols, seed = 1, blooms = null) {
  const rng = createRng(hashSeed(seed, `${Math.round(x)}:${Math.round(y)}`)); c.save();
  for (let l = 0; l < 3; l++) {
    const n = l === 0 ? 7 : l === 1 ? 8 : 5; c.fillStyle = cols[l] ?? cols[cols.length - 1];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + rng() * 0.7, d = (l === 2 ? 0.32 : 0.52) * r * (0.35 + rng() * 0.65);
      disc(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.78 + (l === 0 ? r * 0.16 : l === 2 ? -r * 0.22 : 0), r * (l === 2 ? 0.28 : 0.36) * (0.75 + rng() * 0.45));
    }
  }
  if (blooms) for (let i = 0; i < 7; i++) {
    const bx = x + (rng() - 0.5) * r * 1.1, by = y + (rng() - 0.5) * r * 0.85 - r * 0.1;
    c.fillStyle = blooms; disc(c, bx, by, 3.2 + rng() * 1.6); c.fillStyle = 'rgba(255,252,235,0.75)'; disc(c, bx - 0.8, by - 0.8, 1.2);
  }
  c.restore();
}

export function pPot(c, x, y, sc, pCol, lCol, seed = 1, blooms = null) {
  c.save(); c.translate(x, y); c.scale(sc, sc); pShadow(c, 0, 22, 18, 6);
  c.fillStyle = lG(c, -15, 0, 15, 0, pCol[0], pCol[2] ?? '#3b1d12', pCol[1]);
  c.beginPath(); c.moveTo(-14, -2); c.lineTo(14, -2); c.lineTo(10, 20); c.lineTo(-10, 20); c.closePath(); c.fill();
  c.fillRect(-16, -7, 32, 6); c.fillStyle = 'rgba(255,248,225,0.28)'; c.fillRect(-15, -7, 20, 2);
  pFoliage(c, 0, -24, 21, lCol, seed, blooms); c.restore();
}

export function pClock(c, x, y, r, hDeg, mDeg, o = {}) {
  c.save(); c.translate(x, y); pShadow(c, 2, 4, r + 4, r + 4, 0.32);
  c.fillStyle = lG(c, -r, -r, r, r, '#fde68a', '#6b4714', o.rim ?? '#c89b3c'); disc(c, 0, 0, r);
  c.fillStyle = rG(c, -r * 0.2, -r * 0.25, 2, 0, 0, r * 0.84, '#fffdf5', o.face ?? '#e6d5b2'); disc(c, 0, 0, r * 0.82);
  if (o.glow) pGlow(c, 0, 0, r * 1.9, o.glow);
  c.strokeStyle = '#3b2416'; c.lineWidth = 1.2;
  for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; seg(c, Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76); }
  const ha = ((hDeg - 90) * Math.PI) / 180, ma = ((mDeg - 90) * Math.PI) / 180;
  c.lineCap = 'round'; c.strokeStyle = '#241710';
  c.lineWidth = 2.8; seg(c, 0, 0, Math.cos(ha) * r * 0.45, Math.sin(ha) * r * 0.45);
  c.lineWidth = 1.8; seg(c, 0, 0, Math.cos(ma) * r * 0.68, Math.sin(ma) * r * 0.68);
  c.fillStyle = '#991b1b'; disc(c, 0, 0, 2.6); c.restore();
}

export function pLantern(c, x, y, sc, o = {}) {
  c.save(); c.translate(x, y); c.scale(sc, sc);
  if (o.post) { c.fillStyle = lG(c, -3, 0, 3, 0, '#475569', '#111827'); c.fillRect(-2.4, 8, 4.8, o.postH ?? 54); c.fillRect(-8, (o.postH ?? 54) + 5, 16, 4); }
  else if (o.chain) { c.strokeStyle = 'rgba(40,28,18,0.7)'; c.lineWidth = 1.6; seg(c, 0, -28, 0, -11); }
  if (o.lit !== false) pGlow(c, 0, 0, o.glowR ?? 30, o.glow ?? 'rgba(253,224,71,0.78)', 'rgba(253,224,71,0)');
  c.fillStyle = rG(c, -2, -2, 1, 0, 0, 12, o.lit !== false ? '#fffbeb' : '#94a3b8', o.lit !== false ? (o.body ?? '#fef08a') : '#64748b');
  if (o.round) ell(c, 0, 0, 10.5, 13); else c.fillRect(-7.5, -10, 15, 19);
  c.fillStyle = o.cap ?? '#1e293b'; c.beginPath(); c.moveTo(-11, -10); c.lineTo(0, -17); c.lineTo(11, -10); c.closePath(); c.fill();
  c.fillRect(-9, 9, 18, 3.5); c.restore();
}

export function pAwning(c, x, y, w, h, c1, c2, n = 7) {
  c.save(); c.fillStyle = lG(c, x, y + h, x, y + h + 18, 'rgba(14,8,5,0.38)', 'rgba(14,8,5,0)'); c.fillRect(x, y + h, w, 18);
  const sw = w / n;
  for (let i = 0; i < n; i++) {
    const sx = x + i * sw, col = i % 2 === 0 ? c1 : c2;
    c.fillStyle = col; c.beginPath(); c.moveTo(sx + 3, y); c.lineTo(sx + sw + 3, y); c.lineTo(sx + sw, y + h); c.lineTo(sx, y + h); c.closePath(); c.fill();
    c.beginPath(); c.arc(sx + sw * 0.5, y + h, sw * 0.5, 0, Math.PI); c.fill();
    c.fillStyle = lG(c, sx, y, sx, y + h + 6, 'rgba(0,0,0,0)', 'rgba(20,12,8,0.2)');
    c.beginPath(); c.moveTo(sx + 3, y); c.lineTo(sx + sw + 3, y); c.lineTo(sx + sw, y + h); c.lineTo(sx, y + h); c.closePath(); c.fill();
  }
  c.restore();
}

export function pBoat(c, x, y, sc, o = {}) {
  c.save(); c.translate(x, y); c.scale((o.flip ? -1 : 1) * sc, sc); pShadow(c, 0, 12, 34, 7, 0.35);
  c.fillStyle = lG(c, 0, -4, 0, 12, o.hull ?? '#7c4527', '#26140b');
  c.beginPath(); c.moveTo(-36, -3); c.quadraticCurveTo(0, 4, 36, -5); c.lineTo(23, 11); c.lineTo(-23, 11); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,240,210,0.45)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-34, -2); c.quadraticCurveTo(0, 4, 34, -4); c.stroke();
  if (o.sail) {
    c.strokeStyle = '#3b2416'; c.lineWidth = 2.4; seg(c, 0, 0, 0, -44);
    c.fillStyle = o.sail; c.beginPath(); c.moveTo(2, -42); c.quadraticCurveTo(26, -24, 21, -6); c.lineTo(2, -6); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.moveTo(2, -42); c.quadraticCurveTo(10, -24, 8, -6); c.lineTo(2, -6); c.closePath(); c.fill();
    if (o.flag) { c.fillStyle = o.flag; c.beginPath(); c.moveTo(0, -44); c.lineTo(-15, -39); c.lineTo(0, -34); c.closePath(); c.fill(); }
  }
  c.restore();
}

export function pFountain(c, x, y, w, h, koi = 2) {
  c.save(); c.translate(x, y); pShadow(c, 0, h * 0.36, w * 0.6, h * 0.28, 0.36);
  const sg = lG(c, -w * 0.5, 0, w * 0.5, 0, '#f3ece0', '#9e9484', '#dcd3c3');
  c.fillStyle = sg; ell(c, 0, h * 0.22, w * 0.5, h * 0.24);
  c.fillStyle = '#efe9dc'; ell(c, 0, 0, w * 0.52, h * 0.24);
  c.fillStyle = rG(c, -w * 0.1, -4, 6, 0, 0, w * 0.45, '#5bc0be', '#184e5e'); ell(c, 0, 0, w * 0.45, h * 0.19);
  const ks = [[-w * 0.21, -2, '#f97316'], [w * 0.2, 3, '#fef3c7'], [-2, h * 0.08, '#ef4444']];
  for (let i = 0; i < koi; i++) { c.fillStyle = ks[i][2]; ell(c, ks[i][0], ks[i][1], 9, 3.6, i * 0.5); c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, ks[i][0] - 2, ks[i][1] - 1, 3, 1.2, i * 0.5); }
  c.fillStyle = sg; c.fillRect(-7, -h * 0.44, 14, h * 0.44); ell(c, 0, -h * 0.44, 19, 7);
  c.strokeStyle = 'rgba(224,247,250,0.65)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(-12, -h * 0.42); c.quadraticCurveTo(-24, -h * 0.25, -26, -2); c.moveTo(12, -h * 0.42); c.quadraticCurveTo(24, -h * 0.25, 26, -2); c.stroke();
  c.restore();
}

export function pTable(c, x, y, w, h, o = {}) {
  c.save(); pShadow(c, x + w * 0.5, y + h + 4, w * 0.56, 12, 0.36);
  c.fillStyle = o.leg ?? '#432614'; c.fillRect(x + 12, y + 14, 9, h - 14); c.fillRect(x + w - 21, y + 14, 9, h - 14);
  c.fillStyle = lG(c, x, y, x, y + 22, o.top ?? '#9c6644', o.edge ?? '#4e2d18');
  c.beginPath(); c.moveTo(x - 6, y + 13); c.lineTo(x + 8, y); c.lineTo(x + w - 8, y); c.lineTo(x + w + 6, y + 13); c.closePath(); c.fill();
  c.fillStyle = o.edge ?? '#4e2d18'; c.fillRect(x - 6, y + 13, w + 12, 8);
  c.fillStyle = 'rgba(255,248,225,0.28)'; c.fillRect(x + 6, y, w - 12, 1.8);
  if (o.cloth) { c.fillStyle = lG(c, x, y, x, y + 34, o.cloth, o.clothShade ?? '#cbb996'); c.beginPath(); c.moveTo(x + w * 0.22, y); c.lineTo(x + w * 0.78, y); c.lineTo(x + w * 0.82, y + 34); c.lineTo(x + w * 0.18, y + 34); c.closePath(); c.fill(); }
  c.restore();
}

export function pVase(c, x, y, sc, a, b, blooms = null) {
  c.save(); c.translate(x, y); c.scale(sc, sc); pShadow(c, 0, 19, 12, 4, 0.3);
  c.fillStyle = lG(c, -13, -10, 13, 14, a, '#1a110d', b);
  c.beginPath(); c.moveTo(-6, -15); c.bezierCurveTo(-16, -4, -14, 14, -8, 18); c.lineTo(8, 18); c.bezierCurveTo(14, 14, 16, -4, 6, -15); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.32)'; ell(c, -5, -2, 3, 9, -0.2); c.fillStyle = '#eab308'; c.fillRect(-7.5, -17, 15, 3.5);
  if (blooms) { c.strokeStyle = '#1b4332'; c.lineWidth = 1.6; for (const [dx, dy, col] of blooms) { seg(c, 0, -16, dx, dy); c.fillStyle = col; disc(c, dx, dy, 4.6); c.fillStyle = 'rgba(255,255,240,0.6)'; disc(c, dx - 1.2, dy - 1.2, 1.5); } }
  c.restore();
}

export function pCreature(c, x, y, k, a, b, flip = false, sc = 1) {
  c.save(); c.translate(x, y); c.scale((flip ? -1 : 1) * sc, sc);
  if (k === 'cat') {
    pShadow(c, 0, 8, 18, 5); const g = rG(c, -3, -4, 2, 0, 0, 18, a, b); c.fillStyle = g; ell(c, 0, 0, 16, 10);
    c.strokeStyle = b; c.lineWidth = 4.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(-12, 3); c.quadraticCurveTo(-24, -4, -18, -14); c.stroke();
    c.fillStyle = g; disc(c, 11, -7, 8);
    c.beginPath(); c.moveTo(6, -12); c.lineTo(8, -20); c.lineTo(12, -13); c.moveTo(12, -13); c.lineTo(16, -20); c.lineTo(18, -11); c.fill();
    c.fillStyle = '#fef08a'; disc(c, 14, -7.5, 1.5); c.strokeStyle = 'rgba(255,245,230,0.45)'; c.lineWidth = 0.8; seg(c, 15, -5, 22, -6); seg(c, 15, -4, 22, -3);
  } else if (k === 'owl') {
    pShadow(c, 0, 8, 11, 4, 0.32); c.fillStyle = rG(c, -2, -10, 2, 0, -6, 15, a, b); ell(c, 0, -6, 10.5, 13.5);
    c.fillStyle = 'rgba(255,248,230,0.25)'; ell(c, 0, -2, 6, 7);
    c.fillStyle = flip ? '#38bdf8' : '#fbbf24'; disc(c, -4, -11, 3.3); disc(c, 4, -11, 3.3);
    c.fillStyle = '#140d09'; disc(c, -4, -11, 1.4); disc(c, 4, -11, 1.4);
    c.fillStyle = '#eab308'; c.beginPath(); c.moveTo(-2, -7); c.lineTo(2, -7); c.lineTo(0, -3); c.closePath(); c.fill();
  } else if (k === 'bird') {
    c.fillStyle = lG(c, 0, -8, 0, 6, a, b); ell(c, 0, 0, 8.5, 5, -0.15); disc(c, 6.5, -4, 4.2);
    c.fillStyle = '#f59e0b'; c.beginPath(); c.moveTo(10, -5); c.lineTo(15, -3); c.lineTo(10, -1); c.closePath(); c.fill(); c.fillStyle = '#fff'; disc(c, 7.5, -4.8, 1);
  } else if (k === 'butterfly') {
    c.fillStyle = rG(c, 0, -3, 1, 0, -3, 12, a, b); ell(c, -7, -3, 8, 5.2, -0.35); ell(c, 7, -3, 8, 5.2, 0.35);
    c.fillStyle = 'rgba(255,255,255,0.5)'; disc(c, -7, -4, 1.8); disc(c, 7, -4, 1.8); c.fillStyle = '#1e130d'; c.fillRect(-1, -7, 2, 10);
  }
  c.restore();
}

export function pSign(c, x, y, w, h, txt, a = '#3b2416', b = '#1d110a', acc = '#fde68a') {
  c.save(); pShadow(c, x + w * 0.5, y + h + 4, w * 0.48, 5, 0.28);
  c.fillStyle = lG(c, x, y, x, y + h, a, b); c.strokeStyle = acc; c.lineWidth = 1.6;
  c.beginPath(); c.roundRect(x, y, w, h, 5); c.fill(); c.stroke();
  c.fillStyle = acc; c.font = '700 11px Georgia,serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(txt, x + w * 0.5, y + h * 0.5 + 0.5); c.restore();
}

export function pBooks(c, x, y, w, h, rows = 3, seed = 11, pal = null) {
  const rng = createRng(seed); c.save(); pShadow(c, x + w * 0.5, y + h + 3, w * 0.52, 7, 0.3);
  c.fillStyle = lG(c, x, y, x + w, y, '#6c4226', '#3b2112'); c.fillRect(x, y, w, h);
  c.fillStyle = '#22130a'; c.fillRect(x + 6, y + 7, w - 12, h - 12);
  const cols = pal ?? ['#991b1b', '#1e40af', '#166534', '#b45309', '#6d28d9', '#0f766e', '#9a3412'], rh = (h - 12) / rows;
  for (let r = 0; r < rows; r++) {
    const sy = y + 7 + (r + 1) * rh; let bx = x + 9;
    while (bx < x + w - 15) {
      const bw = 6 + Math.floor(rng() * 7), bh = rh * (0.62 + rng() * 0.24); if (bx + bw > x + w - 9) break;
      c.fillStyle = cols[Math.floor(rng() * cols.length)]; c.fillRect(bx, sy - bh - 3, bw, bh);
      c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(bx, sy - bh - 3, 1.5, bh);
      c.fillStyle = 'rgba(253,230,138,0.65)'; c.fillRect(bx + 1, sy - bh + 2, bw - 2, 1.8); bx += bw + 1;
    }
    c.fillStyle = '#5c3820'; c.fillRect(x + 4, sy - 4, w - 8, 5); c.fillStyle = 'rgba(255,245,220,0.2)'; c.fillRect(x + 4, sy - 4, w - 8, 1.2);
  }
  c.fillStyle = '#7c4d2d'; c.fillRect(x - 4, y - 3, w + 8, 7); c.restore();
}

export function pGear(c, x, y, r, t = 8, a = '#fde68a', b = '#9a6b20') {
  c.save(); c.translate(x, y); pShadow(c, 2, 3, r + 2, r + 2, 0.28); c.fillStyle = lG(c, -r, -r, r, r, a, b); c.beginPath();
  for (let i = 0; i < t * 2; i++) { const ang = (i * Math.PI) / t, rad = i % 2 === 0 ? r : r * 0.74; i ? c.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad) : c.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad); }
  c.closePath(); c.fill(); c.fillStyle = '#241710'; disc(c, 0, 0, r * 0.34); c.restore();
}

export function pPastry(c, x, y, n, berry = '#e11d48') {
  c.save(); c.translate(x, y); pShadow(c, 0, 17, 16, 4, 0.28);
  c.fillStyle = '#dcd4c4'; c.fillRect(-3.5, 0, 7, 15); ell(c, 0, 15, 13, 4); c.fillStyle = '#f5efe6'; ell(c, 0, 0, 26, 6);
  for (let i = 0; i < n; i++) {
    const px = -14 + i * (n > 1 ? 28 / (n - 1) : 0);
    c.fillStyle = rG(c, px - 2, -8, 1, px, -6, 8, '#fde6c4', '#c88c52'); ell(c, px, -6, 7, 5.2);
    c.fillStyle = berry; disc(c, px, -10.5, 2.8); c.fillStyle = 'rgba(255,255,255,0.6)'; disc(c, px - 0.8, -11.2, 0.9);
  }
  c.restore();
}

export function pBirds(c, pts, col = '#243038') {
  c.save(); c.strokeStyle = col; c.lineWidth = 2; c.lineCap = 'round';
  for (const [bx, by] of pts) { c.beginPath(); c.moveTo(bx - 8, by + 2); c.quadraticCurveTo(bx - 3, by - 5, bx, by); c.quadraticCurveTo(bx + 3, by - 5, bx + 8, by + 2); c.stroke(); }
  c.restore();
}

export function pDust(c, x, y, w, h, n, col, seed = 1) {
  const rng = createRng(seed); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = col;
  for (let i = 0; i < n; i++) { c.globalAlpha = 0.2 + rng() * 0.55; disc(c, x + rng() * w, y + rng() * h, 1 + rng() * 2); }
  c.restore();
}

export function pFinish(c, w, h, seed, vig = 0.22) {
  const key = `${w}x${h}:${seed}`; let off = grainCache.get(key);
  if (!off) {
    off = document.createElement('canvas'); off.width = w; off.height = h;
    const g = off.getContext('2d'), rng = createRng(hashSeed(seed, 'gouache'));
    for (let i = 0; i < 2400; i++) { g.fillStyle = rng() > 0.5 ? 'rgba(255,248,232,0.042)' : 'rgba(20,12,8,0.042)'; g.fillRect(rng() * w, rng() * h, 1.8, 1.4); }
    grainCache.set(key, off);
  }
  c.drawImage(off, 0, 0);
  c.fillStyle = rG(c, w * 0.5, h * 0.46, w * 0.3, w * 0.5, h * 0.5, w * 0.78, 'rgba(0,0,0,0)', `rgba(12,7,5,${vig})`);
  c.fillRect(0, 0, w, h);
}
