// Plate IV: Grand Orient Dining Car (Inspector - 10 anomalies - 110s)
import { INK, applyPaperFinish, drawCandleStick, drawCloudBank, drawDustMotes, drawGradientRect, drawSoftShadow, drawWoodPlanks, roundRectPath } from '../engine/artPrimitives.js';

export const plateDiningCar = {
  id: 'diningcar',
  index: 4,
  title: 'Grand Orient Dining Car',
  subtitle: 'Alpine Night Express · First Class',
  difficulty: 'Inspector',
  timeLimitSec: 110,
  seed: 404,
  palette: ['#6d1b2b', '#d4a64a', '#162447', '#f5ede0'],
  anomalies: [
    { id: 'overhead-rails', x: 112, y: 66, hitRadius: 32, label: 'Brass Luggage Rail', category: 'count', clue: 'The left brass luggage rack has 3 vertical stanchions instead of 2.' },
    { id: 'suitcase-strap', x: 416, y: 70, hitRadius: 32, label: 'Valise Leather Straps', category: 'chromatic', clue: 'The overhead trunk straps shift from tan leather to forest emerald.' },
    { id: 'snow-moon', x: 260, y: 124, hitRadius: 36, label: 'Alpine Full Moon', category: 'silhouette', clue: 'The moon above the snowy ridge shifts from the left peak to the right.' },
    { id: 'curtain-tie', x: 148, y: 198, hitRadius: 30, label: 'Velvet Curtain Tassel', category: 'chromatic', clue: 'The left drape gold tie-back band is replaced with crimson silk.' },
    { id: 'wall-sconce', x: 388, y: 196, hitRadius: 32, label: 'Art-Deco Wall Sconce', category: 'count', clue: 'The brass wall sconce holds 3 candle flames instead of 2.' },
    { id: 'car-plaque', x: 94, y: 304, hitRadius: 30, label: 'Carriage Brass Plaque', category: 'detail', clue: 'The riveted carriage plate reads NO. 07 instead of NO. 04.' },
    { id: 'wine-goblets', x: 204, y: 324, hitRadius: 32, label: 'Crystal Goblet Setting', category: 'count', clue: 'The left white-linen table is set with 3 crystal goblets instead of 2.' },
    { id: 'silver-cloche', x: 336, y: 334, hitRadius: 32, label: 'Silver Serving Cloche', category: 'silhouette', clue: 'The silver dinner dome lacks its arched top crown handle.' },
    { id: 'menu-crest', x: 424, y: 386, hitRadius: 30, label: 'Table Menu Card', category: 'chromatic', clue: 'The propped dinner menu emblem switches from gold foil to cobalt blue.' },
    { id: 'aisle-carpet', x: 260, y: 488, hitRadius: 36, label: 'Pullman Aisle Runner', category: 'chromatic', clue: 'The central art-deco carpet diamonds shift from amber to teal.' },
  ],
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawGradientRect(ctx, 0, 0, w, 405, '#4b1f1b', '#2c1210');
    ctx.strokeStyle = 'rgba(212,166,74,0.22)'; ctx.lineWidth = 2;
    for (const px of [36, 150, 370, 484]) { ctx.beginPath(); ctx.moveTo(px, 96); ctx.lineTo(px, 405); ctx.stroke(); }
    ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 96); ctx.quadraticCurveTo(260, 12, 520, 96); ctx.stroke();
    ctx.save(); roundRectPath(ctx, 174, 86, 172, 166, 14); ctx.clip();
    drawGradientRect(ctx, 174, 86, 172, 166, '#0f172a', '#1e3a5f');
    drawCloudBank(ctx, 178, 100, 160, 40, 'rgba(148,163,184,0.2)', this.seed + 3);
    ctx.fillStyle = '#e2e8f0';
    for (const [sx, sy] of [[192, 110], [234, 102], [292, 108], [326, 124]]) { ctx.beginPath(); ctx.arc(sx, sy, 1.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#fef3c7'; ctx.beginPath(); ctx.arc(diff('snow-moon') ? 286 : 234, 124, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.moveTo(174, 252); ctx.lineTo(222, 166); ctx.lineTo(266, 214); ctx.lineTo(308, 158); ctx.lineTo(346, 252); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(222, 166); ctx.lineTo(208, 192); ctx.lineTo(234, 190); ctx.closePath();
    ctx.moveTo(308, 158); ctx.lineTo(294, 188); ctx.lineTo(322, 186); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 5; roundRectPath(ctx, 174, 86, 172, 166, 14); ctx.stroke();
    ctx.save(); ctx.fillStyle = '#7f1d1d'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(174, 86); ctx.lineTo(196, 86); ctx.quadraticCurveTo(182, 168, 198, 252); ctx.lineTo(174, 252); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('curtain-tie') ? '#be123c' : '#eab308';
    roundRectPath(ctx, 134, 190, 48, 12, 4); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(42, 82); ctx.lineTo(178, 82); ctx.moveTo(42, 54); ctx.lineTo(178, 54); ctx.stroke();
    for (const sx of (diff('overhead-rails') ? [76, 112, 148] : [84, 140])) { ctx.beginPath(); ctx.moveTo(sx, 54); ctx.lineTo(sx, 82); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(342, 84); ctx.lineTo(480, 84); ctx.stroke();
    ctx.fillStyle = '#7c4a2d'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    roundRectPath(ctx, 376, 48, 80, 34, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('suitcase-strap') ? '#059669' : '#e0a96d';
    ctx.fillRect(392, 48, 8, 34); ctx.strokeRect(392, 48, 8, 34);
    ctx.fillRect(432, 48, 8, 34); ctx.strokeRect(432, 48, 8, 34);
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#c89b44'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    roundRectPath(ctx, 378, 214, 20, 26, 4); ctx.fill(); ctx.stroke();
    for (const cx of (diff('wall-sconce') ? [364, 388, 412] : [374, 402])) drawCandleStick(ctx, cx, 212, '#fef3c7', true);
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#d4a64a'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    roundRectPath(ctx, 54, 286, 80, 34, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#23160f'; ctx.font = '700 16px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(diff('car-plaque') ? 'NO. 07' : 'NO. 04', 94, 303); ctx.restore();
    drawWoodPlanks(ctx, 0, 404, w, h - 404, '#5c3822', '#3a2112', this.seed, 5);
    for (const bx of [32, 434]) {
      ctx.fillStyle = '#6d1b2b'; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      roundRectPath(ctx, bx, 340, 54, 90, 8); ctx.fill(); ctx.stroke();
    }
    drawSoftShadow(ctx, 184, 434, 86, 12, 0.28);
    ctx.fillStyle = '#f5ede0'; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    roundRectPath(ctx, 108, 342, 134, 58, 6); ctx.fill(); ctx.stroke();
    drawCandleStick(ctx, 146, 342, '#fffbeb', true);
    for (const gx of (diff('wine-goblets') ? [178, 204, 230] : [188, 222])) {
      ctx.save(); ctx.fillStyle = 'rgba(224,242,254,0.65)'; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(gx - 8, 314); ctx.lineTo(gx + 8, 314); ctx.quadraticCurveTo(gx + 7, 329, gx, 330); ctx.quadraticCurveTo(gx - 7, 329, gx - 8, 314); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#9f1239'; ctx.fillRect(gx - 5, 320, 10, 6);
      ctx.beginPath(); ctx.moveTo(gx, 330); ctx.lineTo(gx, 340); ctx.moveTo(gx - 6, 340); ctx.lineTo(gx + 6, 340); ctx.stroke();
      ctx.restore();
    }
    drawSoftShadow(ctx, 368, 434, 86, 12, 0.28);
    ctx.fillStyle = '#f5ede0'; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    roundRectPath(ctx, 294, 342, 160, 58, 6); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(336, 344, 34, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(336, 342, 26, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (!diff('silver-cloche')) { ctx.fillStyle = '#eab308'; ctx.beginPath(); ctx.arc(336, 313, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#fffbeb'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    roundRectPath(ctx, 404, 362, 40, 48, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('menu-crest') ? '#2563eb' : '#d97706';
    ctx.beginPath(); ctx.arc(424, 382, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.fillStyle = '#7f1d1d'; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(212, 430); ctx.lineTo(308, 430); ctx.lineTo(352, 548); ctx.lineTo(168, 548); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('aisle-carpet') ? '#0d9488' : '#f59e0b';
    for (const [dy, dw, dh] of [[456, 28, 16], [492, 36, 20], [528, 42, 20]]) {
      ctx.beginPath(); ctx.moveTo(260, dy - dh * 0.5); ctx.lineTo(260 + dw * 0.5, dy); ctx.lineTo(260, dy + dh * 0.5); ctx.lineTo(260 - dw * 0.5, dy); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    drawDustMotes(ctx, 120, 220, 280, 150, 14, '#fde68a', this.seed + 8);
    applyPaperFinish(ctx, w, h, this.seed, 0.22);
  },
};
