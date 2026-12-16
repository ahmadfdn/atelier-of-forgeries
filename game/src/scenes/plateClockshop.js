// Plate II: Clockmaker's Midnight Canal Square (Set I · Apprentice · Curated 10 / Pool 15 · 115s)
import {
  A, pWin, pFinish, pDust, pFoliage, pBoat, pClock, pCreature, pGear,
  pLantern, pSign, pSky, pVase, pWater, pWall, pRoof,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('crescent-moon', 298, 84, 28, 'Midnight Crescent Moon', 'reflection', 'The silver midnight moon above the canal shifts from crescent to full orb.'),
  A('tower-clock', 112, 166, 28, 'Belltower Master Dial', 'signage', 'The illuminated Gothic belltower clock reads 2:40 instead of 10:10.'),
  A('spire-vane', 112, 74, 28, 'Copper Spire Weathervane', 'reflection', 'The golden weathervane atop the belltower spire points left instead of right.'),
  A('sill-owl', 376, 256, 28, 'Watchman Cornice Owl', 'reflection', 'The nocturnal owl perched on the parapet shifts its eyes from amber to ice blue.'),
  A('atelier-window', 488, 284, 28, 'Horologist Glowing Bay', 'lighting', 'The horologist workshop window glows emerald green instead of warm amber.'),
  A('wall-gears', 484, 186, 28, 'Brass Escapement Gears', 'count', 'Three interlocking brass wall gears spin on the workshop gable instead of two.'),
  A('quay-lantern-w', 102, 344, 28, 'West Quay Iron Lamp', 'lighting', 'The west canal-side streetlamp has been extinguished.'),
  A('moored-skiff', 446, 488, 30, 'Moored Canal Skiff', 'chromatic', 'The moored wooden canal skiff swaps its ivory sail for crimson.'),
  A('guild-sign', 236, 316, 28, 'Horology Guild Plaque', 'signage', 'The guild archway signboard reads TEMPS instead of HORUS.'),
  A('canal-cat', 196, 392, 28, 'Cobble Quay Cat', 'reflection', 'The twilight cat watching the water from the stone quay faces the opposite way.'),
  A('east-lantern', 548, 336, 28, 'East Bridge Lantern', 'lighting', 'The east quayside lamp shifts from warm gold to glacier cyan.'),
  A('bridge-finial', 300, 424, 28, 'Canal Arch Keystone', 'architecture', 'A glowing golden lantern hangs beneath the stone canal arch.'),
  A('tower-lancet', 112, 264, 28, 'Belltower Lancet Window', 'lighting', 'The warm candlelight inside the belltower lancet window is snuffed out.'),
  A('dock-vase', 526, 404, 26, 'Quayside Oil Amphora', 'chromatic', 'The glazed ceramic jar by the workshop steps shifts from cobalt to crimson.'),
  A('canal-boat-l', 162, 504, 30, 'Drifting Canal Dory', 'reflection', 'The dark wooden dory moored on the left faces left instead of right.'),
];

