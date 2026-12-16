// Plate VIII: Parisian Rain-Kissed Patisserie Corner (Set IV · Master · Curated 15 / Pool 15 · 140s)
import {
  A, pWin, pFinish, pDust, pFoliage, pShaft, pAwning, pBirds, pClock,
  pCreature, pLantern, pPastry, pPot, pSign, pSky, pTable, pVase, pWater, pWall, pRoof,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('dusk-moon', 494, 78, 28, 'Montmartre Dusk Moon', 'reflection', 'The silver evening moon above Paris shifts from crescent to full.'),
  A('paris-birds', 432, 92, 28, 'Montmartre Pigeons', 'count', 'Three evening pigeons glide across the blue-hour Parisian sky instead of two.'),
  A('bakery-clock', 102, 134, 28, 'Patisserie Facade Clock', 'signage', 'The gilded Parisian facade clock reads 6:00 instead of 9:15.'),
  A('attic-lamp', 246, 146, 28, 'Mansard Attic Window', 'lighting', 'The warm amber lamp inside the mansard attic window is turned off.'),
  A('menu-sign', 194, 224, 28, 'Patisserie Plaque', 'signage', 'The gilded bakery signboard reads TARTE instead of SUCRE.'),
  A('street-lamp', 426, 274, 28, 'Montmartre Iron Lamp', 'lighting', 'The Parisian wrought-iron corner streetlamp is extinguished.'),
  A('awning-seal', 298, 270, 28, 'Cafe Awning Crest', 'architecture', 'A golden rosette medallion appears on the scalloped red awning.'),
  A('tart-stand', 124, 344, 28, 'Display Berry Tartlets', 'count', 'Three glazed berry tartlets sit on the window showcase stand instead of two.'),
  A('eclair-glaze', 262, 344, 28, 'Pistachio Pastry Tier', 'chromatic', 'The pastry glaze inside the display shifts from ruby berry to pistachio green.'),
  A('cafe-pitcher', 488, 376, 28, 'Bistro Porcelain Pitcher', 'chromatic', 'The outdoor cafe porcelain pitcher changes from cobalt blue to terracotta.'),
  A('bistro-candle', 544, 368, 28, 'Bistro Table Candle', 'lighting', 'The small outdoor bistro table lantern glows emerald instead of amber.'),
  A('cobble-cat', 186, 488, 28, 'Rain-Kissed Bistro Cat', 'reflection', 'The cream patisserie cat sitting by the steps faces the opposite direction.'),
  A('planter-w', 72, 476, 28, 'West Lavender Box', 'chromatic', 'The west sidewalk shrub blooms golden amber instead of French violet.'),
  A('planter-e', 524, 488, 28, 'East Rose Terracotta', 'chromatic', 'The east terracotta street pot switches to glazed emerald green.'),
  A('window-sparrow', 368, 212, 26, 'Balcony Sill Sparrow', 'reflection', 'The perched sparrow on the zinc balcony rail faces left instead of right.'),
];

