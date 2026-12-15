// Plate VI: Sunken Jade Lantern Teahouse (Set III · Inspector · Curated 14 / Pool 15 · 130s)
import {
  A, drawArchedWindow, drawCreature, drawFountain, drawFramedArt, drawLantern,
  drawPastryStand, drawPottedPlant, drawRoomShell, drawSignboard, drawTable,
  drawVase, drawVignettePaper, drawWaterCanal,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('lantern-w', 96, 84, 28, 'West Crimson Lantern', 'lighting', 'The west hanging paper lantern is snuffed out.'),
  A('lantern-e', 504, 84, 28, 'East Paper Lantern', 'chromatic', 'The east hanging lantern shifts from warm crimson to jade teal.'),
  A('pond-moon', 300, 92, 28, 'Garden Crescent Moon', 'reflection', 'The garden moon visible above the bamboo grove turns full.'),
  A('scroll-art', 98, 204, 28, 'Calligraphy Mountain Scroll', 'chromatic', 'The hanging scroll sun disc shifts from vermilion red to gold.'),
  A('shoji-bird', 486, 204, 28, 'Bamboo Sill Warbler', 'reflection', 'The green garden warbler on the veranda rail faces the opposite way.'),
  A('tea-sign', 300, 274, 28, 'Teahouse Cedar Plaque', 'signage', 'The cedar teahouse plaque reads MIST instead of JADE.'),
  A('tea-sweets', 222, 344, 28, 'Wagashi Sweets Tray', 'count', 'Three wagashi rice sweets rest on the low tea table instead of two.'),
  A('matcha-vase', 374, 342, 28, 'Ikebana Porcelain Vase', 'chromatic', 'The celadon porcelain ikebana vase changes to cobalt blue.'),
  A('bonsai-bloom', 102, 356, 28, 'Sakura Bonsai Pot', 'chromatic', 'The miniature veranda bonsai blooms golden yellow instead of cherry pink.'),
  A('tea-cat', 496, 364, 28, 'Calico Teahouse Cat', 'reflection', 'The sitting calico cat on the cedar deck faces left instead of right.'),
  A('koi-basin', 300, 492, 32, 'Garden Koi Lotus Pond', 'count', 'Three koi swim in the sunken lotus stone basin instead of two.'),
  A('stone-lantern', 96, 496, 28, 'Toro Stone Lantern', 'lighting', 'The mossy stone garden lantern beside the pond has gone out.'),
  A('pond-butterfly', 472, 492, 28, 'Lotus Pond Butterfly', 'chromatic', 'The hovering pond butterfly shifts from amber gold to sapphire blue.'),
  A('veranda-jar', 186, 496, 26, 'Floating Lotus Bloom', 'chromatic', 'The foreground lotus flower changes from blossom pink to snow white.'),
  // Pool slot 15
  A('center-lantern', 300, 178, 28, 'Veranda Center Lantern', 'lighting', 'The central pavilion paper lantern glows violet instead of warm gold.'),
];

