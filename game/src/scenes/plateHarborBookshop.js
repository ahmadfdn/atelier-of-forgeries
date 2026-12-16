// Plate IV: Golden-Hour Cliffside Lighthouse & Bookshop Quay (Set II · Journeyman · Curated 12 / Pool 15 · 125s)
import {
  A, pWin, pFinish, pDust, pFoliage, pGlow, pShaft, pAwning, pBirds, pBoat,
  pBooks, pClock, pCreature, pLantern, pPot, pSign, pSky, pTable, pVase, pWater, pWall, pRoof,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('lighthouse-beam', 504, 114, 28, 'Harbor Lighthouse Beacon', 'lighting', 'The cliffside lighthouse beacon glows emerald green instead of amber gold.'),
  A('harbor-gulls', 376, 82, 28, 'Coastal Seagulls', 'count', 'Three seagulls wheel across the golden-hour harbor instead of two.'),
  A('bookshop-clock', 112, 108, 28, 'Bookshop Gable Clock', 'signage', 'The stone bookshop facade clock reads 1:30 instead of 10:05.'),
  A('shop-sign', 202, 202, 28, 'Bookseller Signboard', 'signage', 'The hanging bookseller sign reads TALES instead of FOLIO.'),
  A('attic-window', 246, 118, 28, 'Attic Reading Lamp', 'lighting', 'The warm golden lamp inside the attic window has gone dark.'),
  A('awning-crest', 108, 250, 28, 'Bookshop Awning Crest', 'architecture', 'A golden nautical seal appears on the striped bookshop awning.'),
  A('quay-lamp', 376, 288, 28, 'Harbor Post Lantern', 'lighting', 'The iron harbor post lamp by the seawall is snuffed out.'),
  A('bookcart-vase', 176, 352, 28, 'Bookcart Ceramic Jug', 'chromatic', 'The glazed ceramic jug on the outdoor bookcart shifts from terracotta to teal.'),
  A('pier-cat', 298, 376, 28, 'Harbor Pier Cat', 'reflection', 'The ginger cat watching the tide from the quay faces the opposite way.'),
  A('harbor-sloop', 470, 478, 30, 'Moored Harbor Sloop', 'chromatic', 'The moored coastal sailboat swaps its gold sail for crimson.'),
  A('wooden-dory', 188, 506, 30, 'Harbor Wooden Dory', 'reflection', 'The wooden rowboat moored along the pier points left instead of right.'),
  A('hydrangea-pot', 72, 392, 28, 'Quay Hydrangea Pot', 'chromatic', 'The seaside hydrangea planter blooms coral rose instead of sky blue.'),
  A('window-globe', 268, 322, 26, 'Window Brass Globe', 'chromatic', 'The display globe in the bookshop window shifts from turquoise to gold.'),
  A('bollard-gull', 454, 372, 26, 'Bollard Harbor Gull', 'reflection', 'The white seagull perched on the harbor bollard faces left instead of right.'),
  A('channel-buoy', 334, 496, 28, 'Floating Channel Buoy', 'chromatic', 'The floating harbor bell buoy changes from crimson red to bright amber.'),
];

