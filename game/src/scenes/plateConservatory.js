// Plate I: Grand Victorian Botanical Atrium (Set I · Apprentice · Curated 10 / Pool 15 · 115s)
import {
  A, pWin, pFinish, pDust, pFoliage, pGlow, pShaft, pAwning, pBirds, pBooks,
  pClock, pCreature, pFountain, pLantern, pPot, pSign, pSky, pTable, pVase, pShadow, pWall,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('dome-swallows', 300, 74, 28, 'Atrium Swallows', 'count', 'Three swallows glide above the sunlit glass dome instead of two.'),
  A('gable-clock', 488, 96, 28, 'Botanical Brass Clock', 'signage', 'The atrium wall clock reads 4:15 instead of 10:10.'),
  A('hanging-lantern', 102, 118, 28, 'West Hanging Lantern', 'lighting', 'The hanging iron lantern beneath the west arch is snuffed out.'),
  A('glass-butterfly', 206, 186, 26, 'Morpho Glass Butterfly', 'chromatic', 'The hovering conservatory butterfly shifts from azure to crimson.'),
  A('arch-lantern-e', 488, 206, 28, 'East Herbarium Sconce', 'lighting', 'The east iron wall lantern shifts from warm gold to emerald glow.'),
  A('herbarium-sign', 512, 304, 28, 'Herbarium Brass Plaque', 'signage', 'The gilded herbarium plaque reads VERDE instead of FLORA.'),
  A('koi-fountain', 300, 412, 32, 'Marble Basin Koi', 'count', 'Three golden koi swim inside the central marble fountain instead of two.'),
  A('potting-vase', 112, 382, 28, 'Glazed Ceramic Urn', 'chromatic', 'The sunlit terracotta urn on the potting bench shifts to cobalt blue.'),
  A('ginger-cat', 474, 494, 28, 'Sleeping Ginger Cat', 'reflection', 'The napping ginger cat on the warm flagstones faces the opposite way.'),
  A('citrus-plant', 84, 504, 28, 'Blooming Citrus Tree', 'chromatic', 'The foreground potted citrus bears scarlet blossoms instead of golden fruit.'),
  A('sill-finch', 386, 254, 26, 'Atrium Arch Finch', 'reflection', 'The perched songbird on the stone balustrade faces left instead of right.'),
  A('bench-vessel', 184, 396, 26, 'Potting Bench Lantern', 'architecture', 'A miniature brass lantern replaces the jade glaze jug on the bench.'),
  A('east-pot', 530, 418, 28, 'East Palm Planter', 'chromatic', 'The east terracotta palm pot switches to glazed teal.'),
  A('floor-medallion', 300, 520, 28, 'Atrium Mosaic Seal', 'architecture', 'The inlaid garden mosaic changes from gold sunburst to ruby diamond.'),
  A('canopy-bloom', 176, 86, 28, 'Hanging Fern Basket', 'chromatic', 'The suspended orchid basket blooms golden amber instead of rose pink.'),
];