export const plateKyotoTeahouse = {
  id: 'kyototeahouse',
  index: 6,
  set: 'Set III',
  title: 'Sunken Jade Lantern Teahouse',
  subtitle: 'Kyoto Garden Pavilion · Misty Dusk',
  difficulty: 'Inspector',
  curatedCount: 14,
  timeLimitSec: 130,
  seed: 606,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    drawRoomShell(ctx, w, h, {
      ceilH: 42, floorY: 382, wallTop: '#e8dfc5', wallBot: '#d6caa9', wallPattern: 'shoji',
      gridCol: 'rgba(82,54,34,0.32)', wainscot: '#5c3c24', wainscotH: 64, trim: '#991b1b',
      ceilCol: '#2e1d12', floorTop: '#9c784c', floorBot: '#6b4f30',
    });

    // Open Veranda Window looking onto misty bamboo garden (Anomaly 3: Moon)
    drawArchedWindow(ctx, 186, 52, 228, 198, {
      rect: true, frame: '#3b2416', sill: '#6c462b', cols: 3, rows: 2,
      sky: {
        top: '#16383b', mid: '#2d6a6a', bot: '#84b8a8', stars: 26,
        moon: { x: 114, y: 40, r: 16, crescent: !diff('pond-moon') },
        mountains: 'rgba(18,52,48,0.65)', seed: 606,
      },
    });

    // Anomaly 1, 2, 15: Hanging Paper Lanterns
    drawLantern(ctx, 96, 84, 1.05, { chain: true, round: true, lit: !diff('lantern-w'), body: '#ef4444', glow: 'rgba(239,68,68,0.65)' });
    drawLantern(ctx, 504, 84, 1.05, {
      chain: true, round: true, lit: true,
      body: diff('lantern-e') ? '#14b8a6' : '#ef4444',
      glow: diff('lantern-e') ? 'rgba(20,184,166,0.65)' : 'rgba(239,68,68,0.65)',
    });
    drawLantern(ctx, 300, 178, 0.95, {
      chain: true, round: true, lit: true,
      body: diff('center-lantern') ? '#a855f7' : '#fde047',
      glow: diff('center-lantern') ? 'rgba(168,85,247,0.7)' : 'rgba(253,224,71,0.7)',
    });

    // Anomaly 4: Hanging Calligraphy Scroll + Anomaly 5: Garden Warbler
    drawFramedArt(ctx, 68, 166, 60, 76, 'mountain', { frame: '#7c2d12', accent: diff('scroll-art') ? '#eab308' : '#dc2626' });
    drawCreature(ctx, 486, 204, 'bird', '#10b981', diff('shoji-bird'), 1.15);

    // Anomaly 6: Teahouse Cedar Plaque
    drawSignboard(ctx, 260, 262, 80, 24, diff('tea-sign') ? 'MIST' : 'JADE', '#2d1c12', '#fde68a');

    // Low Cedar Tea Table + Anomaly 7 (Wagashi) + Anomaly 8 (Ikebana Vase)
    drawTable(ctx, 182, 352, 236, 44, { top: '#5c341d', leg: '#3b2112', cloth: '#991b1b' });
    drawPastryStand(ctx, 222, 346, diff('tea-sweets') ? 3 : 2, '#f472b6');
    drawVase(ctx, 374, 342, 0.92, diff('matcha-vase') ? '#2563eb' : '#52b788', '#fef3c7', [[-6, -24, '#f472b6'], [6, -26, '#fbcfe8']]);

    // Anomaly 9: Sakura Bonsai + Anomaly 10: Calico Cat
    drawPottedPlant(ctx, 102, 356, 0.95, { pot: '#241710', leafCol: '#2d6a4f', bloom: diff('bonsai-bloom') ? '#facc15' : '#f472b6' });
    drawCreature(ctx, 496, 364, 'cat', '#f59e0b', diff('tea-cat'), 1.12);

    // Sunken Jade Koi Pond Foreground (y=424..580)
    drawWaterCanal(ctx, 0, 424, w, 156, {
      deep: '#134e4a', shallow: '#1f7a6e', shimmer: 'rgba(253,230,138,0.34)',
      reflections: [[96, 'rgba(239,68,68,0.28)'], [300, 'rgba(253,224,71,0.3)'], [504, 'rgba(239,68,68,0.28)']],
    });

    // Anomaly 11: Koi Stone Basin + Anomaly 12: Stone Lantern + Anomaly 13: Butterfly + Anomaly 14: Lotus
    drawFountain(ctx, 300, 496, 150, 92, diff('koi-basin') ? 3 : 2);
    drawLantern(ctx, 96, 496, 1.0, { lit: !diff('stone-lantern'), body: '#fde047', cap: '#64748b' });
    drawCreature(ctx, 472, 492, 'butterfly', diff('pond-butterfly') ? '#38bdf8' : '#f59e0b', false, 1.3);
    ctx.save(); ctx.translate(186, 496);
    ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.ellipse(0, 4, 18, 9, 0, 0.3, Math.PI * 2); ctx.lineTo(0, 4); ctx.fill();
    ctx.fillStyle = diff('veranda-jar') ? '#f8fafc' : '#f472b6'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, -2, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    drawVignettePaper(ctx, w, h, this.seed, 0.16);
  },
};
