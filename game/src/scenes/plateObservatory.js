// Plate VII: Alchemist's Star Observatory (Set IV · Master · Curated 15 / Pool 15 · 140s)
import {
  A, drawArchedWindow, drawBookshelf, drawChandelier, drawClock, drawCreature, drawFramedArt,
  drawGear, drawLantern, drawPotionRow, drawRoomShell, drawSignboard, drawTable,
  drawVase, drawVignettePaper,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('ringed-planet', 300, 102, 28, 'Dome Slit Planet', 'chromatic', 'The ringed gas giant visible through the dome shifts from amber gold to cyan.'),
  A('astro-clock', 102, 92, 28, 'Zodiac Brass Clock', 'signage', 'The observatory wall clock reads 3:15 instead of 11:05.'),
  A('east-chandelier', 492, 84, 28, 'Copper Star Chandelier', 'lighting', 'Only two candles burn on the east copper chandelier instead of three.'),
  A('planet-chart', 102, 204, 28, 'Framed Planetary Map', 'chromatic', 'The framed planetary chart swaps its amber orb for crimson.'),
  A('wall-gears', 496, 196, 28, 'Dome Drive Cogwheels', 'count', 'Three brass dome drive gears interlock on the right wall instead of two.'),
  A('sill-owl', 214, 256, 28, 'Observatory Owl', 'reflection', 'The perched astronomer owl shifts its eyes from amber to glacier blue.'),
  A('observatory-sign', 396, 274, 28, 'Copper Guild Plaque', 'signage', 'The observatory brass plaque reads NOVA instead of ASTRA.'),
  A('alembic-vials', 108, 368, 28, 'Luminescent Elixir Vials', 'count', 'Four glowing elixir flasks stand on the west table instead of three.'),
  A('telescope-lens', 344, 356, 30, 'Brass Refractor Lens', 'lighting', 'The giant brass telescope objective lens glows emerald instead of sapphire.'),
  A('desk-lantern', 496, 356, 28, 'Star-Chart Desk Lamp', 'lighting', 'The brass star-chart desk lamp on the right is extinguished.'),
  A('crystal-urn', 198, 382, 26, 'Alchemist Crystal Urn', 'chromatic', 'The glazed alchemist vessel changes from amethyst purple to ruby red.'),
  A('floor-cat', 124, 496, 28, 'Astrologer Familiar Cat', 'reflection', 'The dark familiar cat on the zodiac rug faces the opposite direction.'),
  A('zodiac-star', 300, 504, 28, 'Compass Rose Medallion', 'chromatic', 'The inlaid floor compass star shifts from gold to violet.'),
  A('floor-gear', 486, 498, 28, 'Astrolabe Floor Ring', 'architecture', 'The spare brass astrolabe wheel on the floor shifts from gold to turquoise.'),
  A('dome-lantern', 396, 112, 28, 'Dome Arch Sconce', 'lighting', 'The suspended dome arch lantern shifts from warm gold to cyan.'),
];