export const plateClockshop = {
  id: 'clockshop',
  index: 2,
  set: 'Set I',
  title: "Clockmaker's Midnight Belltower",
  subtitle: 'Moonlit Canal Square · Midnight',
  difficulty: 'Apprentice',
  curatedCount: 10,
  timeLimitSec: 115,
  seed: 202,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    // Deep Starry Midnight Sky with Nebula Haze & Moon (Anomaly 1)
    pSky(ctx, 0, 0, w, 410, {
      top: '#081024', mid: '#132445', bot: '#213a63',
      nebula: 'rgba(56,189,248,0.14)', nebula2: 'rgba(139,92,246,0.12)',
      stars: 56, moon: { x: 298, y: 84, r: 18, crescent: !diff('crescent-moon') },
      clouds: 'rgba(62,92,145,0.22)', cloudShade: 'rgba(12,20,42,0.28)',
      skyline: 'rgba(12,20,38,0.85)', seed: 202,
    });

    // Soaring Gothic Stone Belltower (left)
    pWall(ctx, 44, 118, 136, 272, '#3d4c66', '#212b3d', 210, 12);
    // Copper Spire Roof
    const spG = ctx.createLinearGradient(44, 72, 180, 122);
    spG.addColorStop(0, '#3d998b'); spG.addColorStop(0.5, '#25665d'); spG.addColorStop(1, '#143b36');
    ctx.fillStyle = spG;
    ctx.beginPath(); ctx.moveTo(36, 122); ctx.lineTo(112, 56); ctx.lineTo(188, 122); ctx.closePath(); ctx.fill();

    // Anomaly 3: Weathervane Spire
    ctx.save(); ctx.strokeStyle = '#eab308'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(112, 56); ctx.lineTo(112, 86); ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.beginPath();
    if (diff('spire-vane')) { ctx.moveTo(112, 66); ctx.lineTo(92, 72); ctx.lineTo(112, 78); }
    else { ctx.moveTo(112, 66); ctx.lineTo(132, 72); ctx.lineTo(112, 78); }
    ctx.closePath(); ctx.fill(); ctx.restore();

    // Anomaly 2: Glowing Belltower Master Clock
    pClock(ctx, 112, 166, 27, diff('tower-clock') ? 80 : 300, diff('tower-clock') ? 240 : 60, {
      glow: 'rgba(253,224,71,0.35)', face: '#fef3c7',
    });

    // Anomaly 13: Belltower Gothic Lancet Window (lit vs snuffed)
    pWin(ctx, 92, 232, 40, 66, {
      frame: '#1e293b', sill: '#64748b', cols: 2, rows: 2,
      glowInner: diff('tower-lancet') ? '#1e293b' : '#fef08a',
      glowOuter: diff('tower-lancet') ? '#0f172a' : '#b45309',
      spill: diff('tower-lancet') ? null : 'rgba(251,191,36,0.28)',
    });

    // Timber-Framed Horologist Guild Workshop (right)
    pWall(ctx, 372, 166, 228, 224, '#593d2b', '#301f15', 214, 9);
    pRoof(ctx, 366, 134, 240, 38, '#2d4059', '#162030', 10);
    // Warm recessed doorway
    pWin(ctx, 396, 294, 48, 86, {
      frame: '#23160f', sill: false, cols: 2, rows: 3,
      glowInner: '#fde047', glowOuter: '#9a3412', spill: 'rgba(251,191,36,0.26)',
    });

    // Anomaly 5: Horologist Glowing Bay Window (amber vs emerald)
    pWin(ctx, 464, 248, 52, 72, {
      frame: '#23160f', sill: '#7c5a3e', cols: 2, rows: 2,
      glowInner: diff('atelier-window') ? '#6ee7b7' : '#fef08a',
      glowOuter: diff('atelier-window') ? '#047857' : '#b45309',
      spill: diff('atelier-window') ? 'rgba(16,185,129,0.34)' : 'rgba(251,191,36,0.34)',
    });

    // Anomaly 6: Interlocking Wall Gears (2 vs 3)
    pGear(ctx, 474, 192, 17, 10, '#fde68a', '#9a6b20');
    pGear(ctx, 500, 184, 12, 8, '#eab308', '#784e12');
    if (diff('wall-gears')) pGear(ctx, 482, 168, 10, 8, '#fef08a', '#b45309');

    // Stone Canal Parapet & Arch Bridge connecting Belltower to Workshop
    pWall(ctx, 0, 368, w, 58, '#5c6b82', '#2e384a', 216, 4);
    // Arch Bridge cutout in center
    ctx.save(); ctx.fillStyle = '#0c182c';
    ctx.beginPath(); ctx.arc(300, 444, 62, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(203,213,225,0.28)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(300, 444, 64, Math.PI, 0); ctx.stroke();
    ctx.restore();

    // Lush dark nocturnal ivy/pines softening building corners
    pFoliage(ctx, 26, 344, 42, ['#0d2420', '#193d35', '#2c6154'], 219);
    pFoliage(ctx, 358, 336, 36, ['#0d2420', '#193d35', '#2c6154'], 220);

    // Shimmering Midnight Canal Water (y=424..580) with vertical golden reflections
    pWater(ctx, 0, 424, w, 156, {
      deep: '#081426', mid: '#102642', shallow: '#18375c', shimmer: 'rgba(186,230,253,0.26)', seed: 222,
      reflections: [
        [102, 'rgba(253,224,71,0.4)', 22], [298, 'rgba(254,243,199,0.26)', 28],
        [420, 'rgba(251,191,36,0.34)', 26], [548, 'rgba(253,224,71,0.38)', 22],
      ],
    });

    // Anomaly 4: Watchman Owl on Parapet + Anomaly 9: Guild Signboard
    pCreature(ctx, 376, 256, 'owl', '#9e7758', '#4a3323', diff('sill-owl'), 1.08);
    pSign(ctx, 200, 304, 72, 24, diff('guild-sign') ? 'TEMPS' : 'HORUS', '#2b1c14', '#160d08', '#fde68a');

    // Anomaly 7 & 11: Quay Streetlamps
    pLantern(ctx, 102, 344, 1.0, { post: true, postH: 48, lit: !diff('quay-lantern-w'), body: '#fde047' });
    pLantern(ctx, 548, 336, 1.0, {
      post: true, postH: 52, lit: true,
      body: diff('east-lantern') ? '#38bdf8' : '#fde047',
      glow: diff('east-lantern') ? 'rgba(56,189,248,0.75)' : 'rgba(253,224,71,0.75)',
    });

    // Anomaly 12: Hanging Arch Keystone Lantern
    if (diff('bridge-finial')) pLantern(ctx, 300, 422, 0.85, { chain: true, lit: true, body: '#fde047' });

    // Anomaly 10: Cobble Quay Cat + Anomaly 14: Quayside Jar
    pCreature(ctx, 196, 392, 'cat', '#64748b', '#1e293b', diff('canal-cat'), 1.15);
    pVase(ctx, 526, 404, 0.88, diff('dock-vase') ? '#f87171' : '#60a5fa', diff('dock-vase') ? '#991b1b' : '#1e3a8a');

    // Anomaly 8 & 15: Canal Boats
    pBoat(ctx, 446, 502, 1.12, { hull: '#6c4226', sail: diff('moored-skiff') ? '#dc2626' : '#f5ebd2', flag: '#eab308' });
    pBoat(ctx, 162, 504, 1.0, { hull: '#334155', flip: diff('canal-boat-l') });

    pDust(ctx, 60, 120, 480, 340, 22, '#fde68a', 240);
    pFinish(ctx, w, h, this.seed, 0.24);
  },
};
