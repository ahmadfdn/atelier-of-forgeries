// Plate VIII: Parisian Sunlit Patisserie Atelier (Set IV · Master · Curated 15 / Pool 15 · 140s)
import {
  A, drawArchedWindow, drawAwning, drawBirds, drawBookshelf, drawChandelier, drawClock, drawCreature,
  drawFramedArt, drawLantern, drawPastryStand, drawPottedPlant, drawRoomShell, drawSignboard,
  drawTable, drawVase, drawVignettePaper,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('bakery-clock', 102, 92, 28, 'Patisserie Brass Clock', 'signage', 'The Parisian bakery clock reads 6:00 instead of 9:15.'),
  A('patisserie-chandelier', 300, 78, 32, 'Salon Brass Chandelier', 'lighting', 'Only three candles glow on the bakery chandelier instead of four.'),
  A('window-birds', 486, 102, 28, 'Montmartre Pigeons', 'count', 'Three pigeons glide past the sunlit Parisian window instead of two.'),
  A('art-frame', 102, 196, 28, 'Framed Cafe Still-Life', 'chromatic', 'The framed rose botanical print blooms sky blue instead of crimson.'),
  A('menu-sign', 300, 196, 28, 'Patisserie Menu Plaque', 'signage', 'The chalkboard menu crest reads TARTE instead of SUCRE.'),
  A('wall-sconce', 204, 124, 28, 'Brass Bakery Sconce', 'lighting', 'The wall sconce beside the clock is snuffed out.'),
  A('awning-star', 300, 268, 28, 'Pastry Counter Crest', 'architecture', 'A golden medallion appears on the striped interior awning.'),
  A('macaron-stand', 132, 356, 28, 'Berry Tartlet Tier', 'count', 'Three berry tartlets sit on the marble pastry stand instead of two.'),
  A('center-tarts', 300, 356, 28, 'Center Eclair Stand', 'chromatic', 'The glazed topping on the center pastry stand shifts from berry red to pistachio green.'),
  A('counter-vase', 472, 348, 28, 'Porcelain Tea Pitcher', 'chromatic', 'The porcelain cafe pitcher changes from cobalt blue to terracotta orange.'),
  A('sill-bird', 486, 242, 26, 'Bakery Sill Sparrow', 'reflection', 'The sunlit sparrow perched on the window sill faces left instead of right.'),
  A('bistro-cat', 184, 496, 28, 'Cream Patisserie Cat', 'reflection', 'The lounging cream cat on the checkered floor faces the opposite way.'),
  A('floor-plant-l', 74, 498, 28, 'West Lavender Planter', 'chromatic', 'The west potted shrub blooms golden amber instead of violet.'),
  A('floor-plant-r', 522, 498, 28, 'East Rose Planter', 'chromatic', 'The east terracotta pot changes from terracotta to emerald green.'),
  A('rug-emblem', 344, 504, 28, 'Bistro Tile Medallion', 'architecture', 'The inlaid marble medallion on the cafe floor shifts from gold to ruby.'),
];

