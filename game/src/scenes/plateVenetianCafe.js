// Plate III: Venetian Canal Twilight Cafe (Set II · Journeyman · Curated 12 / Pool 15 · 125s)
import {
  A, drawArchedWindow, drawAwning, drawBirds, drawBoat, drawClock, drawCreature, drawLantern,
  drawPastryStand, drawPottedPlant, drawSignboard, drawSkyPanorama, drawTable,
  drawVase, drawVignettePaper, drawWaterCanal,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('sunset-birds', 468, 74, 28, 'Lagoon Swallows', 'count', 'Three swallows cross the twilight lagoon sky instead of two.'),
  A('palazzo-clock', 294, 112, 28, 'Campanile Dial', 'signage', 'The palazzo facade clock reads 5:00 instead of 8:15.'),
  A('balcony-flower', 112, 176, 28, 'Balcony Geraniums', 'chromatic', 'The upper palazzo window planter blooms sapphire blue instead of crimson.'),
  A('east-shutter-glow', 492, 176, 28, 'Upper Salon Window', 'lighting', 'The glowing amber upper salon window has gone dark.'),
  A('cafe-sign', 184, 244, 28, 'Canal Cafe Plaque', 'signage', 'The gilded cafe signboard reads LUNA instead of VENEZIA.'),
  A('hanging-lantern-l', 76, 286, 28, 'Quay Brass Lantern', 'lighting', 'The west canal-side street lantern is snuffed out.'),
  A('pastry-tarts', 214, 342, 28, 'Bistro Tiramisu Stand', 'count', 'Three pastries sit on the outdoor bistro stand instead of two.'),
  A('bistro-vase', 374, 346, 26, 'Table Venetian Vase', 'chromatic', 'The table Murano glass vase switches from emerald to ruby.'),
  A('gondola-sail', 186, 492, 30, 'Moored Lagoon Skiff', 'chromatic', 'The moored Venetian skiff swaps its ivory sail for crimson.'),
  A('canal-cat', 516, 356, 28, 'Quayside Tabby Cat', 'reflection', 'The quayside cat watching the canal faces the opposite direction.'),
  A('bridge-lantern', 446, 472, 28, 'Floating Paper Lantern', 'lighting', 'The floating canal lantern glows violet instead of warm gold.'),
  A('boat-direction', 344, 506, 30, 'Evening Gondola', 'reflection', 'The drifting evening gondola points left instead of right.'),
  // Pool slots 13-15
  A('awning-crest', 382, 256, 28, 'Trattoria Medallion', 'architecture', 'A golden star emblem appears on the east trattoria valance.'),
  A('quay-plant', 74, 382, 28, 'Terracotta Olive Pot', 'chromatic', 'The corner olive tree planter shifts from terracotta to cobalt.'),
  A('moon-glint', 96, 76, 28, 'Twilight Crescent', 'reflection', 'The evening crescent moon turns into a full harvest moon.'),
];

