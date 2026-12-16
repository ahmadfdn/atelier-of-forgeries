// Plate V: Grand Orient Alpine Viaduct & Snow Station (Set III · Inspector · Curated 14 / Pool 15 · 130s)
import {
  A, pWin, pFinish, pDust, pFoliage, pGlow, pAwning, pClock, pCreature,
  pLantern, pSign, pSky, pVase, pShadow, pWall, pRoof,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('alpine-moon', 96, 82, 28, 'Alpine Twilight Moon', 'reflection', 'The winter crescent moon above the snow peaks turns into a full orb.'),
  A('station-clock', 298, 178, 28, 'Station Chalet Clock', 'signage', 'The timber Alpine station clock reads 7:20 instead of 10:10.'),
  A('signal-light', 524, 214, 28, 'Track Signal Lamp', 'lighting', 'The railway departure signal shifts from emerald green to ruby red.'),
  A('chalet-window', 108, 232, 28, 'Ticket Hall Window', 'lighting', 'The warm golden ticket hall window has gone dark.'),
  A('station-sign', 298, 256, 28, 'Alpine Station Plaque', 'signage', 'The brass station nameplate reads ZERMATT instead of ORIENT.'),
  A('canopy-lantern-l', 186, 274, 28, 'West Platform Lamp', 'lighting', 'The west hanging station platform lantern is extinguished.'),
  A('canopy-lantern-r', 416, 274, 28, 'East Platform Lamp', 'lighting', 'The east platform lamp glows cyan blue instead of warm amber.'),
  A('snowy-owl', 462, 166, 28, 'Pine Ridge Snowy Owl', 'reflection', 'The snowy owl perched on the chalet eaves shifts its eye tint.'),
  A('engine-headlamp', 124, 376, 28, 'Express Brass Headlamp', 'lighting', 'The steam locomotive headlamp glows emerald instead of warm gold.'),
  A('carriage-win-1', 256, 368, 28, 'First-Class Cabin Lamp', 'lighting', 'The center express carriage window is darkened.'),
  A('carriage-crest', 376, 396, 28, 'Orient Coach Crest', 'chromatic', 'The gilded coach emblem shifts from gold to turquoise.'),
  A('luggage-trunk', 162, 488, 28, 'Platform Steamer Trunk', 'chromatic', 'The leather luggage trunk on the snowy platform shifts from crimson to teal.'),
  A('platform-cat', 318, 496, 28, 'Station Tuxedo Cat', 'reflection', 'The tuxedo station cat sitting on the snowy cobbles faces the opposite way.'),
  A('platform-urn', 476, 488, 28, 'Platform Brass Brazier', 'chromatic', 'The station charcoal brazier pot shifts from copper red to cobalt blue.'),
  A('steam-plume', 186, 152, 28, 'Locomotive Steam Puff', 'count', 'An extra drifting white steam puff rises above the chalet roof.'),
];