export const plateObservatory = {
  id: 'observatory',
  index: 7,
  set: 'Set IV',
  title: "Alchemist's Star Observatory",
  subtitle: 'Copper Dome Celestial Study · Starlight',
  difficulty: 'Master',
  curatedCount: 15,
  timeLimitSec: 140,
  seed: 707,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    drawRoomShell(ctx, w, h, {
      ceilH: 42, floorY: 396, wallTop: '#1d1638', wallBot: '#2d2252', wallPattern: 'brick',
      brickCol: 'rgba(255,230,170,0.08)', wainscot: '#3a251c', wainscotH: 84, trim: '#c88446',
      ceilCol: '#140e26', floorTop: '#4a3022', floorBot: '#291911',
      rug: { x: 146, y: 446, w: 308, h: 112, col: '#2e1a4d', border: '#d4a64a' },
    });

    // Grand Open Dome Arch looking into deep space (Anomaly 1: Ringed Planet)
    drawArchedWindow(ctx, 186, 48, 228, 214, {
      frame: '#8c5228', sill: '#5c3820', cols: 2, rows: 3,
      sky: { top: '#09071a', mid: '#17113b', bot: '#291d5c', stars: 64, seed: 707 },
      beam: 'rgba(167,139,250,0.14)',
    });
    // Ringed Gas Giant inside dome window
    ctx.save(); ctx.translate(300, 102);
    ctx.fillStyle = diff('ringed-planet') ? '#38bdf8' : '#f59e0b'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(0, 0, 26, 7, -0.28, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    // Bookshelves flanking walls
    drawBookshelf(ctx, 24, 256, 134, 140, { wood: '#4a2b18', rows: 3, seed: 708 });
    drawBookshelf(ctx, 442, 256, 134, 140, { wood: '#4a2b18', rows: 3, seed: 709 });

    // Anomaly 2: Zodiac Clock + Anomaly 3: Chandelier + Anomaly 15: Dome Arch Sconce
    drawClock(ctx, 102, 92, 24, diff('astro-clock') ? 95 : 330, diff('astro-clock') ? 90 : 30, { rim: '#c88446' });
    drawChandelier(ctx, 492, 84, 52, 3, diff('east-chandelier') ? 2 : 3, { metal: '#c88446' });
    drawLantern(ctx, 396, 112, 0.9, {
      chain: true, round: true, lit: true,
      body: diff('dome-lantern') ? '#38bdf8' : '#fde047',
      glow: diff('dome-lantern') ? 'rgba(56,189,248,0.7)' : 'rgba(253,224,71,0.7)',
    });

    // Anomaly 4: Framed Planet Map + Anomaly 5: Dome Gears
    drawFramedArt(ctx, 74, 174, 56, 60, 'planet', { accent: diff('planet-chart') ? '#ef4444' : '#f59e0b' });
    drawGear(ctx, 486, 200, 18, 10, '#c88446');
    drawGear(ctx, 514, 190, 12, 8, '#d4a64a');
    if (diff('wall-gears')) drawGear(ctx, 494, 174, 10, 8, '#fde047');

    // Anomaly 6: Owl + Anomaly 7: Plaque
    drawCreature(ctx, 214, 256, 'owl', '#6b4f3a', diff('sill-owl'), 1.05);
    drawSignboard(ctx, 358, 262, 76, 24, diff('observatory-sign') ? 'NOVA' : 'ASTRA', '#1d1638', '#fde68a');

    // West Alchemist Table + Anomaly 8 (Elixirs) + Anomaly 11 (Crystal Urn)
    drawTable(ctx, 54, 386, 184, 62, { top: '#5c341d', cloth: '#3b1f5e' });
    const elixirs = ['#38bdf8', '#a855f7', '#f59e0b'];
    if (diff('alembic-vials')) elixirs.push('#22c55e');
    drawPotionRow(ctx, 88, 374, elixirs);
    drawVase(ctx, 198, 376, 0.88, diff('crystal-urn') ? '#dc2626' : '#9333ea', '#fde68a');

    // Central Giant Brass Refractor Telescope (Anomaly 9: Objective Lens)
    ctx.save(); ctx.translate(304, 376);
    ctx.strokeStyle = '#3b2416'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(-28, 62); ctx.moveTo(0, 10); ctx.lineTo(28, 62); ctx.moveTo(0, 10); ctx.lineTo(0, 64); ctx.stroke();
    ctx.rotate(-0.45);
    ctx.fillStyle = '#c88446'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.6;
    ctx.fillRect(-48, -12, 96, 24); ctx.strokeRect(-48, -12, 96, 24);
    ctx.fillStyle = '#eab308'; ctx.fillRect(28, -15, 18, 30); ctx.strokeRect(28, -15, 18, 30);
    const lCol = diff('telescope-lens') ? '#10b981' : '#38bdf8';
    ctx.fillStyle = lCol; ctx.beginPath(); ctx.ellipse(46, 0, 6, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // East Star-Chart Table + Anomaly 10 (Lamp)
    drawTable(ctx, 412, 386, 146, 62, { top: '#5c341d', cloth: '#1e3a5f' });
    drawLantern(ctx, 496, 356, 0.95, { lit: !diff('desk-lantern'), body: '#fbbf24', cap: '#9a3412' });

    // Foreground Rug: Anomaly 12 (Cat) + Anomaly 13 (Zodiac Star) + Anomaly 14 (Astrolabe)
    drawCreature(ctx, 124, 496, 'cat', '#312e81', diff('floor-cat'), 1.15);
    ctx.save(); ctx.translate(300, 504);
    ctx.fillStyle = diff('zodiac-star') ? '#a855f7' : '#facc15'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, r = i % 2 === 0 ? 18 : 7;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    drawGear(ctx, 486, 498, 18, 10, diff('floor-gear') ? '#14b8a6' : '#eab308');

    drawVignettePaper(ctx, w, h, this.seed, 0.2);
  },
};
