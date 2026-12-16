// Plate III: Venetian Sunset Canal & Rialto Arch (Set II · Journeyman · Curated 12 / Pool 15 · 125s)
import {
  A, pWin, pFinish, pDust, pFoliage, pAwning, pBirds, pBoat, pClock,
  pCreature, pLantern, pPastry, pPot, pSign, pSky, pTable, pVase, pWater, pWall, pRoof,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('sunset-birds', 468, 72, 28, 'Lagoon Swallows', 'count', 'Three swallows cross the coral Venetian sunset sky instead of two.'),
  A('palazzo-clock', 298, 116, 28, 'Campanile Dial', 'signage', 'The Venetian palazzo clock reads 5:00 instead of 8:15.'),
  A('balcony-flower', 102, 186, 28, 'Balcony Geraniums', 'chromatic', 'The upper palazzo balcony planter blooms sapphire blue instead of crimson.'),
  A('east-window-glow', 494, 184, 28, 'East Palazzo Salon', 'lighting', 'The glowing amber upper salon window has gone dark.'),
  A('cafe-sign', 176, 248, 28, 'Canal Cafe Plaque', 'signage', 'The gilded canal cafe plaque reads LUNA instead of VENEZIA.'),
  A('quay-lantern', 74, 304, 28, 'West Promenade Lamp', 'lighting', 'The west canal-side streetlamp is extinguished.'),
  A('bistro-pastries', 206, 356, 28, 'Bistro Tiramisu Tier', 'count', 'Three pastries sit on the outdoor bistro stand instead of two.'),
  A('murano-vase', 382, 354, 26, 'Murano Table Vase', 'chromatic', 'The hand-blown Murano glass vase switches from emerald to ruby.'),
  A('lagoon-skiff', 184, 496, 30, 'Moored Lagoon Skiff', 'chromatic', 'The moored Venetian skiff swaps its ivory sail for crimson.'),
  A('quayside-cat', 518, 368, 28, 'Quayside Ginger Cat', 'reflection', 'The ginger tabby cat sitting along the canal quay faces the opposite way.'),
  A('canal-lantern', 456, 474, 28, 'Floating Lagoon Lantern', 'lighting', 'The floating paper lantern glows amethyst violet instead of gold.'),
  A('evening-gondola', 344, 508, 30, 'Evening Canal Gondola', 'reflection', 'The drifting dark Venetian gondola points left instead of right.'),
  A('awning-emblem', 418, 266, 28, 'Trattoria Valance Seal', 'architecture', 'A golden sunburst emblem appears on the east trattoria awning.'),
  A('olive-pot', 72, 392, 28, 'Terracotta Olive Planter', 'chromatic', 'The promenade olive tree planter changes from terracotta to cobalt.'),
  A('twilight-moon', 96, 76, 28, 'Lagoon Crescent Moon', 'reflection', 'The twilight crescent moon turns into a full glowing orb.'),
];