export const plateAlpineExpress = {
  id: 'alpineexpress',
  index: 5,
  set: 'Set III',
  title: 'Grand Orient Alpine Station',
  subtitle: 'Snowy Viaduct & Express Platform · Twilight',
  difficulty: 'Inspector',
  curatedCount: 14,
  timeLimitSec: 130,
  seed: 505,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    // Crisp Cobalt Alpine Twilight Sky with Snow-Capped Peaks & Aurora Tint
    pSky(ctx, 0, 0, w, 340, {
      top: '#0c1836', mid: '#1e3a66', bot: '#7fa8d4',
      nebula: 'rgba(52,211,153,0.16)', nebula2: 'rgba(96,165,250,0.14)',
      stars: 46, moon: { x: 96, y: 82, r: 17, crescent: !diff('alpine-moon') },
      clouds: 'rgba(203,213,225,0.28)', cloudShade: 'rgba(20,34,64,0.26)',
      ridges: [
        { yMin: 0.34, amp: 0.24, top: '#334e73', bot: '#1e3352', phase: 0.4, snow: 'rgba(241,245,249,0.75)' },
        { yMin: 0.54, amp: 0.16, top: '#1e3a5f', bot: '#12243d', phase: 2.1, snow: 'rgba(226,232,240,0.62)' },
      ],
      seed: 505,
    });

    // Snow-Laden Alpine Pine Groves framing both sides
    pFoliage(ctx, 48, 250, 56, ['#0f2924', '#1d473e', '#e2e8f0'], 511);
    pFoliage(ctx, 554, 240, 58, ['#0f2924', '#1d473e', '#e2e8f0'], 512);

    // Timber Alpine Chalet Station Building (back-center)
    pWall(ctx, 64, 186, 404, 164, '#6e472d', '#3b2314', 514, 8);
    pRoof(ctx, 48, 138, 436, 54, '#e2e8f0', '#94a3b8', 14);
    pAwning(ctx, 148, 250, 300, 24, '#991b1b', '#f8fafc', 9);

    // Drifting White Steam Plumes from Locomotive (Anomaly 15: extra puff)
    ctx.save(); ctx.fillStyle = 'rgba(241,245,249,0.72)';
    for (const [sx, sy, sr] of [[126, 286, 16], [148, 244, 20], [164, 198, 22]]) {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    }
    if (diff('steam-plume')) { ctx.beginPath(); ctx.arc(186, 152, 18, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();

    // Chalet Details: Clock, Ticket Window, Sign, Owls, Platform Lamps
    pClock(ctx, 298, 178, 24, diff('station-clock') ? 220 : 300, diff('station-clock') ? 120 : 60, { glow: 'rgba(253,224,71,0.3)' });
    pWin(ctx, 84, 204, 48, 60, {
      frame: '#2b1810', sill: '#94a3b8', cols: 2, rows: 2,
      glowInner: diff('chalet-window') ? '#1e293b' : '#fef08a',
      glowOuter: diff('chalet-window') ? '#0f172a' : '#d97706',
      spill: diff('chalet-window') ? null : 'rgba(251,191,36,0.28)',
    });
    pSign(ctx, 256, 244, 84, 24, diff('station-sign') ? 'ZERMATT' : 'ORIENT', '#2b1810', '#140b07', '#fde68a');
    pLantern(ctx, 186, 274, 0.92, { chain: true, lit: !diff('canopy-lantern-l'), body: '#fde047' });
    pLantern(ctx, 416, 274, 0.92, {
      chain: true, lit: true,
      body: diff('canopy-lantern-r') ? '#38bdf8' : '#fde047',
      glow: diff('canopy-lantern-r') ? 'rgba(56,189,248,0.75)' : 'rgba(253,224,71,0.75)',
    });
    pCreature(ctx, 462, 166, 'owl', '#f8fafc', '#94a3b8', diff('snowy-owl'), 1.05);

    // Railway Signal Post (right) + Anomaly 3
    ctx.fillStyle = '#334155'; ctx.fillRect(520, 214, 8, 152);
    const sigCol = diff('signal-light') ? '#ef4444' : '#10b981';
    pGlow(ctx, 524, 214, 26, sigCol, 'rgba(0,0,0,0)', true);
    ctx.fillStyle = sigCol; ctx.beginPath(); ctx.arc(524, 214, 9, 0, Math.PI * 2); ctx.fill();

    // Gleaming Crimson & Brass Grand Orient Steam Express Train (y=320..428)
    pShadow(ctx, 320, 434, 250, 14, 0.45);
    const bodyG = ctx.createLinearGradient(0, 324, 0, 424);
    bodyG.addColorStop(0, '#b91c1c'); bodyG.addColorStop(0.65, '#7f1d1d'); bodyG.addColorStop(1, '#3b0c0c');
    ctx.fillStyle = bodyG; ctx.fillRect(108, 328, 444, 96);
    // Brass stripe & dark boiler front
    ctx.fillStyle = '#d4a64a'; ctx.fillRect(108, 392, 444, 7);
    const engG = ctx.createLinearGradient(88, 332, 178, 424);
    engG.addColorStop(0, '#334155'); engG.addColorStop(1, '#0f172a');
    ctx.fillStyle = engG; ctx.fillRect(92, 336, 90, 88);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(114, 304, 20, 34); // funnel
    // Steel wheels
    for (let wx = 122; wx <= 522; wx += 48) {
      ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(wx, 426, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(wx, 426, 5, 0, Math.PI * 2); ctx.fill();
    }
    // Anomaly 9: Express Headlamp
    const hlCol = diff('engine-headlamp') ? '#10b981' : '#fef08a';
    pGlow(ctx, 124, 376, 30, hlCol, 'rgba(0,0,0,0)', true);
    ctx.fillStyle = hlCol; ctx.beginPath(); ctx.arc(124, 376, 10, 0, Math.PI * 2); ctx.fill();

    // Glowing Passenger Carriage Windows (Anomaly 10: center window dark)
    for (const [cx, isDiff] of [[206, false], [256, true], [306, false], [434, false], [492, false]]) {
      const dark = isDiff && diff('carriage-win-1');
      pWin(ctx, cx - 18, 344, 36, 42, {
        rect: true, frame: '#d4a64a', sill: false, cols: 1, rows: 1,
        glowInner: dark ? '#1e293b' : '#fef08a', glowOuter: dark ? '#0f172a' : '#d97706',
        spill: dark ? null : 'rgba(251,191,36,0.22)',
      });
    }
    // Anomaly 11: Orient Coach Crest
    ctx.save(); ctx.translate(376, 396);
    ctx.fillStyle = diff('carriage-crest') ? '#14b8a6' : '#fde047';
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore();

    // Snow-Dusted Cobblestone Platform Foreground (y=436..580)
    const pfG = ctx.createLinearGradient(0, 436, 0, h);
    pfG.addColorStop(0, '#cbd5e1'); pfG.addColorStop(0.55, '#94a3b8'); pfG.addColorStop(1, '#475569');
    ctx.fillStyle = pfG; ctx.fillRect(0, 436, w, h - 436);
    ctx.fillStyle = '#475569'; ctx.fillRect(0, 432, w, 6);

    // Anomaly 12: Steamer Trunk + Anomaly 13: Cat + Anomaly 14: Brazier Urn
    pShadow(ctx, 162, 506, 28, 7, 0.34);
    const trG = ctx.createLinearGradient(138, 468, 186, 504);
    trG.addColorStop(0, diff('luggage-trunk') ? '#2dd4bf' : '#dc2626');
    trG.addColorStop(1, diff('luggage-trunk') ? '#115e59' : '#7f1d1d');
    ctx.fillStyle = trG; ctx.fillRect(138, 470, 48, 34);
    ctx.fillStyle = '#eab308'; ctx.fillRect(148, 470, 5, 34); ctx.fillRect(172, 470, 5, 34);

    pCreature(ctx, 318, 496, 'cat', '#475569', '#0f172a', diff('platform-cat'), 1.18);
    pVase(ctx, 476, 488, 1.05, diff('platform-urn') ? '#60a5fa' : '#f87171', diff('platform-urn') ? '#1e3a8a' : '#991b1b');

    pDust(ctx, 40, 40, 520, 480, 32, '#f8fafc', 540);
    pFinish(ctx, w, h, this.seed, 0.2);
  },
};
