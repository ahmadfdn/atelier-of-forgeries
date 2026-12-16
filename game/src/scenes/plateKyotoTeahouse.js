// Plate VI: Misty Kyoto Maple Bridge & Jade Teahouse (Set III · Inspector · Curated 14 / Pool 15 · 130s)
import {
  A, pWin, pFinish, pDust, pFoliage, pCreature, pFountain, pLantern, pPastry,
  pPot, pSign, pSky, pTable, pVase, pWater, pWall, pRoof,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('lantern-w', 96, 102, 28, 'West Paper Lantern', 'lighting', 'The west hanging crimson paper lantern is snuffed out.'),
  A('lantern-e', 504, 102, 28, 'East Paper Lantern', 'chromatic', 'The east hanging lantern shifts from crimson to jade teal.'),
  A('garden-moon', 300, 74, 28, 'Misty Bamboo Moon', 'reflection', 'The crescent moon above the misty mountain ridge turns full.'),
  A('pavilion-win', 115, 223, 32, 'Shoji Tea Salon Glow', 'lighting', 'The warm golden shoji screen on the left pavilion has gone dark.'),
  A('garden-bird', 488, 212, 28, 'Maple Branch Warbler', 'reflection', 'The emerald warbler perched near the veranda faces the opposite way.'),
  A('tea-plaque', 300, 218, 28, 'Teahouse Cedar Plaque', 'signage', 'The cedar teahouse plaque reads MIST instead of JADE.'),
  A('wagashi-tray', 224, 336, 28, 'Wagashi Sweets Stand', 'count', 'Three sakura wagashi sweets sit on the veranda table instead of two.'),
  A('ikebana-vase', 376, 334, 28, 'Celadon Ikebana Vase', 'chromatic', 'The celadon porcelain ikebana vase shifts to cobalt blue.'),
  A('sakura-bonsai', 98, 344, 28, 'Veranda Sakura Bonsai', 'chromatic', 'The miniature bonsai blooms golden amber instead of sakura pink.'),
  A('veranda-cat', 502, 348, 28, 'Teahouse Calico Cat', 'reflection', 'The sitting ginger-and-cream teahouse cat faces left instead of right.'),
  A('koi-basin', 300, 496, 32, 'Jade Lotus Pond Koi', 'count', 'Three golden koi swim inside the central lotus stone basin instead of two.'),
  A('toro-lantern', 92, 492, 28, 'Mossy Stone Toro Lamp', 'lighting', 'The garden stone toro lantern beside the pond is extinguished.'),
  A('pond-butterfly', 476, 492, 28, 'Lotus Pond Butterfly', 'chromatic', 'The hovering garden butterfly shifts from amber gold to sapphire blue.'),
  A('floating-lotus', 182, 498, 26, 'Floating Water Lotus', 'chromatic', 'The foreground lotus flower shifts from sakura pink to snow white.'),
  A('center-lantern', 300, 146, 28, 'Pavilion Center Lantern', 'lighting', 'The central pavilion paper lantern glows amethyst instead of gold.'),
];

