// Overlays for dual-panel wax stamps, brass hint sonar, synchronized 1.8x loupe, UV lamp, and ink blots.

import { HINT_DURATION_MS, LOUPE_RADIUS, LOUPE_ZOOM } from '../config.js';

export function renderPlateOverlays({
  ctx,
  sourceCanvas,
  plate,
  finds,
  hintState,
  cursor,
  loupeEnabled,
  uvEnabled,
  reticleActive,
  inkBlots,
  sparkles,
  nowMs,
}) {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;

  // Optional UV lamp subtle wash over entire plate for high-contrast brush inspection
  if (uvEnabled) {
    ctx.save();
    ctx.fillStyle = 'rgba(32, 48, 128, 0.14)';
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // 1. Found anomaly wax-brass stamps (shown identically on BOTH plates)
  finds.forEach((find, idx) => {
    const a = plate.anomalies.find((item) => item.id === find.id);
    if (!a) return;
    const ageMs = Math.max(0, nowMs - (find.timestampMs ?? nowMs));
    const popScale = ageMs < 350 ? 1 + Math.sin((ageMs / 350) * Math.PI) * 0.18 : 1;
    const r = Math.max(20, a.hitRadius * 0.78) * popScale;

    ctx.save();
    // Outer glow
    ctx.strokeStyle = 'rgba(255, 224, 130, 0.65)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(a.x, a.y, r + 2, 0, Math.PI * 2);
    ctx.stroke();

    // Crisp crimson-gold double ring
    ctx.strokeStyle = '#fff4d4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(a.x, a.y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#d93829';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(a.x, a.y, r - 2.5, 0, Math.PI * 2);
    ctx.stroke();

    // Numbered wax tag pill above the ring
    const label = `#${idx + 1}`;
    const tagY = a.y - r - 8 < 18 ? a.y + r + 10 : a.y - r - 9;
    ctx.fillStyle = '#23160f';
    ctx.strokeStyle = '#e7bd63';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(a.x - 14, tagY - 9, 28, 18, 9);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fde68a';
    ctx.font = '700 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, a.x, tagY + 0.5);
    ctx.restore();
  });

  // 2. Brass Hint Sonar (when active for HINT_DURATION_MS)
  if (hintState && nowMs - hintState.startedAtMs < HINT_DURATION_MS) {
    const target = plate.anomalies.find((a) => a.id === hintState.anomalyId);
    if (target) {
      const elapsed = nowMs - hintState.startedAtMs;
      const pulse = (elapsed % 1200) / 1200;
      ctx.save();

      // Expanding golden sonar wave
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.85 * (1 - pulse)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(target.x, target.y, 18 + pulse * 36, 0, Math.PI * 2);
      ctx.stroke();

      // Dashed brass compass reticle
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(target.x, target.y, target.hitRadius + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // 4 directional compass ticks
      const tickR1 = target.hitRadius + 10;
      const tickR2 = target.hitRadius + 19;
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.2;
      for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
        ctx.beginPath();
        ctx.moveTo(target.x + Math.cos(ang) * tickR1, target.y + Math.sin(ang) * tickR1);
        ctx.lineTo(target.x + Math.cos(ang) * tickR2, target.y + Math.sin(ang) * tickR2);
        ctx.stroke();
      }

      // Hint banner tag
      const tagY = target.y + target.hitRadius + 24 > h - 14 ? target.y - target.hitRadius - 18 : target.y + target.hitRadius + 18;
      ctx.fillStyle = 'rgba(28, 19, 12, 0.9)';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(target.x - 42, tagY - 10, 84, 20, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('HINT ZONE', target.x, tagY + 0.5);
      ctx.restore();
    }
  }

  // 3. Miss Ink Blots
  for (const blot of inkBlots) {
    const age = nowMs - blot.createdAtMs;
    if (age > 2400) continue;
    const alpha = Math.max(0, 1 - age / 2400);
    ctx.save();
    ctx.globalAlpha = alpha * 0.86;
    ctx.fillStyle = '#7f1d1d';
    ctx.strokeStyle = '#fecaca';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(blot.x, blot.y, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Small ink droplets
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 + 0.4;
      ctx.beginPath();
      ctx.arc(blot.x + Math.cos(a) * 18, blot.y + Math.sin(a) * 18, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = '#fee2e2';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(blot.x - 5, blot.y - 5);
    ctx.lineTo(blot.x + 5, blot.y + 5);
    ctx.moveTo(blot.x + 5, blot.y - 5);
    ctx.lineTo(blot.x - 5, blot.y + 5);
    ctx.stroke();
    ctx.restore();
  }

  // 4. Gold-Leaf Discovery Sparkles
  for (const sp of sparkles) {
    const age = nowMs - sp.createdAtMs;
    if (age > 900) continue;
    const t = age / 900;
    ctx.save();
    ctx.globalAlpha = 1 - t;
    ctx.fillStyle = '#fde68a';
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const dist = 12 + t * 34;
      const sx = sp.x + Math.cos(ang) * dist;
      const sy = sp.y + Math.sin(ang) * dist;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.5 * (1 - t * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 5. Synchronized Dual Brass Loupe (or precision crosshair)
  if (cursor && cursor.active) {
    const lx = Math.max(24, Math.min(w - 24, cursor.x));
    const ly = Math.max(24, Math.min(h - 24, cursor.y));

    if (loupeEnabled) {
      const r = LOUPE_RADIUS;
      const srcRadius = r / LOUPE_ZOOM;
      const sx = Math.max(0, Math.min(w - srcRadius * 2, lx - srcRadius));
      const sy = Math.max(0, Math.min(h - srcRadius * 2, ly - srcRadius));

      ctx.save();
      // Drop shadow under brass loupe
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 4;
      ctx.beginPath();
      ctx.arc(lx, ly, r, 0, Math.PI * 2);
      ctx.fillStyle = '#1b1410';
      ctx.fill();
      ctx.restore();

      // Magnified lens interior
      ctx.save();
      ctx.beginPath();
      ctx.arc(lx, ly, r - 2, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(
        sourceCanvas,
        sx,
        sy,
        srcRadius * 2,
        srcRadius * 2,
        lx - r,
        ly - r,
        r * 2,
        r * 2
      );

      if (uvEnabled) {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.fillRect(lx - r, ly - r, r * 2, r * 2);
      }

      // Subtle glass reflection crescent
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(lx, ly, r - 8, Math.PI * 1.15, Math.PI * 1.55);
      ctx.stroke();

      // Center precision crosshair inside lens
      ctx.strokeStyle = uvEnabled ? 'rgba(125, 211, 252, 0.7)' : 'rgba(251, 191, 36, 0.7)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(lx - 9, ly);
      ctx.lineTo(lx + 9, ly);
      ctx.moveTo(lx, ly - 9);
      ctx.lineTo(lx, ly + 9);
      ctx.stroke();
      ctx.restore();

      // Ornate double brass bezel
      ctx.save();
      ctx.strokeStyle = uvEnabled ? '#38bdf8' : '#d6a64d';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(lx, ly, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#2c1e14';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(lx, ly, r + 2, 0, Math.PI * 2);
      ctx.stroke();

      // Tiny loupe magnification badge at bottom of bezel
      ctx.fillStyle = '#21160f';
      ctx.strokeStyle = uvEnabled ? '#38bdf8' : '#d6a64d';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(lx - 20, ly + r - 9, 40, 16, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = uvEnabled ? '#bae6fd' : '#fde68a';
      ctx.font = '700 9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(uvEnabled ? 'UV 1.8×' : '1.8×', lx, ly + r - 0.5);
      ctx.restore();
    } else if (reticleActive) {
      ctx.save();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(lx, ly, 15, 0, Math.PI * 2);
      ctx.moveTo(lx - 22, ly);
      ctx.lineTo(lx - 6, ly);
      ctx.moveTo(lx + 6, ly);
      ctx.lineTo(lx + 22, ly);
      ctx.moveTo(lx, ly - 22);
      ctx.lineTo(lx, ly - 6);
      ctx.moveTo(lx, ly + 6);
      ctx.lineTo(lx, ly + 22);
      ctx.stroke();
      ctx.restore();
    }
  }
}