export const platePatisserie = {
  id: 'patisserie',
  index: 8,
  set: 'Set IV',
  title: 'Parisian Blue-Hour Patisserie',
  subtitle: 'Montmartre Corner & Rain-Kissed Cobbles · Dusk',
  difficulty: 'Master',
  curatedCount: 15,
  timeLimitSec: 140,
  seed: 808,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    // Romantic Parisian Blue-Hour Sky with Distant Eiffel Spire Silhouette
    pSky(ctx, 0, 0, w, 410, {
      top: '#18244a', mid: '#3a4b7d', bot: '#d99a7e',
      stars: 28, moon: { x: 494, y: 78, r: 16, crescent: !diff('dusk-moon') },
      clouds: 'rgba(235,198,186,0.34)', cloudShade: 'rgba(30,40,76,0.28)',
      skyline: 'rgba(24,30,54,0.72)', seed: 808,
    });
    // Distant Eiffel Tower Silhouette in Right Sky Gap
    ctx.save(); ctx.fillStyle = 'rgba(24,30,54,0.68)';
    ctx.beginPath(); ctx.moveTo(476, 360); ctx.quadraticCurveTo(494, 240, 498, 152); ctx.lineTo(504, 152); ctx.quadraticCurveTo(508, 240, 526, 360); ctx.closePath(); ctx.fill();
    ctx.restore();

    const pigeons = [[416, 92], [446, 100]];
    if (diff('paris-birds')) pigeons.push([432, 80]);
    pBirds(ctx, pigeons, '#f8fafc');

    // Warm Limestone Haussmann Corner Patisserie Building (left 2/3)
    pWall(ctx, 0, 96, 392, 314, '#f0e2c4', '#b89f78', 810, 12);
    // Blue-Slate Parisian Mansard Roof
    pRoof(ctx, 0, 54, 404, 46, '#3b4a66', '#1b2436', 10);

    // Upper Story Clock + Glowing Mansard Window + Sparrow
    pClock(ctx, 102, 134, 24, diff('bakery-clock') ? 180 : 275, diff('bakery-clock') ? 0 : 90);
    pWin(ctx, 218, 114, 56, 68, {
      frame: '#3b2416', sill: '#9c8364', cols: 2, rows: 2,
      glowInner: diff('attic-lamp') ? '#1e293b' : '#fef08a',
      glowOuter: diff('attic-lamp') ? '#0f172a' : '#d97706',
      spill: diff('attic-lamp') ? null : 'rgba(251,191,36,0.28)',
    });
    pCreature(ctx, 368, 212, 'bird', '#b45309', '#451a03', diff('window-sparrow'), 1.05);

    // Glowing Golden Patisserie Showcase Window spilling warm light onto wet street
    pWin(ctx, 38, 272, 314, 128, {
      rect: true, frame: '#5c341d', sill: '#2d6a6a', cols: 3, rows: 2,
      glowInner: '#fffbeb', glowOuter: '#d97706', spill: 'rgba(253,224,71,0.34)',
    });
    // Pastry Display Stands inside the Glowing Shopfront (Anomalies 8 & 9)
    pPastry(ctx, 124, 348, diff('tart-stand') ? 3 : 2, '#be123c');
    pPastry(ctx, 262, 348, 3, diff('eclair-glaze') ? '#22c55e' : '#e11d48');

    // Scalloped Red-and-Cream French Awning + Seal + Signboard
    pAwning(ctx, 18, 242, 362, 28, '#be123c', '#faf3e0', 10);
    if (diff('awning-seal')) {
      ctx.save(); ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(298, 270, 10, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    pSign(ctx, 152, 212, 84, 24, diff('menu-sign') ? 'TARTE' : 'SUCRE', '#2b1810', '#140b07', '#fde68a');

    // Wrought-Iron Montmartre Streetlamp (Anomaly 6) + Foliage
    pFoliage(ctx, 566, 336, 42, ['#14362a', '#265c47', '#40916c'], 816);
    pLantern(ctx, 426, 274, 1.08, { post: true, postH: 132, lit: !diff('street-lamp'), body: '#fde047' });

    // Outdoor Bistro Table (right) + Pitcher + Candle (Anomalies 10 & 11)
    pTable(ctx, 446, 388, 124, 52, { top: '#5c341d', cloth: '#fef3c7' });
    pVase(ctx, 488, 376, 0.92, diff('cafe-pitcher') ? '#e07a5f' : '#60a5fa', diff('cafe-pitcher') ? '#8c3b1e' : '#1e3a8a', [[-5, -22, '#f43f5e'], [5, -22, '#facc15']]);
    pLantern(ctx, 544, 368, 0.78, {
      round: true, lit: true,
      body: diff('bistro-candle') ? '#34d399' : '#fde047',
      glow: diff('bistro-candle') ? 'rgba(52,211,153,0.75)' : 'rgba(253,224,71,0.75)',
    });

    // Rain-Kissed Reflective Cobblestone Street Foreground (y=410..580)
    pWater(ctx, 0, 410, w, 170, {
      deep: '#242c44', mid: '#323c59', shallow: '#1d2438', shimmer: 'rgba(253,230,138,0.22)', seed: 822,
      reflections: [
        [124, 'rgba(253,224,71,0.4)', 42], [262, 'rgba(251,191,36,0.38)', 44],
        [426, 'rgba(253,224,71,0.42)', 28], [544, 'rgba(251,146,60,0.3)', 22],
      ],
    });
    // Warm shopfront spill light across wet cobbles
    pShaft(ctx, 40, 390, 310, 10, 560, 380, 'rgba(253,224,71,0.12)');

    // Sidewalk Cat + Planters (Anomalies 12, 13, 14)
    pCreature(ctx, 186, 488, 'cat', '#f6dfc0', '#a67b52', diff('cobble-cat'), 1.18);
    pPot(ctx, 72, 484, 1.0, ['#c96238', '#7c2d12'], ['#1b4332', '#2d6a4f', '#52b788'], 824, diff('planter-w') ? '#f59e0b' : '#a855f7');
    pPot(ctx, 524, 492, 1.0, diff('planter-e') ? ['#34d399', '#065f46'] : ['#c96238', '#7c2d12'], ['#1b4332', '#2d6a4f', '#52b788'], 825, '#f43f5e');

    pDust(ctx, 40, 120, 520, 360, 22, '#fef3c7', 840);
    pFinish(ctx, w, h, this.seed, 0.22);
  },
};
