// Plate I: Grand Victorian Botanical Hall (Set I · Apprentice · Curated 10 / Pool 15 · 115s)
import {
  A, drawArchedWindow, drawAwning, drawBirds, drawBookshelf, drawChandelier, drawClock, drawCreature,
  drawFountain, drawFramedArt, drawLantern, drawPottedPlant, drawRoomShell, drawSignboard,
  drawTable, drawVase, drawVignettePaper,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('dome-swallows', 300, 76, 28, 'Conservatory Swallows', 'count', 'Three swallows glide past the sunlit conservatory arch instead of two.'),
  A('gable-clock', 486, 82, 28, 'Botanical Wall Clock', 'signage', 'The conservatory brass clock reads 4:15 instead of 10:10.'),
  A('hanging-lantern', 96, 88, 28, 'West Iron Lantern', 'lighting', 'The hanging iron lantern on the left arch is extinguished.'),
  A('glass-butterfly', 205, 174, 26, 'Morpho Glass Butterfly', 'chromatic', 'The perched butterfly shifts from azure blue to crimson scarlet.'),
  A('botanical-frame', 486, 196, 28, 'Framed Orchid Print', 'chromatic', 'The framed botanical blossom changes from ruby rose to golden amber.'),
  A('awning-badge', 518, 294, 28, 'Potting Alcove Sign', 'signage', 'The brass herbarium plaque shifts from FLORA to VERDE.'),
  A('koi-fountain', 300, 422, 32, 'Marble Basin Koi', 'count', 'Three golden koi swim in the marble fountain instead of two.'),
  A('potting-vase', 118, 390, 28, 'Glazed Ceramic Urn', 'chromatic', 'The terracotta urn on the potting bench shifts to cobalt blue.'),
  A('ginger-cat', 472, 492, 28, 'Sleeping Ginger Cat', 'reflection', 'The napping ginger cat on the flagstones faces the opposite direction.'),
  A('citrus-plant', 86, 506, 28, 'Blooming Citrus Pot', 'chromatic', 'The foreground potted tree bears scarlet blossoms instead of golden fruit.'),
  // Pool slots 11-15 (Daily Seed & full 120-clue audit)
  A('chandelier-lit', 196, 82, 28, 'Brass Ceiling Sconce', 'lighting', 'Only two candles burn on the brass sconce instead of three.'),
  A('sill-bird', 396, 244, 26, 'Window Sill Finch', 'reflection', 'The perched finch on the conservatory sill faces left instead of right.'),
  A('bench-teapot', 192, 410, 26, 'Copper Watering Pitcher', 'architecture', 'A miniature brass lantern stands beside the urn on the bench.'),
  A('fern-bloom', 528, 412, 28, 'East Palm Planter', 'chromatic', 'The east conservatory planter pot switches from terracotta to jade green.'),
  A('step-lily', 300, 518, 28, 'Mosaic Floor Tile', 'architecture', 'The central emerald floor medallion changes from gold star to ruby diamond.'),
];