export const plateHarborBookshop = {
  id: 'harborbookshop',
  index: 4,
  set: 'Set II',
  title: 'Coral Harbor Bookshop Quay',
  subtitle: 'Cliffside Lighthouse & Bookseller Alley · Golden Hour',
  difficulty: 'Journeyman',
  curatedCount: 12,
  timeLimitSec: 125,
  seed: 404,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    pSky(ctx, 0, 0, w, 400, {
      top: '#44659e', mid: '#df8876', bot: '#f7d2a1',
      sun: { x: 404, y: 186, r: 155, discR: 22 },
      clouds: 'rgba(255,240,224,0.72)', cloudShade: 'rgba(130,86,98,0.22)',
      ridges: [
        { yMin: 0.64, amp: 0.14, top: 'rgba(72,94,132,0.58)', bot: 'rgba(42,60,92,0.8)', phase: 0.6 },
        { yMin: 0.74, amp: 0.1, top: '#4a5568', bot: '#283142', phase: 2.4 },
      ],
      seed: 404,
    });

    const gulls = [[358, 76], [394, 86]];
    if (diff('harbor-gulls')) gulls.push([376, 96]);
    pBirds(ctx, gulls, '#1e293b');

    // Dramatic Rocky Headland Cliff + Striped Lighthouse (right)
    const cg = ctx.createLinearGradient(440, 270, 560, 380);
    cg.addColorStop(0, '#5a6373'); cg.addColorStop(1, '#2a3140');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.moveTo(418, 376); ctx.quadraticCurveTo(464, 276, 520, 276); ctx.lineTo(600, 286); ctx.lineTo(600, 376); ctx.closePath(); ctx.fill();
    // Lighthouse Tower
    const lg = ctx.createLinearGradient(486, 128, 522, 128);
    lg.addColorStop(0, '#fffaf0'); lg.addColorStop(0.65, '#e5dcc8'); lg.addColorStop(1, '#9c9282');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.moveTo(486, 288); ctx.lineTo(494, 126); ctx.lineTo(514, 126); ctx.lineTo(522, 288); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b91c1c'; ctx.fillRect(491, 174, 26, 24); ctx.fillRect(489, 228, 30, 24);
    ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.moveTo(489, 106); ctx.lineTo(504, 88); ctx.lineTo(519, 106); ctx.closePath(); ctx.fill();
    // Volumetric Lighthouse Beacon (Anomaly 1)
    const bCol = diff('lighthouse-beam') ? '#10b981' : '#fde047';
    pGlow(ctx, 504, 114, 34, bCol, 'rgba(0,0,0,0)', true);
    ctx.fillStyle = bCol; ctx.fillRect(495, 106, 18, 18);

    // Coastal Stone Bookshop Facade (left)
    pWall(ctx, 0, 66, 326, 314, '#f0e0bf', '#bfa47e', 410, 12);
    pRoof(ctx, 0, 40, 336, 30, '#a83c2b', '#661f14', 8);

    pClock(ctx, 112, 108, 23, diff('bookshop-clock') ? 45 : 300, diff('bookshop-clock') ? 180 : 30);
    pWin(ctx, 216, 86, 60, 64, {
      frame: '#3b2416', sill: '#8c5a32', cols: 2, rows: 2,
      glowInner: diff('attic-window') ? '#334155' : '#fef08a',
      glowOuter: diff('attic-window') ? '#1e293b' : '#d97706',
      spill: diff('attic-window') ? null : 'rgba(251,191,36,0.28)',
    });

    // Bookshop Interior Display Windows + Brass Globe
    pBooks(ctx, 24, 254, 176, 124, 3, 405);
    pBooks(ctx, 214, 260, 96, 118, 3, 406);
    const gg = ctx.createRadialGradient(264, 318, 2, 268, 322, 12);
    gg.addColorStop(0, diff('window-globe') ? '#fef08a' : '#7dd3fc');
    gg.addColorStop(1, diff('window-globe') ? '#b45309' : '#0369a1');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(268, 322, 11.5, 0, Math.PI * 2); ctx.fill();

    // Striped Red Bookshop Awning + Crest + Signboard
    pAwning(ctx, 12, 222, 302, 28, '#b91c1c', '#faf3e0', 9);
    if (diff('awning-crest')) {
      ctx.save(); ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(108, 250, 10, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    pSign(ctx, 160, 190, 84, 24, diff('shop-sign') ? 'TALES' : 'FOLIO', '#1e3a5f', '#0f1c33', '#fde68a');

    // Stone Harbor Quay
    pWall(ctx, 0, 368, w, 62, '#c8b496', '#857058', 415, 4);
    pFoliage(ctx, 412, 356, 26, ['#1e4d40', '#2d6a4f', '#52b788'], 416);

    pLantern(ctx, 376, 288, 1.0, { post: true, postH: 64, lit: !diff('quay-lamp'), body: '#fde047' });
    pTable(ctx, 124, 362, 106, 46, { top: '#8c5a32', cloth: '#fef3c7' });
    pVase(ctx, 176, 352, 0.9, diff('bookcart-vase') ? '#2dd4bf' : '#e07a5f', diff('bookcart-vase') ? '#0f766e' : '#8c3b1e');
    pPot(ctx, 72, 396, 0.94, ['#c96238', '#7c2d12'], ['#1b4332', '#2d6a4f', '#52b788'], 418, diff('hydrangea-pot') ? '#fb7185' : '#38bdf8');
    pCreature(ctx, 298, 376, 'cat', '#f49a4c', '#9c4215', diff('pier-cat'), 1.12);

    // Harbor Bollard + Gull
    ctx.fillStyle = '#334155'; ctx.fillRect(446, 376, 16, 24);
    pCreature(ctx, 454, 372, 'bird', '#ffffff', '#cbd5e1', diff('bollard-gull'), 1.05);

    // Shimmering Golden-Hour Harbor Sea
    pWater(ctx, 0, 428, w, 152, {
      deep: '#124e66', mid: '#1a6e85', shallow: '#2a8fa3', shimmer: 'rgba(254,240,138,0.42)', seed: 422,
      reflections: [
        [376, 'rgba(253,224,71,0.34)', 22], [404, 'rgba(253,224,140,0.36)', 48],
        [504, 'rgba(251,191,36,0.3)', 22],
      ],
    });

    pBoat(ctx, 470, 496, 1.14, { hull: '#5c341d', sail: diff('harbor-sloop') ? '#dc2626' : '#facc15', flag: '#fef3c7' });
    pBoat(ctx, 188, 506, 1.0, { hull: '#7c4d2d', flip: diff('wooden-dory') });
    ctx.save(); ctx.translate(334, 496);
    const bg = ctx.createLinearGradient(-12, -14, 12, 8);
    bg.addColorStop(0, diff('channel-buoy') ? '#fde047' : '#f87171');
    bg.addColorStop(1, diff('channel-buoy') ? '#b45309' : '#991b1b');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-12, 8); ctx.lineTo(0, -15); ctx.lineTo(12, 8); ctx.closePath(); ctx.fill();
    ctx.restore();

    pShaft(ctx, 340, 120, 120, 210, 460, 180, 'rgba(255,232,175,0.14)');
    pDust(ctx, 60, 100, 480, 320, 18, '#fef3c7', 440);
    pFinish(ctx, w, h, this.seed, 0.15);
  },
};