export const plateKyotoTeahouse = {
  id: 'kyototeahouse',
  index: 6,
  set: 'Set III',
  title: 'Sunken Jade Lantern Teahouse',
  subtitle: 'Kyoto Maple Bridge & Koi Pond · Misty Dusk',
  difficulty: 'Inspector',
  curatedCount: 14,
  timeLimitSec: 130,
  seed: 606,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    // Misty Jade Dusk Sky & Layered Kyoto Mountains
    pSky(ctx, 0, 0, w, 390, {
      top: '#122f34', mid: '#265c5c', bot: '#9cc4b4',
      stars: 28, moon: { x: 300, y: 74, r: 16, crescent: !diff('garden-moon') },
      clouds: 'rgba(214,238,228,0.34)', cloudShade: 'rgba(18,52,54,0.22)',
      ridges: [
        { yMin: 0.42, amp: 0.16, top: 'rgba(24,74,68,0.68)', bot: 'rgba(14,48,46,0.88)', phase: 0.8 },
        { yMin: 0.58, amp: 0.12, top: 'rgba(16,54,48,0.85)', bot: '#0d2e2a', phase: 2.6 },
      ],
      seed: 606,
    });

    // Weeping Sakura Blossom Canopy framing upper left & right corners
    pFoliage(ctx, 42, 64, 72, ['#9d174d', '#ec4899', '#fbcfe8'], 610);
    pFoliage(ctx, 558, 68, 70, ['#9d174d', '#ec4899', '#fbcfe8'], 611);

    // Traditional Dark-Tiled Kyoto Wooden Teahouse Pavilion (midground)
    pWall(ctx, 56, 174, 488, 176, '#5c3c28', '#332014', 612, 7);
    // Curved Upturned Japanese Pagoda Roof
    pRoof(ctx, 36, 134, 528, 44, '#334155', '#151c28', 18);
    ctx.fillStyle = '#991b1b'; ctx.fillRect(54, 174, 492, 6);

    // Warm Glowing Shoji Sliding Screens (Anomaly 4: left shoji darkened)
    pWin(ctx, 88, 194, 54, 58, {
      rect: true, frame: '#3b2416', sill: '#6c462b', cols: 3, rows: 3,
      glowInner: diff('pavilion-win') ? '#1e293b' : '#fef08a',
      glowOuter: diff('pavilion-win') ? '#0f172a' : '#d97706',
    });
    pWin(ctx, 212, 188, 176, 90, {
      rect: true, frame: '#3b2416', sill: '#6c462b', cols: 4, rows: 3,
      glowInner: '#fef3c7', glowOuter: '#d97706', spill: 'rgba(253,224,71,0.22)',
    });
    pWin(ctx, 448, 188, 68, 84, {
      rect: true, frame: '#3b2416', sill: '#6c462b', cols: 3, rows: 3,
      glowInner: '#fde68a', glowOuter: '#c2410c', spill: 'rgba(251,191,36,0.2)',
    });

    // Cedar Veranda Deck overlooking Koi Pond
    pWall(ctx, 0, 334, w, 66, '#8c6642', '#4e3520', 615, 4);
    // Vermilion Lacquer Veranda Rail
    ctx.fillStyle = '#991b1b'; ctx.fillRect(0, 330, w, 7);
    ctx.fillStyle = 'rgba(254,202,202,0.3)'; ctx.fillRect(0, 330, w, 1.5);

    // Hanging Paper Lanterns (Anomalies 1, 2, 15)
    pLantern(ctx, 96, 102, 1.05, { chain: true, round: true, lit: !diff('lantern-w'), body: '#ef4444', glow: 'rgba(239,68,68,0.7)' });
    pLantern(ctx, 504, 102, 1.05, {
      chain: true, round: true, lit: true,
      body: diff('lantern-e') ? '#14b8a6' : '#ef4444',
      glow: diff('lantern-e') ? 'rgba(20,184,166,0.7)' : 'rgba(239,68,68,0.7)',
    });
    pLantern(ctx, 300, 146, 0.95, {
      chain: true, round: true, lit: true,
      body: diff('center-lantern') ? '#a855f7' : '#fde047',
      glow: diff('center-lantern') ? 'rgba(168,85,247,0.72)' : 'rgba(253,224,71,0.72)',
    });

    // Plaque + Warbler + Veranda Tea Table + Bonsai + Cat
    pSign(ctx, 260, 206, 80, 24, diff('tea-plaque') ? 'MIST' : 'JADE', '#2d1c12', '#170d08', '#fde68a');
    pCreature(ctx, 488, 212, 'bird', '#34d399', '#065f46', diff('garden-bird'), 1.15);
    pTable(ctx, 184, 344, 232, 46, { top: '#5c341d', edge: '#331b0e', cloth: '#991b1b', clothShade: '#5c0e0e' });
    pPastry(ctx, 224, 340, diff('wagashi-tray') ? 3 : 2, '#f472b6');
    pVase(ctx, 376, 334, 0.92, diff('ikebana-vase') ? '#60a5fa' : '#6ee7b7', diff('ikebana-vase') ? '#1e3a8a' : '#065f46', [[-6, -23, '#f472b6'], [6, -25, '#fbcfe8']]);
    pPot(ctx, 98, 354, 0.92, ['#3b2416', '#1c110a'], ['#163b2d', '#2d6a4f', '#52b788'], 620, diff('sakura-bonsai') ? '#facc15' : '#f472b6');
    pCreature(ctx, 502, 348, 'cat', '#fbbf24', '#b45309', diff('veranda-cat'), 1.12);

    // Mirror-Still Sunken Jade Koi Pond Foreground (y=398..580)
    pWater(ctx, 0, 398, w, 182, {
      deep: '#0d3d3a', mid: '#17615a', shallow: '#248075', shimmer: 'rgba(253,230,138,0.34)', seed: 622,
      reflections: [
        [96, 'rgba(239,68,68,0.34)', 24], [300, 'rgba(253,224,71,0.36)', 34], [504, 'rgba(239,68,68,0.34)', 24],
      ],
    });
    // Graceful Curved Vermilion Moon Bridge Arch over rear pond
    ctx.save();
    ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(116, 424); ctx.quadraticCurveTo(300, 386, 484, 424); ctx.stroke();
    ctx.strokeStyle = '#fca5a5'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(116, 420); ctx.quadraticCurveTo(300, 382, 484, 420); ctx.stroke();
    ctx.restore();

    pFountain(ctx, 300, 496, 152, 92, diff('koi-basin') ? 3 : 2);
    pLantern(ctx, 92, 492, 1.0, { lit: !diff('toro-lantern'), body: '#fde047', cap: '#64748b' });
    pCreature(ctx, 476, 492, 'butterfly', diff('pond-butterfly') ? '#38bdf8' : '#fbbf24', diff('pond-butterfly') ? '#0369a1' : '#b45309', false, 1.32);
    // Floating Lotus Bloom
    ctx.save(); ctx.translate(182, 498);
    ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.ellipse(0, 4, 19, 9, 0, 0.3, Math.PI * 2); ctx.lineTo(0, 4); ctx.fill();
    const ltG = ctx.createRadialGradient(-2, -4, 1, 0, -2, 10);
    ltG.addColorStop(0, '#fff'); ltG.addColorStop(1, diff('floating-lotus') ? '#cbd5e1' : '#ec4899');
    ctx.fillStyle = ltG; ctx.beginPath(); ctx.arc(0, -2, 9, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    pDust(ctx, 40, 40, 520, 440, 26, '#fbcfe8', 640);
    pFinish(ctx, w, h, this.seed, 0.18);
  },
};