export const plateConservatory = {
  id: 'conservatory',
  index: 1,
  set: 'Set I',
  title: 'Grand Victorian Botanical Hall',
  subtitle: 'Vaulted Glasshouse Atrium · Morning',
  difficulty: 'Apprentice',
  curatedCount: 10,
  timeLimitSec: 115,
  seed: 101,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    // Luminous morning sky behind vaulted glass dome
    pSky(ctx, 0, 0, w, 330, {
      top: '#89c4cf', mid: '#dfeedb', bot: '#f7e9c7',
      sun: { x: 148, y: 74, r: 165, discR: 20 },
      clouds: 'rgba(255,253,245,0.78)', cloudShade: 'rgba(116,158,156,0.22)',
      ridges: [{ yMin: 0.56, amp: 0.16, top: 'rgba(92,146,122,0.52)', bot: 'rgba(64,114,92,0.72)', phase: 1.1 }],
      seed: 101,
    });

    // Sweeping Victorian Glass-and-Iron Vaulted Dome Ribs
    ctx.save();
    ctx.strokeStyle = 'rgba(42,84,72,0.55)'; ctx.lineWidth = 4;
    for (const r of [295, 220, 145]) {
      ctx.beginPath(); ctx.arc(w * 0.5, 295, r, Math.PI, 0); ctx.stroke();
    }
    ctx.lineWidth = 2.4;
    for (let i = 1; i <= 7; i++) {
      const a = Math.PI + (i * Math.PI) / 8;
      ctx.beginPath(); ctx.moveTo(w * 0.5, 295); ctx.lineTo(w * 0.5 + Math.cos(a) * 320, 295 + Math.sin(a) * 320); ctx.stroke();
    }
    ctx.restore();

    // Lush flanking botanical tree canopies framing the atrium walls
    pFoliage(ctx, 36, 220, 68, ['#14362a', '#265c47', '#52a373'], 111);
    pFoliage(ctx, 566, 210, 66, ['#14362a', '#265c47', '#4e9b6c'], 112);

    // Stone atrium pilasters & back garden balustrade
    pWall(ctx, 0, 272, w, 108, '#537b6b', '#335246', 102, 5);
    pWall(ctx, 0, 0, 38, 380, '#3e6355', '#243f35', 103, 12);
    pWall(ctx, w - 38, 0, 38, 380, '#3e6355', '#243f35', 104, 12);

    // Arched central greenhouse pavilion backdrop
    pWin(ctx, 188, 126, 224, 178, {
      frame: '#2a5447', sill: '#b89468', cols: 4, rows: 3, surround: 'rgba(24,52,44,0.65)',
      sky: { top: '#b8e0e4', mid: '#f4ecd2', bot: '#d5e5c1', clouds: 'rgba(255,253,245,0.65)', ridges: [{ yMin: 0.62, amp: 0.14, top: 'rgba(72,124,96,0.6)', phase: 2 }], seed: 109 },
    });

    // Volumetric golden sunbeams streaming diagonally onto the marble fountain
    pShaft(ctx, 120, 40, 110, 240, 440, 170, 'rgba(255,248,200,0.2)');
    pShaft(ctx, 250, 50, 95, 365, 450, 145, 'rgba(255,248,200,0.16)');

    // Receding 1-point perspective warm travertine courtyard floor
    const fg = ctx.createLinearGradient(0, 366, 0, h);
    fg.addColorStop(0, '#d8c29d'); fg.addColorStop(0.55, '#c8ac80'); fg.addColorStop(1, '#a6875c');
    ctx.fillStyle = fg; ctx.fillRect(0, 366, w, h - 366);
    ctx.save(); ctx.strokeStyle = 'rgba(78,52,32,0.22)'; ctx.lineWidth = 1.2;
    for (let y = 382; y < h; y += 26) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    for (let i = -3; i <= 9; i++) {
      const tx = (w * i) / 6;
      ctx.beginPath(); ctx.moveTo(tx, 366); ctx.lineTo(w * 0.5 + (tx - w * 0.5) * 1.9, h); ctx.stroke();
    }
    ctx.restore();

    // Woven Emerald Botanical Runner Rug
    pShadow(ctx, 300, 520, 152, 46, 0.3);
    const rg = ctx.createLinearGradient(160, 476, 440, 560);
    rg.addColorStop(0, '#2d6a56'); rg.addColorStop(1, '#1a4235');
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.moveTo(176, 478); ctx.lineTo(424, 478); ctx.lineTo(448, 560); ctx.lineTo(152, 560); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(234,179,8,0.65)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(188, 486); ctx.lineTo(412, 486); ctx.lineTo(432, 552); ctx.lineTo(168, 552); ctx.closePath(); ctx.stroke();

    // Herbarium book nook & awning on right
    pBooks(ctx, 446, 256, 128, 128, 3, 105);
    pAwning(ctx, 442, 240, 136, 24, '#c45b33', '#f7eed8', 6);

    // Anomalies 1-15 (tightly bounded, painterly shaded)
    const birds = [[284, 72], [314, 68]];
    if (diff('dome-swallows')) birds.push([300, 84]);
    pBirds(ctx, birds, '#234a3e');

    pClock(ctx, 488, 96, 24, diff('gable-clock') ? 125 : 300, diff('gable-clock') ? 90 : 60);
    pLantern(ctx, 102, 118, 1.0, { chain: true, lit: !diff('hanging-lantern'), body: '#fde047', cap: '#1e3e34' });
    pPot(ctx, 176, 98, 0.72, ['#a4512b', '#7c3619', '#4a1d0b'], ['#1b4332', '#2d6a4f', '#52b788'], 115, diff('canopy-bloom') ? '#f59e0b' : '#f472b6');
    pCreature(ctx, 206, 186, 'butterfly', diff('glass-butterfly') ? '#fb7185' : '#38bdf8', diff('glass-butterfly') ? '#9f1239' : '#0369a1', false, 1.3);
    pLantern(ctx, 488, 206, 0.92, {
      chain: true, lit: true,
      body: diff('arch-lantern-e') ? '#34d399' : '#fde047',
      glow: diff('arch-lantern-e') ? 'rgba(52,211,153,0.72)' : 'rgba(253,224,71,0.72)',
    });
    pCreature(ctx, 386, 254, 'bird', '#f59e0b', '#92400e', diff('sill-finch'), 1.05);
    pSign(ctx, 476, 292, 72, 24, diff('herbarium-sign') ? 'VERDE' : 'FLORA', '#244d40', '#142e26', '#fde68a');

    // Left Potting Workbench + Urn + Bench Vessel
    pTable(ctx, 50, 404, 168, 72, { top: '#9c6644', edge: '#523219', cloth: '#f5ebd2' });
    pVase(ctx, 112, 384, 1.12, diff('potting-vase') ? '#60a5fa' : '#e07a5f', diff('potting-vase') ? '#1e3a8a' : '#8c3b1e', [[-7, -25, '#f43f5e'], [6, -27, '#facc15'], [0, -31, '#fb7185']]);
    pPot(ctx, 62, 388, 0.65, ['#c96238', '#8c3b1e'], ['#1b4332', '#2d6a4f', '#52b788'], 121);
    if (diff('bench-vessel')) pLantern(ctx, 184, 396, 0.72, { lit: true, body: '#facc15', cap: '#3b2416' });
    else pVase(ctx, 184, 396, 0.74, '#2dd4bf', '#115e59');

    // Central Tiered Marble Koi Fountain
    pFountain(ctx, 300, 412, 152, 98, diff('koi-fountain') ? 3 : 2);

    // Floor Mosaic Medallion
    ctx.save(); ctx.translate(300, 520);
    const mg = ctx.createRadialGradient(0, 0, 2, 0, 0, 18);
    mg.addColorStop(0, diff('floor-medallion') ? '#fb7185' : '#fef08a');
    mg.addColorStop(1, diff('floor-medallion') ? '#9f1239' : '#b45309');
    ctx.fillStyle = mg;
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(19, 0); ctx.lineTo(0, 14); ctx.lineTo(-19, 0); ctx.closePath(); ctx.fill();
    ctx.restore();

    // Foreground Planters & Ginger Cat
    pPot(ctx, 84, 512, 1.12, ['#d2693c', '#9a3e1c', '#4a1d0b'], ['#163b2d', '#2d6a4f', '#52b788'], 131, diff('citrus-plant') ? '#ef4444' : '#fbbf24');
    pPot(ctx, 530, 424, 1.0, diff('east-pot') ? ['#2dd4bf', '#0f766e', '#134e4a'] : ['#d2693c', '#9a3e1c', '#4a1d0b'], ['#163b2d', '#2d6a4f', '#40916c'], 132);
    pPot(ctx, 558, 514, 0.88, ['#c96238', '#8c3b1e'], ['#1b4332', '#40916c', '#74c69d'], 133, '#f472b6');
    pCreature(ctx, 474, 494, 'cat', '#f49a4c', '#9c4215', diff('ginger-cat'), 1.2);

    pDust(ctx, 80, 60, 440, 380, 28, '#fffbeb', 199);
    pGlow(ctx, 160, 90, 240, 'rgba(255,244,195,0.16)', 'rgba(0,0,0,0)', true);
    pFinish(ctx, w, h, this.seed, 0.16);
  },
};
