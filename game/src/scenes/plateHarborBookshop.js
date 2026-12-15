// Plate IV: Coral Harbor Bookshop Quay (Set II · Journeyman · Curated 12 / Pool 15 · 125s)
import {
  A, drawArchedWindow, drawAwning, drawBirds, drawBoat, drawBookshelf, drawClock, drawCreature,
  drawLantern, drawPottedPlant, drawSignboard, drawSkyPanorama, drawTable,
  drawVase, drawVignettePaper, drawWaterCanal,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('lighthouse-beam', 504, 112, 28, 'Harbor Lighthouse Beacon', 'lighting', 'The harbor lighthouse beacon shifts from amber gold to emerald green.'),
  A('harbor-gulls', 374, 82, 28, 'Coastal Seagulls', 'count', 'Three seagulls wheel above the harbor instead of two.'),
  A('bookshop-clock', 114, 102, 28, 'Bookshop Gable Clock', 'signage', 'The bookshop facade clock reads 1:30 instead of 10:05.'),
  A('shop-sign', 204, 196, 28, 'Bookseller Signboard', 'signage', 'The hanging shop plaque reads TALES instead of FOLIO.'),
  A('upper-window', 248, 114, 28, 'Attic Reading Lamp', 'lighting', 'The warm amber light in the attic window is turned off.'),
  A('awning-medallion', 112, 244, 28, 'Bookshop Awning Emblem', 'architecture', 'A gold anchor crest appears on the striped bookshop awning.'),
  A('quay-lantern', 372, 274, 28, 'Harbor Post Lantern', 'lighting', 'The iron quay lamp beside the harbor wall is extinguished.'),
  A('book-vase', 174, 344, 28, 'Outdoor Bookcart Pitcher', 'chromatic', 'The ceramic pitcher on the bookcart changes from terracotta to teal.'),
  A('pier-cat', 298, 368, 28, 'Harbor Pier Cat', 'reflection', 'The ginger cat sitting on the stone pier faces the opposite way.'),
  A('skiff-flag', 472, 468, 30, 'Harbor Sloop Pennant', 'chromatic', 'The moored harbor sailboat swaps its gold sail for crimson.'),
  A('rowboat-dir', 192, 504, 30, 'Wooden Harbor Dory', 'reflection', 'The moored dory boat faces left instead of right.'),
  A('pier-plant', 74, 382, 28, 'Bookshop Hydrangea Pot', 'chromatic', 'The blooming hydrangea pot shifts from sky blue to coral pink.'),
  // Pool slots 13-15
  A('shelf-globe', 272, 318, 26, 'Window Display Globe', 'chromatic', 'The brass display globe in the bookshop window changes from turquoise to gold.'),
  A('mooring-bird', 454, 366, 26, 'Bollard Harbor Gull', 'reflection', 'The gull perched on the harbor bollard faces left instead of right.'),
  A('buoy-bell', 334, 492, 28, 'Floating Harbor Buoy', 'chromatic', 'The harbor channel buoy changes from crimson red to bright amber.'),
];