export const platePatisserie = {
  id: 'patisserie',
  index: 8,
  set: 'Set IV',
  title: 'Parisian Sunlit Patisserie Atelier',
  subtitle: 'Montmartre Bakery Salon · Morning',
  difficulty: 'Master',
  curatedCount: 15,
  timeLimitSec: 140,
  seed: 808,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    drawRoomShell(ctx, w, h, {
      ceilH: 42, floorY: 392, wallTop: '#f8ecd4', wallBot: '#ebd6b0', wallPattern: 'stripe',
      stripeCol: 'rgba(217,119,6,0.08)', wainscot: '#2d6a6a', wainscotH: 82, trim: '#d4a64a',
      ceilCol: '#4a2e1b', floorTop: '#e8dcc4', floorBot: '#c7b290', floorStyle: 'checker',
      checkerCol: 'rgba(56,36,24,0.16)',
      rug: { x: 244, y: 462, w: 202, h: 88, col: '#9f1239', border: '#fde68a' },
    });

    // Sunlit Parisian Street Window (right) + Anomaly 3 (Pigeons) + Anomaly 11 (Sparrow)
    drawArchedWindow(ctx, 412, 54, 154, 206, {
      frame: '#5c3820', sill: '#c89b3c', cols: 2, rows: 3, curtain: '#be123c',
      sky: { top: '#93c5fd', mid: '#fde68a', bot: '#fed7aa', sun: { x: 112, y: 40, r: 80 }, clouds: 'rgba(255,253,245,0.75)', skyline: 'rgba(120,86,68,0.45)', seed: 808 },
      beam: 'rgba(255,248,200,0.24)',
    });
    const pigeons = [[472, 98], [500, 106]];
    if (diff('window-birds')) pigeons.push([486, 86]);
    drawBirds(ctx, pigeons, '#334155');
    drawCreature(ctx, 486, 242, 'bird', '#92400e', diff('sill-bird'), 1.05);

    // Pastry Shelves Behind Counter
    drawBookshelf(ctx, 214, 248, 172, 138, { wood: '#6c4226', back: '#3b2416', rows: 3, palette: ['#f59e0b', '#fb7185', '#fef3c7', '#d97706', '#f472b6'], seed: 809 });
    drawAwning(ctx, 210, 238, 180, 26, '#be123c', '#faf3e0', 7);
    if (diff('awning-star')) {
      ctx.save(); ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(300, 268, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    }

    // Anomaly 1: Bakery Clock + Anomaly 2: Chandelier + Anomaly 6: Wall Sconce
    drawClock(ctx, 102, 92, 24, diff('bakery-clock') ? 180 : 275, diff('bakery-clock') ? 0 : 90);
    drawChandelier(ctx, 300, 78, 56, 4, diff('patisserie-chandelier') ? 3 : 4);
    drawLantern(ctx, 204, 124, 0.9, { round: true, lit: !diff('wall-sconce'), body: '#fde047' });

    // Anomaly 4: Still-Life Frame + Anomaly 5: Menu Plaque
    drawFramedArt(ctx, 72, 166, 60, 60, 'botanical', { accent: diff('art-frame') ? '#0ea5e9' : '#e11d48' });
    drawSignboard(ctx, 258, 184, 84, 24, diff('menu-sign') ? 'TARTE' : 'SUCRE', '#241710', '#fde68a');

    // Marble Pastry Display Counter spanning front-mid + Anomalies 8, 9, 10
    drawTable(ctx, 48, 368, 504, 68, { top: '#f5efe6', leg: '#2d6a6a', cloth: '#fce7f3' });
    drawPastryStand(ctx, 132, 358, diff('macaron-stand') ? 3 : 2, '#be123c');
    drawPastryStand(ctx, 300, 358, 3, diff('center-tarts') ? '#22c55e' : '#e11d48');
    drawVase(ctx, 472, 348, 0.95, diff('counter-vase') ? '#d2693c' : '#2563eb', '#fde68a', [[-6, -24, '#f43f5e'], [6, -24, '#facc15']]);

    // Foreground Floor: Anomaly 12 (Cat) + Anomaly 13 & 14 (Planters) + Anomaly 15 (Medallion)
    drawCreature(ctx, 184, 496, 'cat', '#f3d5a5', diff('bistro-cat'), 1.18);
    drawPottedPlant(ctx, 74, 504, 1.0, { pot: '#c96238', leafCol: '#2d6a4f', bloom: diff('floor-plant-l') ? '#f59e0b' : '#a855f7' });
    drawPottedPlant(ctx, 522, 504, 1.0, { pot: diff('floor-plant-r') ? '#10b981' : '#c96238', leafCol: '#2d6a4f', bloom: '#f43f5e' });
    ctx.save(); ctx.translate(344, 504);
    ctx.fillStyle = diff('rug-emblem') ? '#e11d48' : '#eab308'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(18, 0); ctx.lineTo(0, 14); ctx.lineTo(-18, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    drawVignettePaper(ctx, w, h, this.seed, 0.13);
  },
};
