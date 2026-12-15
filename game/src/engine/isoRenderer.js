// True 3D Isometric Diorama renderer with directional lighting, volumetric primitives, and paper grain.
import { createRng, hashSeed } from './prng.js';

export const ISO_ORIGIN = { x: 260, y: 332 };
export const TILE_W = 22;
export const TILE_H = 13;
export const UNIT_Z = 20;
const paperCache = new Map();

export function isoProject(wx, wy, wz = 0, origin = ISO_ORIGIN) {
  return {
    x: Math.round((origin.x + (wx - wy) * TILE_W) * 10) / 10,
    y: Math.round((origin.y + (wx + wy) * TILE_H - wz * UNIT_Z) * 10) / 10,
  };
}

const TAU = Math.PI * 2;
const P = isoProject;
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath(); };
const polyPath = poly;
const seg = (ctx, a, b) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
const disc = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };

export function drawBackdrop(ctx, w, h, opt) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, opt.skyTop); g.addColorStop(0.55, opt.skyMid ?? opt.skyTop); g.addColorStop(1, opt.skyBot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const pg = ctx.createRadialGradient(w * 0.5, h * 0.72, 16, w * 0.5, h * 0.72, w * 0.48);
  pg.addColorStop(0, 'rgba(255,244,214,0.12)'); pg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = pg; ctx.fillRect(0, h * 0.35, w, h * 0.65);
  const rng = createRng(opt.seed ?? 1);
  if (opt.stars) {
    ctx.fillStyle = '#fef9c3'; ctx.strokeStyle = 'rgba(254,249,195,0.6)'; ctx.lineWidth = 0.8;
    for (let i = 0; i < opt.stars; i++) {
      const sx = rng() * w, sy = rng() * (h * 0.56), sr = 0.7 + rng() * 1.3;
      ctx.globalAlpha = 0.35 + rng() * 0.65; disc(ctx, sx, sy, sr);
      if (i % 5 === 0) { seg(ctx, { x: sx - 4, y: sy }, { x: sx + 4, y: sy }); seg(ctx, { x: sx, y: sy - 4 }, { x: sx, y: sy + 4 }); }
    }
    ctx.globalAlpha = 1;
  }
  if (opt.sun) {
    const r = opt.sun.r ?? 130, sg = ctx.createRadialGradient(opt.sun.x, opt.sun.y, 6, opt.sun.x, opt.sun.y, r);
    sg.addColorStop(0, opt.sun.core ?? 'rgba(255,248,200,0.85)'); sg.addColorStop(1, 'rgba(255,230,150,0)');
    ctx.fillStyle = sg; disc(ctx, opt.sun.x, opt.sun.y, r);
  }
  if (opt.moon) {
    const mg = ctx.createRadialGradient(opt.moon.x, opt.moon.y, 4, opt.moon.x, opt.moon.y, 74);
    mg.addColorStop(0, 'rgba(254,243,199,0.35)'); mg.addColorStop(1, 'rgba(254,243,199,0)');
    ctx.fillStyle = mg; disc(ctx, opt.moon.x, opt.moon.y, 74);
    ctx.fillStyle = '#fef3c7'; disc(ctx, opt.moon.x, opt.moon.y, 16);
    if (opt.moon.crescent) { ctx.fillStyle = opt.skyTop; disc(ctx, opt.moon.x + 6, opt.moon.y - 3, 14); }
  }
  if (opt.clouds) {
    ctx.save(); ctx.fillStyle = opt.clouds;
    for (let i = 0; i < 6; i++) {
      const cx = (i / 5.4) * w * 0.88 + rng() * 22, cy = 42 + rng() * 98, rx = 24 + rng() * 20;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * 0.36, 0, 0, TAU);
      ctx.ellipse(cx - rx * 0.55, cy + 4, rx * 0.55, rx * 0.28, 0, 0, TAU);
      ctx.ellipse(cx + rx * 0.55, cy + 4, rx * 0.58, rx * 0.28, 0, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  if (opt.hills) {
    ctx.save(); ctx.fillStyle = opt.hills;
    for (const [y0, c1y, mY, c2y, y1] of [[0.6, 0.45, 0.56, 0.42, 0.58], [0.68, 0.56, 0.65, 0.55, 0.67]]) {
      ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h * y0);
      ctx.quadraticCurveTo(w * 0.28, h * c1y, w * 0.54, h * mY);
      ctx.quadraticCurveTo(w * 0.8, h * c2y, w, h * y1); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  ctx.save(); ctx.strokeStyle = 'rgba(212,166,74,0.22)'; ctx.lineWidth = 1; ctx.strokeRect(8, 8, w - 16, h - 16);
  ctx.strokeStyle = 'rgba(253,230,138,0.45)'; ctx.lineWidth = 1.6;
  for (const [cx, cy, dx, dy] of [[8, 8, 12, 12], [w - 8, 8, -12, 12], [8, h - 8, 12, -12], [w - 8, h - 8, -12, -12]]) {
    ctx.beginPath(); ctx.moveTo(cx, cy + dy); ctx.lineTo(cx, cy); ctx.lineTo(cx + dx, cy); ctx.stroke();
  }
  ctx.restore();
}

export function drawIsoPlinth(ctx, wSpan, dSpan, thick, topCol, leftCol, rightCol, tileCol = null, origin = ISO_ORIGIN) {
  const hw = wSpan * 0.5, hd = dSpan * 0.5;
  const pN = P(-hw, -hd, 0, origin), pE = P(hw, -hd, 0, origin), pS = P(hw, hd, 0, origin), pW = P(-hw, hd, 0, origin);
  const bE = P(hw, -hd, -thick, origin), bS = P(hw, hd, -thick, origin), bW = P(-hw, hd, -thick, origin);
  ctx.save(); ctx.fillStyle = 'rgba(10,8,14,0.34)';
  ctx.beginPath(); ctx.ellipse(bS.x, bS.y + 12, (pE.x - pW.x) * 0.44, (bS.y - pN.y) * 0.24, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(24,16,12,0.45)'; ctx.lineWidth = 1.2;
  ctx.fillStyle = leftCol; poly(ctx, [pW, pS, bS, bW]); ctx.fill(); ctx.stroke();
  ctx.fillStyle = rightCol; poly(ctx, [pS, pE, bE, bS]); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,244,214,0.16)'; ctx.lineWidth = 0.9;
  for (const frac of [0.36, 0.7]) {
    const mW = P(-hw, hd, -thick * frac, origin), mS = P(hw, hd, -thick * frac, origin), mE = P(hw, -hd, -thick * frac, origin);
    ctx.beginPath(); ctx.moveTo(mW.x, mW.y); ctx.lineTo(mS.x, mS.y); ctx.lineTo(mE.x, mE.y); ctx.stroke();
  }
  for (let x = -hw + 2; x < hw; x += 2) seg(ctx, P(x, hd, 0, origin), P(x, hd, -thick, origin));
  ctx.strokeStyle = 'rgba(24,16,12,0.45)'; ctx.lineWidth = 1.2;
  ctx.fillStyle = topCol; poly(ctx, [pN, pE, pS, pW]); ctx.fill(); ctx.stroke();
  if (tileCol) {
    ctx.save(); poly(ctx, [pN, pE, pS, pW]); ctx.clip();
    const rng = createRng(Math.round(wSpan * 13 + dSpan * 7));
    for (let x = -hw; x < hw; x += 1) {
      for (let y = -hd; y < hd; y += 1) {
        if (rng() > 0.62) {
          ctx.fillStyle = rng() > 0.5 ? 'rgba(255,250,235,0.08)' : 'rgba(20,14,10,0.06)';
          poly(ctx, [P(x, y, 0, origin), P(x + 1, y, 0, origin), P(x + 1, y + 1, 0, origin), P(x, y + 1, 0, origin)]); ctx.fill();
        }
      }
    }
    ctx.strokeStyle = tileCol; ctx.lineWidth = 1;
    for (let x = -hw; x <= hw; x += 1) seg(ctx, P(x, -hd, 0, origin), P(x, hd, 0, origin));
    for (let y = -hd; y <= hd; y += 1) seg(ctx, P(-hw, y, 0, origin), P(hw, y, 0, origin));
    ctx.restore();
  }
  ctx.strokeStyle = 'rgba(255,248,225,0.35)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(pW.x, pW.y); ctx.lineTo(pN.x, pN.y); ctx.lineTo(pE.x, pE.y); ctx.stroke();
  ctx.restore();
}

export function drawIsoBox(ctx, x, y, z, dx, dy, dz, col, origin = ISO_ORIGIN) {
  const p001 = P(x, y, z + dz, origin), p101 = P(x + dx, y, z + dz, origin), p111 = P(x + dx, y + dy, z + dz, origin), p011 = P(x, y + dy, z + dz, origin);
  const p100 = P(x + dx, y, z, origin), p110 = P(x + dx, y + dy, z, origin), p010 = P(x, y + dy, z, origin);
  ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = col.edge ?? 'rgba(24,16,12,0.5)'; ctx.lineWidth = 1.1;
  if (col.shadow) {
    ctx.fillStyle = 'rgba(12,10,16,0.2)';
    poly(ctx, [p010, p110, P(x + dx + 0.35, y + dy + 0.35, z, origin), P(x + 0.25, y + dy + 0.35, z, origin)]); ctx.fill();
  }
  ctx.fillStyle = col.left; poly(ctx, [p011, p111, p110, p010]); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col.right; poly(ctx, [p111, p101, p100, p110]); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col.top; poly(ctx, [p001, p101, p111, p011]); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,235,0.32)'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(p011.x, p011.y); ctx.lineTo(p111.x, p111.y); ctx.lineTo(p101.x, p101.y); ctx.stroke();
  ctx.restore();
}

export function drawIsoRoof(ctx, x, y, z, dx, dy, h, col, ridgeAxis = 'x', o = ISO_ORIGIN) {
  ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = col.edge ?? 'rgba(24,16,12,0.55)'; ctx.lineWidth = 1.2;
  const a = P(x, y, z, o), b = P(x + dx, y, z, o), c = P(x + dx, y + dy, z, o), d = P(x, y + dy, z, o);
  if (ridgeAxis === 'x') {
    const r0 = P(x, y + dy * 0.5, z + h, o), r1 = P(x + dx, y + dy * 0.5, z + h, o);
    ctx.fillStyle = col.back ?? col.right; poly(ctx, [a, b, r1, r0]); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col.gable ?? col.right; poly(ctx, [b, c, r1]); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col.left; poly(ctx, [d, c, r1, r0]); ctx.fill(); ctx.stroke();
    if (col.ribs) { ctx.strokeStyle = col.ribs; ctx.lineWidth = 1.5; for (let t = 0.25; t < 1; t += 0.25) seg(ctx, P(x + dx * t, y + dy, z, o), P(x + dx * t, y + dy * 0.5, z + h, o)); }
    ctx.strokeStyle = 'rgba(255,250,230,0.5)'; ctx.lineWidth = 1.6; seg(ctx, r0, r1);
  } else {
    const r0 = P(x + dx * 0.5, y, z + h, o), r1 = P(x + dx * 0.5, y + dy, z + h, o);
    ctx.fillStyle = col.gable ?? col.left; poly(ctx, [d, c, r1]); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col.right; poly(ctx, [b, c, r1, r0]); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col.left; poly(ctx, [a, d, r1, r0]); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function drawIsoCylinder(ctx, wx, wy, wz, rPx, hUnits, col, o = ISO_ORIGIN) {
  const b = P(wx, wy, wz, o), t = P(wx, wy, wz + hUnits, o), ry = rPx * 0.55;
  ctx.save();
  const grad = ctx.createLinearGradient(b.x - rPx, b.y, b.x + rPx, b.y);
  grad.addColorStop(0, col.light); grad.addColorStop(0.55, col.mid ?? col.light); grad.addColorStop(1, col.dark);
  ctx.fillStyle = grad; ctx.strokeStyle = col.edge ?? 'rgba(24,16,12,0.5)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.ellipse(b.x, b.y, rPx, ry, 0, 0, Math.PI); ctx.lineTo(t.x - rPx, t.y);
  ctx.ellipse(t.x, t.y, rPx, ry, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col.top; ctx.beginPath(); ctx.ellipse(t.x, t.y, rPx, ry, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function drawIsoWindow(ctx, face, x, y, z, span, h, col, o = ISO_ORIGIN) {
  const pts = face === 'left'
    ? [P(x, y, z + h, o), P(x + span, y, z + h, o), P(x + span, y, z, o), P(x, y, z, o)]
    : [P(x, y, z + h, o), P(x, y + span, z + h, o), P(x, y + span, z, o), P(x, y, z, o)];
  ctx.save();
  if (col.glow) {
    const cx = (pts[0].x + pts[2].x) * 0.5, cy = (pts[0].y + pts[2].y) * 0.5;
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 26); g.addColorStop(0, col.glow); g.addColorStop(1, 'rgba(255,200,100,0)');
    ctx.fillStyle = g; disc(ctx, cx, cy, 26);
  }
  ctx.fillStyle = col.glass; ctx.strokeStyle = col.frame ?? '#3e2723'; ctx.lineWidth = 2;
  poly(ctx, pts); ctx.fill(); ctx.stroke();
  if (col.mullion !== false) {
    ctx.lineWidth = 1.2;
    seg(ctx, { x: (pts[0].x + pts[1].x) * 0.5, y: (pts[0].y + pts[1].y) * 0.5 }, { x: (pts[2].x + pts[3].x) * 0.5, y: (pts[2].y + pts[3].y) * 0.5 });
    seg(ctx, { x: (pts[0].x + pts[3].x) * 0.5, y: (pts[0].y + pts[3].y) * 0.5 }, { x: (pts[1].x + pts[2].x) * 0.5, y: (pts[1].y + pts[2].y) * 0.5 });
  }
  ctx.restore();
}

export function drawIsoAwning(ctx, face, x, y, z, len, depth, c1, c2, stripes = 5, o = ISO_ORIGIN) {
  ctx.save(); ctx.strokeStyle = 'rgba(24,16,12,0.45)'; ctx.lineWidth = 1;
  for (let i = 0; i < stripes; i++) {
    const t0 = (i / stripes) * len, t1 = ((i + 1) / stripes) * len;
    const pts = face === 'left'
      ? [P(x + t0, y, z + 0.5, o), P(x + t1, y, z + 0.5, o), P(x + t1, y + depth, z, o), P(x + t0, y + depth, z, o)]
      : [P(x, y + t0, z + 0.5, o), P(x, y + t1, z + 0.5, o), P(x + depth, y + t1, z, o), P(x + depth, y + t0, z, o)];
    ctx.fillStyle = i % 2 === 0 ? c1 : c2; poly(ctx, pts); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function drawIsoTree(ctx, wx, wy, wz, scale, style, colors, seed = 1, o = ISO_ORIGIN) {
  const b = P(wx, wy, wz, o), rng = createRng(hashSeed(seed, `${wx}:${wy}`));
  ctx.save(); ctx.translate(b.x, b.y); ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(12,10,16,0.24)'; ctx.beginPath(); ctx.ellipse(4, 2, 18, 9, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#5c3a21'; ctx.fillRect(-3.5, -18, 7, 20);
  if (style === 'cypress') {
    const g = ctx.createLinearGradient(-10, -56, 10, -10); g.addColorStop(0, colors[0]); g.addColorStop(1, colors[1]);
    ctx.fillStyle = g; ctx.strokeStyle = 'rgba(20,35,20,0.5)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(0, -34, 11, 26, 0, 0, TAU); ctx.fill(); ctx.stroke();
  } else if (style === 'pine') {
    for (let i = 0; i < 3; i++) {
      const py = -16 - i * 13, pw = 22 - i * 4.5;
      ctx.fillStyle = i === 2 ? colors[0] : colors[1]; ctx.strokeStyle = 'rgba(15,28,20,0.45)'; ctx.lineWidth = 1.1;
      poly(ctx, [{ x: 0, y: py - 18 }, { x: pw, y: py }, { x: -pw, y: py }]); ctx.fill(); ctx.stroke();
      if (colors[2]) { ctx.fillStyle = colors[2]; poly(ctx, [{ x: 0, y: py - 18 }, { x: pw * 0.55, y: py - 7 }, { x: -pw * 0.55, y: py - 7 }]); ctx.fill(); }
    }
  } else {
    [[-10, -26, 12], [10, -24, 11], [0, -34, 14], [-6, -38, 10], [7, -36, 10]].forEach(([px, py, pr], idx) => {
      ctx.fillStyle = idx >= 2 ? colors[0] : colors[1]; ctx.strokeStyle = 'rgba(24,20,16,0.35)'; ctx.lineWidth = 1;
      disc(ctx, px + (rng() - 0.5) * 2, py, pr); ctx.stroke();
    });
    if (colors[2]) { ctx.fillStyle = colors[2]; for (const [fx, fy] of [[-7, -34], [5, -39], [11, -27], [-11, -24], [0, -28]]) disc(ctx, fx, fy, 2.5); }
  }
  ctx.restore();
}

export function drawIsoWater(ctx, x, y, z, dx, dy, col, o = ISO_ORIGIN) {
  const pN = P(x, y, z, o), pE = P(x + dx, y, z, o), pS = P(x + dx, y + dy, z, o), pW = P(x, y + dy, z, o);
  ctx.save();
  const g = ctx.createLinearGradient(pN.x, pN.y, pS.x, pS.y); g.addColorStop(0, col.deep); g.addColorStop(1, col.shallow);
  ctx.fillStyle = g; ctx.strokeStyle = 'rgba(15,35,45,0.45)'; ctx.lineWidth = 1.2;
  poly(ctx, [pN, pE, pS, pW]); ctx.fill(); ctx.stroke();
  ctx.save(); poly(ctx, [pN, pE, pS, pW]); ctx.clip();
  ctx.strokeStyle = col.shimmer ?? 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1.2;
  for (let i = 1; i <= 4; i++) seg(ctx, P(x + dx * 0.15, y + (dy * i) / 5, z, o), P(x + dx * 0.85, y + (dy * i) / 5, z, o));
  ctx.restore(); ctx.restore();
}

export function drawIsoBridge(ctx, wx, wy, wz, span, width, col, axis = 'x', posts = 3, o = ISO_ORIGIN) {
  ctx.save(); ctx.strokeStyle = 'rgba(24,16,12,0.55)'; ctx.lineWidth = 1.3;
  const steps = 8, deckA = [], deckB = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, az = Math.sin(t * Math.PI) * 0.72;
    deckA.push(axis === 'x' ? P(wx + t * span, wy, wz + az, o) : P(wx, wy + t * span, wz + az, o));
    deckB.push(axis === 'x' ? P(wx + t * span, wy + width, wz + az, o) : P(wx + width, wy + t * span, wz + az, o));
  }
  ctx.fillStyle = col.deck; poly(ctx, [...deckA, ...deckB.slice().reverse()]); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = col.rail; ctx.lineWidth = 2.6;
  ctx.beginPath(); deckB.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y - 8) : ctx.moveTo(p.x, p.y - 8))); ctx.stroke();
  for (let i = 0; i < posts; i++) {
    const t = posts === 1 ? 0.5 : i / (posts - 1), az = Math.sin(t * Math.PI) * 0.72;
    const p = axis === 'x' ? P(wx + t * span, wy + width, wz + az, o) : P(wx + width, wy + t * span, wz + az, o);
    ctx.fillStyle = col.accent; disc(ctx, p.x, p.y - 10, 3); ctx.stroke();
  }
  ctx.restore();
}

export function drawIsoLantern(ctx, wx, wy, wz, scale, frameCol, glowCol, lit = true, post = true, o = ISO_ORIGIN) {
  const p = P(wx, wy, wz, o);
  ctx.save(); ctx.translate(p.x, p.y); ctx.scale(scale, scale);
  if (post) { ctx.strokeStyle = '#2b2019'; ctx.lineWidth = 3; seg(ctx, { x: 0, y: 0 }, { x: 0, y: -24 }); }
  const ly = post ? -26 : 0;
  if (lit) {
    const g = ctx.createRadialGradient(0, ly, 2, 0, ly, 28); g.addColorStop(0, glowCol); g.addColorStop(1, 'rgba(255,200,80,0)');
    ctx.fillStyle = g; disc(ctx, 0, ly, 28);
  }
  ctx.fillStyle = lit ? glowCol : '#738290'; ctx.strokeStyle = '#231914'; ctx.lineWidth = 1.3;
  ctx.fillRect(-5.5, ly - 7, 11, 13); ctx.strokeRect(-5.5, ly - 7, 11, 13);
  ctx.fillStyle = frameCol; poly(ctx, [{ x: -8, y: ly - 7 }, { x: 0, y: ly - 13 }, { x: 8, y: ly - 7 }]); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function drawIsoClock(ctx, wx, wy, wz, rPx, hourDeg, minDeg, rimCol = '#d4a64a', faceCol = '#fef3c7', o = ISO_ORIGIN) {
  const c = P(wx, wy, wz, o);
  ctx.save(); ctx.translate(c.x, c.y);
  ctx.fillStyle = rimCol; ctx.strokeStyle = '#231914'; ctx.lineWidth = 1.5; disc(ctx, 0, 0, rPx); ctx.stroke();
  ctx.fillStyle = faceCol; disc(ctx, 0, 0, rPx * 0.8); ctx.stroke();
  const ha = ((hourDeg - 90) * Math.PI) / 180, ma = ((minDeg - 90) * Math.PI) / 180;
  ctx.strokeStyle = '#231914'; ctx.lineCap = 'round';
  ctx.lineWidth = 2.2; seg(ctx, { x: 0, y: 0 }, { x: Math.cos(ha) * rPx * 0.45, y: Math.sin(ha) * rPx * 0.45 });
  ctx.lineWidth = 1.5; seg(ctx, { x: 0, y: 0 }, { x: Math.cos(ma) * rPx * 0.68, y: Math.sin(ma) * rPx * 0.68 });
  ctx.restore();
}

export function drawIsoBoat(ctx, wx, wy, wz, scale, hullCol, sailCol, dir = 1, pennantCol = null, o = ISO_ORIGIN) {
  const p = P(wx, wy, wz, o);
  ctx.save(); ctx.translate(p.x, p.y); ctx.scale(dir * scale, scale);
  ctx.fillStyle = hullCol; ctx.strokeStyle = '#231914'; ctx.lineWidth = 1.4;
  poly(ctx, [{ x: -24, y: 0 }, { x: 24, y: 0 }, { x: 15, y: 10 }, { x: -15, y: 10 }]); ctx.fill(); ctx.stroke();
  if (sailCol) {
    ctx.strokeStyle = '#4a3121'; ctx.lineWidth = 2; seg(ctx, { x: 0, y: 0 }, { x: 0, y: -34 });
    ctx.fillStyle = sailCol; ctx.strokeStyle = '#231914'; ctx.lineWidth = 1.2;
    poly(ctx, [{ x: 1, y: -32 }, { x: 18, y: -8 }, { x: 1, y: -4 }]); ctx.fill(); ctx.stroke();
    if (pennantCol) { ctx.fillStyle = pennantCol; poly(ctx, [{ x: 0, y: -34 }, { x: -12, y: -30 }, { x: 0, y: -26 }]); ctx.fill(); ctx.stroke(); }
  }
  ctx.restore();
}

export function drawIsoFountain(ctx, wx, wy, wz, rPx, stoneCol, waterCol, koiCount = 2, o = ISO_ORIGIN) {
  drawIsoCylinder(ctx, wx, wy, wz, rPx, 0.55, { top: stoneCol, light: '#e5e0d5', dark: '#9e978b' }, o);
  const t = P(wx, wy, wz + 0.55, o);
  ctx.save();
  ctx.fillStyle = waterCol; ctx.beginPath(); ctx.ellipse(t.x, t.y, rPx * 0.82, rPx * 0.44, 0, 0, TAU); ctx.fill();
  const kois = [[-rPx * 0.35, -2, '#f97316'], [rPx * 0.3, 2, '#fef3c7'], [-1, rPx * 0.22, '#ef4444']];
  for (let i = 0; i < koiCount; i++) { ctx.fillStyle = kois[i][2]; ctx.beginPath(); ctx.ellipse(t.x + kois[i][0], t.y + kois[i][1], 7.5, 3.4, i * 0.6, 0, TAU); ctx.fill(); }
  drawIsoCylinder(ctx, wx, wy, wz + 0.5, rPx * 0.22, 0.75, { top: '#f4efe6', light: '#e5e0d5', dark: '#9e978b' }, o);
  ctx.restore();
}

export function drawIsoCreature(ctx, wx, wy, wz, kind, color, flip = false, o = ISO_ORIGIN) {
  const p = P(wx, wy, wz, o);
  ctx.save(); ctx.translate(p.x, p.y); if (flip) ctx.scale(-1, 1);
  ctx.strokeStyle = '#231914'; ctx.lineWidth = 1.2;
  if (kind === 'cat') {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, 0, 11, 7, 0, 0, TAU); ctx.fill(); ctx.stroke();
    disc(ctx, 8, -4, 5.5); ctx.stroke();
    ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-9, 1); ctx.quadraticCurveTo(-18, -3, -15, -10); ctx.stroke();
  } else if (kind === 'bird') {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 4, -0.15, 0, TAU); ctx.fill(); ctx.stroke();
    disc(ctx, 5, -3, 3.2); ctx.stroke();
    ctx.fillStyle = '#f59e0b'; poly(ctx, [{ x: 8, y: -4 }, { x: 12, y: -2 }, { x: 8, y: 0 }]); ctx.fill();
  } else if (kind === 'owl') {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, -6, 8, 10.5, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = flip ? '#38bdf8' : '#f59e0b'; disc(ctx, -3.5, -10, 2.6); disc(ctx, 3.5, -10, 2.6);
    if (flip) { ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.ellipse(0, -3, 4.5, 4, 0, 0, TAU); ctx.fill(); }
  } else if (kind === 'butterfly') {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(-5, -3, 6, 4, -0.35, 0, TAU); ctx.ellipse(5, -3, 6, 4, 0.35, 0, TAU); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function drawIsoGear(ctx, wx, wy, wz, rPx, teeth = 8, col = '#d4a64a', o = ISO_ORIGIN) {
  const c = P(wx, wy, wz, o);
  ctx.save(); ctx.translate(c.x, c.y); ctx.fillStyle = col; ctx.strokeStyle = '#231914'; ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i * Math.PI) / teeth, rad = i % 2 === 0 ? rPx : rPx * 0.76;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#231914'; disc(ctx, 0, 0, rPx * 0.3);
  ctx.restore();
}

export function drawIsoUmbrella(ctx, wx, wy, wz, rPx, c1, c2, o = ISO_ORIGIN) {
  const b = P(wx, wy, wz, o), t = P(wx, wy, wz + 1.4, o);
  ctx.save(); ctx.strokeStyle = '#4a3121'; ctx.lineWidth = 2.2; seg(ctx, b, t);
  for (let i = 0; i < 6; i++) {
    const a0 = (i * Math.PI) / 3, a1 = ((i + 1) * Math.PI) / 3;
    ctx.fillStyle = i % 2 === 0 ? c1 : c2; ctx.strokeStyle = '#231914'; ctx.lineWidth = 1;
    poly(ctx, [{ x: t.x, y: t.y - 6 }, { x: t.x + Math.cos(a0) * rPx, y: t.y + Math.sin(a0) * rPx * 0.55 }, { x: t.x + Math.cos(a1) * rPx, y: t.y + Math.sin(a1) * rPx * 0.55 }]);
    ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function drawIsoDustMotes(ctx, x, y, w, h, count, col, seed) {
  const rng = createRng(seed); ctx.save(); ctx.fillStyle = col;
  for (let i = 0; i < count; i++) { ctx.globalAlpha = 0.25 + rng() * 0.55; disc(ctx, x + rng() * w, y + rng() * h, 1 + rng() * 1.5); }
  ctx.restore();
}

export function getPaperGrain(w, h, seed = 42) {
  const key = `${w}x${h}:${seed}`;
  if (paperCache.has(key)) return paperCache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'), rng = createRng(seed);
  for (let i = 0; i < 1500; i++) { ctx.fillStyle = rng() > 0.5 ? 'rgba(255,248,232,0.04)' : 'rgba(30,18,12,0.04)'; ctx.fillRect(rng() * w, rng() * h, 1.4, 1.4); }
  paperCache.set(key, c); return c;
}

export function drawIsoProp(ctx, wx, wy, wz, kind, c1, c2, o = ISO_ORIGIN) {
  const p = P(wx, wy, wz, o); ctx.save();
  if (kind === 'flowerbed') {
    drawIsoBox(ctx, wx - 0.6, wy - 0.35, wz, 1.2, 0.7, 0.25, { top: '#5c4033', left: c1, right: '#6b4f35' }, o);
    for (const [dx, dy, f] of [[-0.35, 0, 1], [0, -0.1, 0], [0.35, 0.05, 1], [-0.15, 0.14, 1], [0.22, -0.1, 1]]) {
      const q = P(wx + dx, wy + dy, wz + 0.32, o);
      ctx.fillStyle = '#2d6a4f'; disc(ctx, q.x, q.y, 5.5);
      if (f) { ctx.fillStyle = c2; disc(ctx, q.x, q.y - 2, 2.5); }
    }
  } else if (kind === 'bench') {
    drawIsoBox(ctx, wx - 0.55, wy - 0.22, wz + 0.22, 1.1, 0.44, 0.12, { top: c1, left: c2, right: c2 }, o);
    drawIsoBox(ctx, wx - 0.55, wy - 0.22, wz + 0.34, 1.1, 0.1, 0.32, { top: c1, left: c2, right: c2 }, o);
    ctx.strokeStyle = c2; ctx.lineWidth = 1.6;
    for (const dx of [-0.4, 0.4]) seg(ctx, P(wx + dx, wy + 0.15, wz + 0.22, o), P(wx + dx, wy + 0.15, wz, o));
  } else if (kind === 'crates') {
    drawIsoBox(ctx, wx - 0.4, wy - 0.4, wz, 0.65, 0.65, 0.52, { top: c1, left: '#7c4f2b', right: '#5c381c', shadow: true }, o);
    drawIsoBox(ctx, wx + 0.1, wy - 0.25, wz, 0.45, 0.45, 0.38, { top: c2, left: c1, right: '#6b4226' }, o);
    drawIsoCylinder(ctx, wx - 0.08, wy - 0.08, wz + 0.52, 5, 0.32, { top: '#e07a5f', light: c2, dark: '#7c2d12' }, o);
  } else if (kind === 'lily') {
    ctx.fillStyle = c1; ctx.beginPath(); ctx.ellipse(p.x, p.y, 7.5, 4.2, 0, 0.35, TAU); ctx.lineTo(p.x, p.y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c2; disc(ctx, p.x - 1, p.y - 1.5, 2.3);
  }
  ctx.restore();
}

export function applyAtelierPaper(ctx, w, h, seed, vigAlpha = 0.2) {
  ctx.drawImage(getPaperGrain(w, h, seed), 0, 0);
  const v = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.3, w * 0.5, h * 0.5, w * 0.78);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(14,10,8,${vigAlpha})`);
  ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
}