export const plateHarborBookshop = {
  id: 'harborbookshop',
  index: 4,
  set: 'Set II',
  title: 'Coral Harbor Bookshop Quay',
  subtitle: 'Seaside Bookseller Alley · Golden Hour',
  difficulty: 'Journeyman',
  curatedCount: 12,
  timeLimitSec: 125,
  seed: 404,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    drawSkyPanorama(ctx, 0, 0, w, 390, {
      top: '#4e6fa8', mid: '#e28b79', bot: '#f7cfa0',
      sun: { x: 420, y: 170, r: 120 }, clouds: 'rgba(255,240,224,0.68)',
      mountains: 'rgba(84,104,138,0.45)', seed: 404,
    });

    const gulls = [[356, 76], [392, 86]];
    if (diff('harbor-gulls')) gulls.push([374, 96]);
    drawBirds(ctx, gulls, '#1e293b');

    // Distant Stone Lighthouse (right headland) + Anomaly 1 (Beacon)
    ctx.save(); ctx.fillStyle = '#f5efe6'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(486, 290); ctx.lineTo(494, 128); ctx.lineTo(514, 128); ctx.lineTo(522, 290); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#be123c'; ctx.fillRect(491, 178, 26, 24); ctx.fillRect(489, 232, 30, 24);
    ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.moveTo(490, 108); ctx.lineTo(504, 92); ctx.lineTo(518, 108); ctx.closePath(); ctx.fill(); ctx.stroke();
    const bCol = diff('lighthouse-beam') ? '#10b981' : '#fbbf24';
    const bg = ctx.createRadialGradient(504, 114, 3, 504, 114, 32); bg.addColorStop(0, bCol); bg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(504, 114, 32, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = bCol; ctx.fillRect(495, 108, 18, 16); ctx.strokeRect(495, 108, 18, 16);
    ctx.restore();

    // Bookshop Building Facade (left half, full-height)
    ctx.save(); ctx.fillStyle = '#f3e5c8'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.8;
    ctx.fillRect(0, 62, 324, 328); ctx.strokeRect(0, 62, 324, 328);
    ctx.fillStyle = '#a83c2b'; ctx.fillRect(0, 44, 330, 22); ctx.strokeRect(0, 44, 330, 22);
    ctx.restore();

    // Anomaly 3: Bookshop Gable Clock
    drawClock(ctx, 114, 102, 22, diff('bookshop-clock') ? 45 : 300, diff('bookshop-clock') ? 180 : 30);

    // Anomaly 5: Attic Window (lit vs dark)
    drawArchedWindow(ctx, 218, 84, 60, 62, {
      frame: '#3b2416', sill: '#8c5a32', cols: 2, rows: 2,
      sky: diff('upper-window') ? { top: '#334155', bot: '#1e293b', seed: 41 } : { top: '#fde047', bot: '#d97706', seed: 41 },
    });

    // Bookshop Display Windows (packed shelves) + Anomaly 13 (Globe)
    drawBookshelf(ctx, 24, 248, 178, 134, { wood: '#5c341d', rows: 3, seed: 405 });
    drawBookshelf(ctx, 218, 254, 92, 128, { wood: '#5c341d', rows: 3, seed: 406 });
    ctx.save(); ctx.fillStyle = diff('shelf-globe') ? '#eab308' : '#0ea5e9'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(272, 318, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();

    // Striped Red Bookshop Awning + Anomaly 6 (Awning Emblem)
    drawAwning(ctx, 14, 216, 298, 28, '#b91c1c', '#faf3e0', 9);
    if (diff('awning-medallion')) {
      ctx.save(); ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(112, 244, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    }

    // Anomaly 4: Shop Signboard
    drawSignboard(ctx, 162, 184, 84, 24, diff('shop-sign') ? 'TALES' : 'FOLIO', '#1e3a5f', '#fde68a');

    // Stone Harbor Quay
    ctx.fillStyle = '#c9b698'; ctx.fillRect(0, 366, w, 62);
    ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.8; ctx.strokeRect(0, 366, w, 62);

    // Anomaly 7: Quay Post Lantern
    drawLantern(ctx, 372, 274, 1.0, { post: true, lit: !diff('quay-lantern'), body: '#fde047' });

    // Bookcart Table + Anomaly 8 (Pitcher) + Anomaly 12 (Hydrangea)
    drawTable(ctx, 126, 356, 108, 46, { top: '#7c4d2d', cloth: '#fef3c7' });
    drawVase(ctx, 174, 344, 0.9, diff('book-vase') ? '#0d9488' : '#c96238', '#fde68a');
    drawPottedPlant(ctx, 74, 384, 0.95, { pot: '#b45309', leafCol: '#2d6a4f', bloom: diff('pier-plant') ? '#fb7185' : '#38bdf8' });

    // Anomaly 9: Harbor Pier Cat + Anomaly 14: Bollard Gull
    drawCreature(ctx, 298, 368, 'cat', '#df823b', diff('pier-cat'), 1.1);
    ctx.fillStyle = '#334155'; ctx.fillRect(446, 372, 16, 24); ctx.strokeRect(446, 372, 16, 24);
    drawCreature(ctx, 454, 366, 'bird', '#f8fafc', diff('mooring-bird'), 1.05);

    // Shimmering Harbor Water (y=428..580)
    drawWaterCanal(ctx, 0, 428, w, 152, {
      deep: '#155e75', shallow: '#0e7490', shimmer: 'rgba(254,240,138,0.35)',
      reflections: [[372, 'rgba(253,224,71,0.28)'], [504, 'rgba(251,191,36,0.28)']],
    });

    // Anomaly 10: Moored Sloop + Anomaly 11: Wooden Dory + Anomaly 15: Buoy
    drawBoat(ctx, 472, 488, 1.12, { hull: '#5c341d', sail: diff('skiff-flag') ? '#dc2626' : '#facc15', flag: '#fef3c7' });
    drawBoat(ctx, 192, 504, 1.0, { hull: '#7c4d2d', flip: diff('rowboat-dir') });
    ctx.save(); ctx.translate(334, 492);
    ctx.fillStyle = diff('buoy-bell') ? '#f59e0b' : '#dc2626'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-12, 8); ctx.lineTo(0, -14); ctx.lineTo(12, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    drawVignettePaper(ctx, w, h, this.seed, 0.14);
  },
};