export const plateVenetianCafe = {
  id: 'venetiancafe',
  index: 3,
  set: 'Set II',
  title: 'Venetian Canal Twilight Café',
  subtitle: 'Grand Lagoon Promenade · Sunset',
  difficulty: 'Journeyman',
  curatedCount: 12,
  timeLimitSec: 125,
  seed: 303,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    // Twilight Sunset Sky
    drawSkyPanorama(ctx, 0, 0, w, 240, {
      top: '#2e1f4d', mid: '#b8505e', bot: '#f2a663',
      moon: { x: 96, y: 76, r: 15, crescent: !diff('moon-glint') },
      clouds: 'rgba(255,214,170,0.45)', seed: 303,
    });

    const birds = [[454, 70], [482, 78]];
    if (diff('sunset-birds')) birds.push([468, 60]);
    drawBirds(ctx, birds, '#241710');

    // Warm Ochre & Terracotta Venetian Palazzo Facades (edge-to-edge)
    ctx.save(); ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.6;
    ctx.fillStyle = '#d98a5b'; ctx.fillRect(0, 108, 224, 248); ctx.strokeRect(0, 108, 224, 248);
    ctx.fillStyle = '#e6b87a'; ctx.fillRect(224, 82, 168, 274); ctx.strokeRect(224, 82, 168, 274);
    ctx.fillStyle = '#c86452'; ctx.fillRect(392, 114, 208, 242); ctx.strokeRect(392, 114, 208, 242);
    // Roof terracotta tiles
    ctx.fillStyle = '#8b3a2b';
    ctx.fillRect(0, 96, 224, 14); ctx.fillRect(224, 70, 168, 14); ctx.fillRect(392, 102, 208, 14);
    ctx.restore();

    // Upper Palazzo Windows
    drawArchedWindow(ctx, 84, 132, 56, 70, { frame: '#3b2416', sill: '#b89468', cols: 2, rows: 2, sky: { top: '#fbbf24', bot: '#92400e', seed: 31 } });
    // Anomaly 3: Balcony Geraniums
    drawPottedPlant(ctx, 112, 186, 0.72, { pot: '#5c341d', leafCol: '#2d6a4f', bloom: diff('balcony-flower') ? '#2563eb' : '#ef4444' });

    // Anomaly 2: Campanile Wall Clock
    drawClock(ctx, 294, 112, 22, diff('palazzo-clock') ? 150 : 245, diff('palazzo-clock') ? 0 : 90);

    // Anomaly 4: Upper Salon Window (lit vs dark)
    drawArchedWindow(ctx, 464, 138, 56, 70, {
      frame: '#3b2416', sill: '#b89468', cols: 2, rows: 2,
      sky: diff('east-shutter-glow') ? { top: '#1e293b', bot: '#0f172a', seed: 32 } : { top: '#fde047', bot: '#d97706', seed: 32 },
    });

    // Striped Cafe Awnings
    drawAwning(ctx, 16, 228, 224, 28, '#be123c', '#faf3e0', 8);
    drawAwning(ctx, 312, 232, 240, 26, '#0f766e', '#faf3e0', 8);
    // Anomaly 13: Awning Medallion
    if (diff('awning-crest')) {
      ctx.save(); ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(382, 256, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // Anomaly 5: Cafe Signboard
    drawSignboard(ctx, 142, 232, 84, 24, diff('cafe-sign') ? 'LUNA' : 'VENEZIA', '#2b1812', '#fde68a');

    // Stone Quay Promenade
    ctx.fillStyle = '#cbb28c'; ctx.fillRect(0, 344, w, 72);
    ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.8; ctx.strokeRect(0, 344, w, 72);

    // Anomaly 6: Quay Lantern
    drawLantern(ctx, 76, 286, 1.0, { post: true, lit: !diff('hanging-lantern-l'), body: '#fde047' });

    // Outdoor Bistro Tables + Anomaly 7 (Pastries) + Anomaly 8 (Vase)
    drawTable(ctx, 152, 354, 126, 46, { top: '#6c4226', cloth: '#fef3c7' });
    drawPastryStand(ctx, 214, 346, diff('pastry-tarts') ? 3 : 2, '#be123c');
    drawTable(ctx, 326, 356, 106, 44, { top: '#6c4226', cloth: '#fde68a' });
    drawVase(ctx, 374, 348, 0.88, diff('bistro-vase') ? '#e11d48' : '#10b981', '#fde68a', [[-5, -24, '#fef08a'], [5, -24, '#f472b6']]);

    // Anomaly 14: Olive Tree Pot + Anomaly 10: Quayside Cat
    drawPottedPlant(ctx, 74, 384, 0.95, { pot: diff('quay-plant') ? '#2563eb' : '#c96238', leafCol: '#4d7c0f' });
    drawCreature(ctx, 516, 356, 'cat', '#d97706', diff('canal-cat'), 1.1);

    // Shimmering Venetian Lagoon Canal (y=416..580)
    drawWaterCanal(ctx, 0, 416, w, 164, {
      deep: '#134e5e', shallow: '#237a8c', shimmer: 'rgba(254,215,170,0.38)',
      reflections: [[76, 'rgba(253,224,71,0.28)'], [294, 'rgba(251,146,60,0.25)'], [446, 'rgba(253,224,71,0.3)']],
    });

    // Anomaly 9: Moored Lagoon Skiff (ivory vs crimson sail)
    drawBoat(ctx, 186, 510, 1.1, { hull: '#5c341d', sail: diff('gondola-sail') ? '#dc2626' : '#fef3c7', flag: '#eab308' });

    // Anomaly 12: Evening Gondola (facing flip)
    drawBoat(ctx, 344, 506, 1.0, { hull: '#1f2937', flip: diff('boat-direction') });

    // Anomaly 11: Floating Canal Lantern (gold vs violet)
    drawLantern(ctx, 446, 472, 1.0, {
      round: true, lit: true,
      body: diff('bridge-lantern') ? '#a855f7' : '#fde047',
      glow: diff('bridge-lantern') ? 'rgba(168,85,247,0.75)' : 'rgba(253,224,71,0.75)',
    });

    drawVignettePaper(ctx, w, h, this.seed, 0.16);
  },
};