export const plateConservatory = {
  id: 'conservatory',
  index: 1,
  set: 'Set I',
  title: 'Grand Victorian Botanical Hall',
  subtitle: 'Sunlit Glasshouse Atrium · Morning',
  difficulty: 'Apprentice',
  curatedCount: 10,
  timeLimitSec: 115,
  seed: 101,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    drawRoomShell(ctx, w, h, {
      ceilH: 42, floorY: 392, wallTop: '#d4e8dc', wallBot: '#b6d5c4', wallPattern: 'stripe',
      stripeCol: 'rgba(255,252,240,0.22)', wainscot: '#426b5c', wainscotH: 76, trim: '#c89b3c',
      ceilCol: '#24473c', floorTop: '#e3d0ab', floorBot: '#c6ad82', floorStyle: 'checker',
      checkerCol: 'rgba(255,250,235,0.28)',
      rug: { x: 165, y: 472, w: 270, h: 86, col: '#28594b', border: '#e5b853' },
    });

    // Grand central arched conservatory glass bay with volumetric sunbeam
    drawArchedWindow(ctx, 175, 50, 250, 260, {
      frame: '#2a5447', sill: '#b89468', cols: 4, rows: 4,
      sky: { top: '#bde5e8', mid: '#f8efd4', bot: '#d7e8c6', sun: { x: 52, y: 48, r: 95 }, clouds: 'rgba(255,253,245,0.75)', mountains: 'rgba(92,148,118,0.45)', seed: 101 },
      beam: 'rgba(255,248,200,0.24)',
    });
    // Side arched greenhouse windows
    drawArchedWindow(ctx, 26, 68, 122, 200, {
      frame: '#2a5447', sill: '#b89468', cols: 2, rows: 3,
      sky: { top: '#c4e8ea', mid: '#f5ebd0', bot: '#dce9cc', clouds: 'rgba(255,253,245,0.65)', seed: 103 },
    });

    // Right herbarium shelving + awning alcove
    drawBookshelf(ctx, 444, 240, 134, 152, { wood: '#5e3c24', back: '#2d1c10', rows: 3, seed: 105 });
    drawAwning(ctx, 442, 232, 138, 22, '#c96238', '#faf3e0', 6);

    const birds = [[284, 72], [314, 70]];
    if (diff('dome-swallows')) birds.push([300, 86]);
    drawBirds(ctx, birds, '#24473c');

    // Anomaly 2: Wall Clock (10:10 vs 4:15)
    drawClock(ctx, 486, 82, 24, diff('gable-clock') ? 125 : 300, diff('gable-clock') ? 90 : 60, { rim: '#c89b3c' });

    // Anomaly 3: West Hanging Lantern (lit vs snuffed)
    drawLantern(ctx, 96, 88, 1.0, { chain: true, lit: !diff('hanging-lantern'), body: '#fde047', cap: '#24473c' });

    // Anomaly 11: Brass Chandelier Sconce (3 vs 2 lit)
    drawChandelier(ctx, 196, 82, 42, 3, diff('chandelier-lit') ? 2 : 3);

    // Anomaly 4: Morpho Butterfly
    drawCreature(ctx, 205, 174, 'butterfly', diff('glass-butterfly') ? '#e11d48' : '#0ea5e9', false, 1.25);

    // Anomaly 5: Framed Botanical Orchid Print
    drawFramedArt(ctx, 456, 166, 60, 58, 'botanical', { accent: diff('botanical-frame') ? '#f59e0b' : '#e11d48' });

    // Anomaly 12: Window Sill Finch
    drawCreature(ctx, 396, 244, 'bird', '#d97706', diff('sill-bird'), 1.05);

    // Anomaly 6: Herbarium Plaque Sign
    drawSignboard(ctx, 482, 282, 72, 24, diff('awning-badge') ? 'VERDE' : 'FLORA', '#24473c', '#fde68a');

    // Left Potting Workbench + Anomaly 8 (Ceramic Urn) + Anomaly 13 (Mini Lantern)
    drawTable(ctx, 54, 412, 168, 70, { top: '#8c5a32', leg: '#523219', cloth: '#f5ebd2' });
    drawVase(ctx, 118, 392, 1.1, diff('potting-vase') ? '#2563eb' : '#d2693c', '#fde68a', [[-7, -26, '#f43f5e'], [6, -28, '#facc15'], [0, -32, '#fb7185']]);
    drawPottedPlant(ctx, 64, 392, 0.72, { pot: '#b45309', leafCol: '#2d6a4f' });
    if (diff('bench-teapot')) {
      drawLantern(ctx, 192, 404, 0.72, { lit: true, body: '#facc15', cap: '#3b2416' });
    } else {
      drawVase(ctx, 192, 402, 0.72, '#0d9488', '#fde68a');
    }

    // Central Tiered Marble Koi Fountain (Anomaly 7: 2 vs 3 koi)
    drawFountain(ctx, 300, 422, 146, 98, diff('koi-fountain') ? 3 : 2);

    // Anomaly 15: Central Rug Medallion
    ctx.save(); ctx.translate(300, 518);
    ctx.fillStyle = diff('step-lily') ? '#e11d48' : '#eab308'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(18, 0); ctx.lineTo(0, 14); ctx.lineTo(-18, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Lush Floor Planters + Anomaly 10 (Citrus) + Anomaly 14 (East Pot)
    drawPottedPlant(ctx, 86, 512, 1.12, { pot: '#c96238', leafCol: '#2d6a4f', bloom: diff('citrus-plant') ? '#ef4444' : '#fbbf24' });
    drawPottedPlant(ctx, 528, 412, 1.0, { pot: diff('fern-bloom') ? '#0d9488' : '#c96238', leafCol: '#1b4332' });
    drawPottedPlant(ctx, 558, 512, 0.92, { pot: '#b45309', leafCol: '#40916c', bloom: '#f472b6' });

    // Anomaly 9: Sleeping Ginger Cat (flip)
    drawCreature(ctx, 472, 492, 'cat', '#df823b', diff('ginger-cat'), 1.18);

    drawVignettePaper(ctx, w, h, this.seed, 0.14);
  },
};
