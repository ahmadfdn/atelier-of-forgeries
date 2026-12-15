// Plate III: Harbor Lantern Bookshop (Journeyman - 10 anomalies - 115s)
import {
  INK, applyPaperFinish, drawBookStack, drawCloudBank, drawDustMotes, drawGlassBottle, drawGradientRect,
  drawLantern, drawOpenJournal, drawRug, drawSoftShadow, drawWoodPlanks, drawWoodShelf, roundRectPath,
} from '../engine/artPrimitives.js';

export const plateBookshop = {
  id: 'bookshop',
  index: 3,
  title: 'Harbor Lantern Bookshop',
  subtitle: 'Quayside Folio Loft · Coral Dusk',
  difficulty: 'Journeyman',
  timeLimitSec: 115,
  seed: 303,
  palette: ['#264653', '#e76f51', '#e9c46a', '#f4ede2'],
  anomalies: [
    { id: 'harbor-lanterns', x: 110, y: 82, hitRadius: 36, label: 'Paper Lantern Row', category: 'count', clue: 'There are 3 paper lanterns hanging beneath the beam instead of 2.' },
    { id: 'shop-sign-year', x: 422, y: 76, hitRadius: 32, label: 'Quayside Folio Plaque', category: 'detail', clue: 'The wooden shop plaque crest displays an anchor symbol instead of a quill.' },
    { id: 'lighthouse-stripe', x: 222, y: 162, hitRadius: 30, label: 'Bay Lighthouse', category: 'chromatic', clue: 'The distant lighthouse band switches from crimson red to cobalt blue.' },
    { id: 'sailboat-pennant', x: 298, y: 196, hitRadius: 30, label: 'Harbor Sloop Pennant', category: 'silhouette', clue: 'The sailboat mast pennant streams to the right instead of the left.' },
    { id: 'emerald-spine', x: 94, y: 236, hitRadius: 30, label: 'Folio Shelf Spine', category: 'chromatic', clue: 'A thick volume on the left shelf swaps its spine from emerald to vermilion.' },
    { id: 'bottle-ship', x: 418, y: 244, hitRadius: 32, label: 'Ship in a Bottle', category: 'count', clue: 'The miniature frigate inside the glass bottle hoists 2 masts instead of 3.' },
    { id: 'brass-globe', x: 424, y: 356, hitRadius: 32, label: 'Terrestrial Brass Globe', category: 'silhouette', clue: 'The antique globe meridian ring tilts left instead of right.' },
    { id: 'rolling-ladder', x: 162, y: 330, hitRadius: 32, label: 'Library Rolling Ladder', category: 'count', clue: 'The wooden library ladder is missing a rung near the center.' },
    { id: 'counter-bell', x: 320, y: 416, hitRadius: 30, label: 'Brass Service Bell', category: 'detail', clue: 'The brass service bell on the counter is missing its top plunger knob.' },
    { id: 'rug-medallion', x: 256, y: 500, hitRadius: 34, label: 'Woven Floor Medallion', category: 'chromatic', clue: 'The woven shop rug centerpiece diamond changes from saffron gold to teal.' },
  ],
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawGradientRect(ctx, 0, 0, w, 420, '#eadbc8', '#cbb59b');
    for (let x = 26; x < w; x += 38) {
      ctx.fillStyle = 'rgba(120,82,48,0.05)'; ctx.fillRect(x, 0, 14, 420);
    }
    drawWoodPlanks(ctx, 0, 420, w, h - 420, '#9c6e47', '#6c4728', this.seed, 5);
    ctx.save(); roundRectPath(ctx, 184, 86, 152, 168, 6); ctx.clip();
    drawGradientRect(ctx, 184, 86, 152, 92, '#3d5a80', '#ee6c4d');
    drawCloudBank(ctx, 186, 94, 148, 36, 'rgba(254,215,170,0.45)', this.seed + 4);
    drawGradientRect(ctx, 184, 178, 152, 76, '#2a9d8f', '#1d4e5f');
    ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1.2;
    for (const wy of [224, 240]) { ctx.beginPath(); ctx.moveTo(196, wy); ctx.lineTo(324, wy); ctx.stroke(); }
    ctx.fillStyle = '#334155'; ctx.fillRect(190, 192, 52, 12);
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(212, 192); ctx.lineTo(216, 134); ctx.lineTo(228, 134); ctx.lineTo(232, 192); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('lighthouse-stripe') ? '#2563eb' : '#dc2626';
    ctx.fillRect(214, 154, 16, 16); ctx.strokeRect(214, 154, 16, 16);
    ctx.fillStyle = '#fde047'; ctx.fillRect(217, 126, 10, 8);
    ctx.fillStyle = '#5c3a21'; ctx.beginPath(); ctx.moveTo(274, 212); ctx.lineTo(318, 212); ctx.lineTo(310, 224); ctx.lineTo(282, 224); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fffbeb'; ctx.beginPath(); ctx.moveTo(296, 210); ctx.lineTo(296, 174); ctx.lineTo(278, 208); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e63946'; ctx.beginPath(); ctx.moveTo(296, 174);
    if (diff('sailboat-pennant')) { ctx.lineTo(314, 179); ctx.lineTo(296, 184); }
    else { ctx.lineTo(278, 179); ctx.lineTo(296, 184); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#52341d'; ctx.lineWidth = 6; roundRectPath(ctx, 184, 86, 152, 168, 6); ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(260, 86); ctx.lineTo(260, 254); ctx.moveTo(184, 172); ctx.lineTo(336, 172); ctx.stroke();
    const lanternXs = diff('harbor-lanterns') ? [82, 110, 138] : [92, 128];
    for (const lx of lanternXs) drawLantern(ctx, lx, 82, 0.72, '#8b3a2b', '#fb923c', true);
    ctx.save(); drawSoftShadow(ctx, 422, 84, 52, 22, 0.2);
    ctx.fillStyle = '#472d1b'; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    roundRectPath(ctx, 372, 48, 100, 56, 6); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#e9c46a'; ctx.lineWidth = 1.6; roundRectPath(ctx, 378, 54, 88, 44, 4); ctx.stroke();
    ctx.fillStyle = '#fde68a';
    if (diff('shop-sign-year')) {
      ctx.beginPath(); ctx.moveTo(422, 62); ctx.lineTo(422, 90); ctx.moveTo(410, 72); ctx.lineTo(434, 72); ctx.stroke();
      ctx.beginPath(); ctx.arc(422, 78, 12, 0.2, Math.PI - 0.2); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.ellipse(422, 74, 18, 6, -0.45, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(404, 84); ctx.lineTo(438, 65); ctx.stroke();
    }
    ctx.restore();
    drawWoodShelf(ctx, 42, 254, 124, 10, '#805230', '#523219');
    drawWoodShelf(ctx, 42, 338, 124, 10, '#805230', '#523219');
    drawBookStack(ctx, 48, 254, [
      { w: 14, h: 48, color: '#1d4ed8' }, { w: 13, h: 42, color: '#b45309' },
      { w: 18, h: 52, color: diff('emerald-spine') ? '#dc2626' : '#059669' },
      { w: 14, h: 44, color: '#7c2d12' }, { w: 16, h: 49, color: '#0f766e' },
    ]);
    drawBookStack(ctx, 50, 338, [{ w: 15, h: 44, color: '#9a3412' }, { w: 14, h: 50, color: '#334155' }, { w: 17, h: 46, color: '#d97706' }, { w: 13, h: 38, color: '#047857' }]);
    ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(132, 426); ctx.lineTo(164, 248); ctx.moveTo(162, 426); ctx.lineTo(192, 248); ctx.stroke();
    ctx.strokeStyle = '#a47148'; ctx.lineWidth = 4.5; ctx.stroke();
    [0.18, 0.36, 0.54, 0.72, 0.88].forEach((t, idx) => {
      if (diff('rolling-ladder') && idx === 2) return;
      const lx = 132 + 32 * t, rx = 162 + 30 * t, ry = 426 - 178 * t;
      ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(lx, ry); ctx.lineTo(rx, ry); ctx.stroke();
      ctx.strokeStyle = '#c4956a'; ctx.lineWidth = 2.6; ctx.stroke();
    });
    ctx.restore();
    drawWoodShelf(ctx, 358, 272, 124, 10, '#805230', '#523219');
    drawWoodShelf(ctx, 358, 388, 124, 10, '#805230', '#523219');
    ctx.save(); drawSoftShadow(ctx, 418, 272, 38, 4, 0.2);
    ctx.fillStyle = 'rgba(186,230,253,0.35)'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    roundRectPath(ctx, 378, 226, 76, 42, 16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c4955e'; ctx.fillRect(452, 240, 12, 14); ctx.strokeRect(452, 240, 12, 14);
    ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.moveTo(392, 256); ctx.lineTo(442, 256); ctx.lineTo(434, 264); ctx.lineTo(398, 264); ctx.closePath(); ctx.fill();
    for (const mx of (diff('bottle-ship') ? [406, 426] : [400, 417, 434])) {
      ctx.fillStyle = '#fffbeb'; ctx.beginPath(); ctx.moveTo(mx, 256); ctx.lineTo(mx, 232); ctx.lineTo(mx + 10, 248); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    ctx.save(); ctx.translate(424, 356);
    ctx.fillStyle = '#5c381f'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 28, 18, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillRect(-3, 18, 6, 10);
    ctx.rotate(diff('brass-globe') ? -0.32 : 0.32);
    ctx.fillStyle = '#3b8291'; ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d4b483'; ctx.beginPath(); ctx.ellipse(-6, -4, 7, 10, 0.3, 0, Math.PI * 2); ctx.ellipse(8, 4, 6, 8, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#eab308'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(0, 0, 25, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.restore();
    drawGradientRect(ctx, 210, 426, 180, 46, '#6e4527', '#452915', 1.8);
    drawGlassBottle(ctx, 252, 426, 20, 34, 'rgba(200,240,255,0.45)', '#b91c1c', true);
    ctx.save(); ctx.fillStyle = '#d4a64a'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.fillRect(306, 422, 28, 4); ctx.strokeRect(306, 422, 28, 4);
    ctx.beginPath(); ctx.arc(320, 422, 12, Math.PI, 0); ctx.fill(); ctx.stroke();
    if (!diff('counter-bell')) { ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(320, 407, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    drawRug(ctx, 256, 504, 118, 28, '#8c2d2d', '#e9c46a', diff('rug-medallion') ? '#0d9488' : '#eab308');
    drawOpenJournal(ctx, 252, 448, 42, 20, '#5c381f');
    drawDustMotes(ctx, 170, 90, 180, 180, 14, '#fef3c7', this.seed + 9);
    applyPaperFinish(ctx, w, h, this.seed, 0.18);
  },
};
