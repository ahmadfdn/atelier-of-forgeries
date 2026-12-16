// Dual-plate wax stamps, brass hint sonar, synced 2.0x Brass/UV/Blink optical loupe, and ink blots.
import { HINT_DURATION_MS, LOUPE_RADIUS, LOUPE_ZOOM } from '../config.js';
const TAU = Math.PI * 2;
const MONO = '700 10px ui-monospace,SFMono-Regular,Menlo,monospace';
const ring = (ctx, x, y, r, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); };

export function renderPlateOverlays({
  ctx, sourceCanvas, alternateCanvas, activeAnomalies, finds, hintState,
  cursor, loupeEnabled, uvEnabled, blinkActive, waxPct = 100, reticleActive, inkBlots, sparkles, nowMs,
}) {
  const w = sourceCanvas.width, h = sourceCanvas.height;
  // In-world Candlelight Decay chiaroscuro: dims scene edges into warm candlelight as wax drops below 40%
  if (waxPct < 40) {
    const dim = Math.min(0.56, ((40 - waxPct) / 40) * 0.56);
    const cx = cursor?.active ? cursor.x : w * 0.5, cy = cursor?.active ? cursor.y : h * 0.5;
    const cg = ctx.createRadialGradient(cx, cy, 85, cx, cy, w * 0.78);
    cg.addColorStop(0, 'rgba(255,200,110,0.06)');
    cg.addColorStop(0.55, `rgba(28,12,6,${(dim * 0.45).toFixed(3)})`);
    cg.addColorStop(1, `rgba(16,6,4,${dim.toFixed(3)})`);
    ctx.save(); ctx.fillStyle = cg; ctx.fillRect(0, 0, w, h); ctx.restore();
  }
  if (uvEnabled) { ctx.save(); ctx.fillStyle = 'rgba(28,44,128,0.13)'; ctx.fillRect(0, 0, w, h); ctx.restore(); }

  finds.forEach((find, idx) => {
    const a = activeAnomalies.find((item) => item.id === find.id);
    if (!a) return;
    const age = Math.max(0, nowMs - (find.timestampMs ?? nowMs));
    const r = Math.max(19, a.hitRadius * 0.78) * (age < 320 ? 1 + Math.sin((age / 320) * Math.PI) * 0.16 : 1);
    ctx.save();
    ring(ctx, a.x, a.y, r + 2, 'rgba(255,224,130,0.6)', 4.5);
    ring(ctx, a.x, a.y, r, '#fff4d4', 2.6);
    ring(ctx, a.x, a.y, r - 2.3, '#d93829', 2.2);
    const tagY = a.y - r - 8 < 18 ? a.y + r + 10 : a.y - r - 9;
    ctx.fillStyle = '#23160f'; ctx.strokeStyle = '#e7bd63'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(a.x - 14, tagY - 9, 28, 17, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde68a'; ctx.font = MONO; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(`#${idx + 1}`, a.x, tagY);
    ctx.restore();
  });

  if (hintState && nowMs - hintState.startedAtMs < HINT_DURATION_MS) {
    const t = activeAnomalies.find((a) => a.id === hintState.anomalyId);
    if (t) {
      const p = ((nowMs - hintState.startedAtMs) % 1200) / 1200;
      ctx.save();
      ring(ctx, t.x, t.y, 18 + p * 36, `rgba(251,191,36,${0.85 * (1 - p)})`, 3);
      ctx.setLineDash([6, 4]); ring(ctx, t.x, t.y, t.hitRadius + 6, '#fbbf24', 2.4); ctx.setLineDash([]);
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.2;
      for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
        ctx.beginPath();
        ctx.moveTo(t.x + Math.cos(ang) * (t.hitRadius + 10), t.y + Math.sin(ang) * (t.hitRadius + 10));
        ctx.lineTo(t.x + Math.cos(ang) * (t.hitRadius + 19), t.y + Math.sin(ang) * (t.hitRadius + 19));
        ctx.stroke();
      }
      const tagY = t.y + t.hitRadius + 24 > h - 14 ? t.y - t.hitRadius - 18 : t.y + t.hitRadius + 18;
      ctx.fillStyle = 'rgba(28,19,12,0.92)'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(t.x - 42, tagY - 10, 84, 20, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fde68a'; ctx.font = MONO; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('HINT ZONE', t.x, tagY + 0.5);
      ctx.restore();
    }
  }

  for (const b of inkBlots) {
    const age = nowMs - b.createdAtMs;
    if (age > 2400) continue;
    ctx.save(); ctx.globalAlpha = Math.max(0, 1 - age / 2400) * 0.88;
    ctx.fillStyle = '#7f1d1d'; ctx.strokeStyle = '#fecaca'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(b.x, b.y, 13, 0, TAU); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 5; i++) { const a = (i * TAU) / 5 + 0.4; ctx.beginPath(); ctx.arc(b.x + Math.cos(a) * 18, b.y + Math.sin(a) * 18, 3, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = '#fee2e2'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(b.x - 5, b.y - 5); ctx.lineTo(b.x + 5, b.y + 5); ctx.moveTo(b.x + 5, b.y - 5); ctx.lineTo(b.x - 5, b.y + 5); ctx.stroke();
    ctx.restore();
  }

  for (const sp of sparkles) {
    const age = nowMs - sp.createdAtMs;
    if (age > 900) continue;
    const t = age / 900;
    ctx.save(); ctx.globalAlpha = 1 - t; ctx.fillStyle = '#fde68a';
    for (let i = 0; i < 8; i++) { const ang = (i * Math.PI) / 4, d = 12 + t * 34; ctx.beginPath(); ctx.arc(sp.x + Math.cos(ang) * d, sp.y + Math.sin(ang) * d, 2.5 * (1 - t * 0.5), 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  if (cursor?.active) {
    const lx = Math.max(24, Math.min(w - 24, cursor.x)), ly = Math.max(24, Math.min(h - 24, cursor.y));
    if (loupeEnabled) {
      const r = LOUPE_RADIUS, srcR = r / LOUPE_ZOOM;
      const sx = Math.max(0, Math.min(w - srcR * 2, lx - srcR)), sy = Math.max(0, Math.min(h - srcR * 2, ly - srcR));
      const lensSrc = blinkActive && alternateCanvas && Math.floor(nowMs / 240) % 2 === 1 ? alternateCanvas : sourceCanvas;

      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4;
      ctx.beginPath(); ctx.arc(lx, ly, r, 0, TAU); ctx.fillStyle = '#1b1410'; ctx.fill(); ctx.restore();

      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, r - 2, 0, TAU); ctx.clip();
      ctx.drawImage(lensSrc, sx, sy, srcR * 2, srcR * 2, lx - r, ly - r, r * 2, r * 2);
      if (uvEnabled) { ctx.fillStyle = 'rgba(56,189,248,0.14)'; ctx.fillRect(lx - r, ly - r, r * 2, r * 2); }
      if (blinkActive) { ctx.fillStyle = 'rgba(250,204,21,0.08)'; ctx.fillRect(lx - r, ly - r, r * 2, r * 2); }
      ctx.strokeStyle = 'rgba(255,255,255,0.34)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(lx, ly, r - 8, Math.PI * 1.15, Math.PI * 1.55); ctx.stroke();
      ctx.strokeStyle = blinkActive ? 'rgba(250,204,21,0.85)' : uvEnabled ? 'rgba(125,211,252,0.75)' : 'rgba(251,191,36,0.75)';
      ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(lx - 10, ly); ctx.lineTo(lx + 10, ly); ctx.moveTo(lx, ly - 10); ctx.lineTo(lx, ly + 10); ctx.stroke();
      ctx.restore();

      const rim = blinkActive ? '#facc15' : uvEnabled ? '#38bdf8' : '#d6a64d';
      ctx.save();
      ring(ctx, lx, ly, r, rim, 4); ring(ctx, lx, ly, r + 2, '#241710', 1.5);
      const txt = blinkActive ? 'BLINK 2×' : uvEnabled ? 'UV 2.0×' : '2.0×';
      const bw = blinkActive ? 54 : uvEnabled ? 48 : 34;
      ctx.fillStyle = '#21160f'; ctx.strokeStyle = rim; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(lx - bw * 0.5, ly + r - 9, bw, 16, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = blinkActive ? '#fef08a' : uvEnabled ? '#bae6fd' : '#fde68a';
      ctx.font = '700 9px ui-monospace,SFMono-Regular,Menlo,monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(txt, lx, ly + r - 0.5);
      ctx.restore();
    } else if (reticleActive) {
      ctx.save(); ring(ctx, lx, ly, 15, '#fbbf24', 1.8);
      ctx.beginPath(); ctx.moveTo(lx - 22, ly); ctx.lineTo(lx - 6, ly); ctx.moveTo(lx + 6, ly); ctx.lineTo(lx + 22, ly);
      ctx.moveTo(lx, ly - 22); ctx.lineTo(lx, ly - 6); ctx.moveTo(lx, ly + 6); ctx.lineTo(lx, ly + 22); ctx.stroke();
      ctx.restore();
    }
  }
}