export const plateVenetianCafe = {
  id: 'venetiancafe',
  index: 3,
  set: 'Set II',
  title: 'Venetian Canal Twilight Café',
  subtitle: 'Grand Lagoon & Rialto Arch · Sunset',
  difficulty: 'Journeyman',
  curatedCount: 12,
  timeLimitSec: 125,
  seed: 303,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    pSky(ctx, 0, 0, w, 250, {
      top: '#2c1e4a', mid: '#b84f60', bot: '#f5ad67',
      sun: { x: 300, y: 205, r: 160, discR: 22 },
      moon: { x: 96, y: 76, r: 15, crescent: !diff('twilight-moon') },
      clouds: 'rgba(255,214,174,0.52)', cloudShade: 'rgba(98,42,68,0.28)', seed: 303,
    });

    const birds = [[452, 68], [482, 76]];
    if (diff('sunset-birds')) birds.push([468, 58]);
    pBirds(ctx, birds, '#2a1824');

    // Warm Ochre & Terracotta Venetian Palazzi flanking a receding canal gap
    pWall(ctx, 0, 112, 214, 246, '#d98357', '#9e4c35', 310, 10);
    pRoof(ctx, 0, 92, 218, 24, '#8c3424', '#521a12', 6);
    pWall(ctx, 214, 84, 172, 274, '#e6b87c', '#b57b4c', 311, 11);
    pRoof(ctx, 212, 64, 176, 24, '#9c3e2b', '#5e2014', 6);
    pWall(ctx, 386, 116, 214, 242, '#c86454', '#873a32', 312, 10);
    pRoof(ctx, 384, 96, 218, 24, '#7c2d20', '#4a1710', 6);

    // Upper Palazzo Arched Windows
    pWin(ctx, 74, 134, 56, 68, { frame: '#3b2416', sill: '#b89468', cols: 2, rows: 2, glowInner: '#fde047', glowOuter: '#b45309', spill: 'rgba(251,191,36,0.22)' });
    pPot(ctx, 102, 192, 0.72, ['#7c3f26', '#4a2212'], ['#1b4332', '#2d6a4f', '#52b788'], 314, diff('balcony-flower') ? '#3b82f6' : '#ef4444');
    pClock(ctx, 298, 116, 23, diff('palazzo-clock') ? 150 : 245, diff('palazzo-clock') ? 0 : 90);
    pWin(ctx, 466, 146, 56, 70, {
      frame: '#3b2416', sill: '#b89468', cols: 2, rows: 2,
      glowInner: diff('east-window-glow') ? '#1e293b' : '#fef08a',
      glowOuter: diff('east-window-glow') ? '#0f172a' : '#c2410c',
      spill: diff('east-window-glow') ? null : 'rgba(251,146,60,0.26)',
    });

    // Rialto Arched Stone Gallery Window in Center Palazzo
    pWin(ctx, 264, 186, 68, 86, { frame: '#4a2e1b', sill: '#c8a67c', cols: 2, rows: 3, glowInner: '#fde68a', glowOuter: '#c2410c', spill: 'rgba(251,146,60,0.22)' });

    // Striped Cafe Awnings + Signboard + Awning Emblem
    pAwning(ctx, 14, 234, 224, 28, '#be123c', '#faf3e0', 8);
    pAwning(ctx, 336, 236, 244, 28, '#0f766e', '#faf3e0', 8);
    if (diff('awning-emblem')) {
      ctx.save(); ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(418, 266, 10, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    pSign(ctx, 134, 236, 84, 24, diff('cafe-sign') ? 'LUNA' : 'VENEZIA', '#3b1c14', '#1d0d08', '#fde68a');

    // Warm Stone Promenade
    pWall(ctx, 0, 344, w, 74, '#cbb28e', '#8e7355', 318, 4);
    pFoliage(ctx, 574, 332, 34, ['#1b4332', '#2d6a4f', '#52b788'], 319);

    pLantern(ctx, 74, 304, 1.0, { post: true, postH: 52, lit: !diff('quay-lantern'), body: '#fde047' });
    pTable(ctx, 148, 362, 122, 46, { top: '#7c4d2d', cloth: '#fef3c7' });
    pPastry(ctx, 206, 358, diff('bistro-pastries') ? 3 : 2, '#be123c');
    pTable(ctx, 326, 362, 110, 44, { top: '#7c4d2d', cloth: '#fde68a' });
    pVase(ctx, 382, 354, 0.9, diff('murano-vase') ? '#fb7185' : '#34d399', diff('murano-vase') ? '#9f1239' : '#065f46', [[-5, -23, '#fef08a'], [5, -23, '#f472b6']]);
    pPot(ctx, 72, 396, 0.94, diff('olive-pot') ? ['#60a5fa', '#1e3a8a'] : ['#d2693c', '#8c3b1e'], ['#254f2b', '#4d7c0f', '#84cc16'], 322);
    pCreature(ctx, 518, 368, 'cat', '#f49a4c', '#9c4215', diff('quayside-cat'), 1.12);

    // Shimmering Venetian Lagoon Canal
    pWater(ctx, 0, 418, w, 162, {
      deep: '#104556', mid: '#1d6b7d', shallow: '#2d8b9c', shimmer: 'rgba(254,215,170,0.4)', seed: 325,
      reflections: [
        [74, 'rgba(253,224,71,0.38)', 22], [298, 'rgba(251,146,60,0.36)', 38],
        [456, 'rgba(253,224,71,0.38)', 24], [494, 'rgba(251,191,36,0.28)', 24],
      ],
    });

    pBoat(ctx, 184, 512, 1.12, { hull: '#5c341d', sail: diff('lagoon-skiff') ? '#dc2626' : '#fef3c7', flag: '#eab308' });
    pBoat(ctx, 344, 508, 1.0, { hull: '#1f2937', flip: diff('evening-gondola') });
    pLantern(ctx, 456, 474, 1.0, {
      round: true, lit: true,
      body: diff('canal-lantern') ? '#a855f7' : '#fde047',
      glow: diff('canal-lantern') ? 'rgba(168,85,247,0.78)' : 'rgba(253,224,71,0.78)',
    });

    pDust(ctx, 60, 80, 480, 320, 20, '#fed7aa', 340);
    pFinish(ctx, w, h, this.seed, 0.17);
  },
};
