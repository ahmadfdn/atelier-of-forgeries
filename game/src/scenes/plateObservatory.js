// Plate VII: Celestial Copper Dome Observatory (Set IV · Master · Curated 15 / Pool 15 · 140s)
import {
  A, pFinish, pDust, pGlow, pShaft, pBooks, pClock, pCreature, pGear,
  pLantern, pSign, pSky, pTable, pVase, pShadow, pWall,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('ringed-planet', 300, 96, 28, 'Dome Slit Saturn', 'chromatic', 'The ringed planet framed in the open copper dome shifts from gold to cyan.'),
  A('zodiac-clock', 102, 114, 28, 'Zodiac Brass Clock', 'signage', 'The observatory wall clock reads 3:15 instead of 11:05.'),
  A('dome-sconce-e', 494, 114, 28, 'East Copper Sconce', 'lighting', 'The east suspended copper lantern has gone out.'),
  A('west-sconce', 184, 152, 28, 'Dome Arch Lantern', 'lighting', 'The west dome arch lantern glows cyan instead of warm gold.'),
  A('wall-gears', 492, 206, 28, 'Dome Drive Cogwheels', 'count', 'Three brass dome drive gears interlock on the right wall instead of two.'),
  A('sill-owl', 214, 262, 28, 'Astronomer Owl', 'reflection', 'The perched observatory owl shifts its eye tint from amber to glacier blue.'),
  A('astro-sign', 396, 272, 28, 'Copper Guild Plaque', 'signage', 'The observatory brass plaque reads NOVA instead of ASTRA.'),
  A('elixir-flasks', 108, 368, 28, 'Luminescent Elixirs', 'count', 'Four glowing alchemist flasks line the west table instead of three.'),
  A('telescope-lens', 346, 356, 30, 'Refractor Objective Lens', 'lighting', 'The giant brass refractor objective glows emerald instead of sapphire.'),
  A('desk-lamp', 496, 356, 28, 'Star-Chart Desk Lamp', 'lighting', 'The brass star-chart desk lamp on the right is extinguished.'),
  A('crystal-urn', 196, 382, 26, 'Alchemist Crystal Urn', 'chromatic', 'The glazed crystal vessel changes from amethyst purple to ruby red.'),
  A('familiar-cat', 124, 498, 28, 'Astrologer Familiar Cat', 'reflection', 'The midnight familiar cat on the zodiac rug faces the opposite direction.'),
  A('zodiac-star', 300, 504, 28, 'Inlaid Compass Star', 'chromatic', 'The inlaid floor compass rose shifts from gold to amethyst.'),
  A('astrolabe-wheel', 486, 498, 28, 'Astrolabe Floor Ring', 'architecture', 'The spare brass astrolabe wheel on the floorboards shifts to teal.'),
  A('orrery-orb', 102, 214, 28, 'Hanging Orrery Sun', 'chromatic', 'The miniature brass planetarium sun shifts from amber gold to crimson.'),
];

export const plateObservatory = {
  id: 'observatory',
  index: 7,
  set: 'Set IV',
  title: "Alchemist's Star Observatory",
  subtitle: 'Burnished Copper Rotunda Dome · Starlight',
  difficulty: 'Master',
  curatedCount: 15,
  timeLimitSec: 140,
  seed: 707,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    // Swirling Deep Cosmic Sky visible through the Curved Rotunda Dome Slit
    pSky(ctx, 0, 0, w, 300, {
      top: '#070516', mid: '#17113b', bot: '#2c1e5c',
      nebula: 'rgba(139,92,246,0.28)', nebula2: 'rgba(56,189,248,0.22)',
      stars: 84, seed: 707,
    });

    // Curved Burnished Copper Observatory Rotunda Walls framing the Open Slit
    const leftG = ctx.createLinearGradient(0, 0, 210, 390);
    leftG.addColorStop(0, '#4a2b1c'); leftG.addColorStop(0.5, '#2b1b3d'); leftG.addColorStop(1, '#1a122e');
    ctx.fillStyle = leftG;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(205, 0); ctx.quadraticCurveTo(156, 130, 178, 274); ctx.lineTo(0, 274); ctx.closePath(); ctx.fill();
    const rightG = ctx.createLinearGradient(w, 0, w - 210, 390);
    rightG.addColorStop(0, '#4a2b1c'); rightG.addColorStop(0.5, '#2b1b3d'); rightG.addColorStop(1, '#1a122e');
    ctx.fillStyle = rightG;
    ctx.beginPath(); ctx.moveTo(w, 0); ctx.lineTo(w - 205, 0); ctx.quadraticCurveTo(w - 156, 130, w - 178, 274); ctx.lineTo(w, 274); ctx.closePath(); ctx.fill();
    // Burnished Copper Dome Rim Trim
    ctx.strokeStyle = '#c88446'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(205, 0); ctx.quadraticCurveTo(156, 130, 178, 274);
    ctx.moveTo(w - 205, 0); ctx.quadraticCurveTo(w - 156, 130, w - 178, 274); ctx.stroke();

    // Anomaly 1: Ringed Gas Giant in Open Dome Slit
    ctx.save(); ctx.translate(300, 96);
    pGlow(ctx, 0, 0, 34, diff('ringed-planet') ? 'rgba(56,189,248,0.45)' : 'rgba(251,191,36,0.45)', 'rgba(0,0,0,0)', true);
    const pg = ctx.createRadialGradient(-5, -5, 2, 0, 0, 15);
    pg.addColorStop(0, diff('ringed-planet') ? '#bae6fd' : '#fef08a');
    pg.addColorStop(1, diff('ringed-planet') ? '#0284c7' : '#b45309');
    ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, 0, 14.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(0, 0, 27, 7, -0.28, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    // Starlight Shaft pouring through Dome Slit
    pShaft(ctx, 210, 40, 180, 160, 470, 280, 'rgba(167,139,250,0.14)');

    // Lower Rotunda Stone Gallery & Mezzanine Bookshelves
    pWall(ctx, 0, 268, w, 132, '#34244a', '#1b122b', 710, 6);
    pBooks(ctx, 22, 260, 136, 138, 3, 708);
    pBooks(ctx, 442, 260, 136, 138, 3, 709);

    // Polished Dark Hardwood Rotunda Floor + Zodiac Rug
    const flG = ctx.createLinearGradient(0, 396, 0, h);
    flG.addColorStop(0, '#4c3224'); flG.addColorStop(1, '#24160f');
    ctx.fillStyle = flG; ctx.fillRect(0, 396, w, h - 396);
    pShadow(ctx, 300, 504, 182, 58, 0.36);
    const rugG = ctx.createRadialGradient(300, 504, 24, 300, 504, 172);
    rugG.addColorStop(0, '#4c267a'); rugG.addColorStop(1, '#1f103b');
    ctx.fillStyle = rugG; ctx.beginPath(); ctx.ellipse(300, 504, 168, 54, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(234,179,8,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(300, 504, 154, 46, 0, 0, Math.PI * 2); ctx.stroke();

    // Clock, Lanterns, Gears, Orrery, Owl, Plaque
    pClock(ctx, 102, 114, 24, diff('zodiac-clock') ? 95 : 330, diff('zodiac-clock') ? 90 : 30, { rim: '#c88446' });
    pLantern(ctx, 494, 114, 0.96, { chain: true, round: true, lit: !diff('dome-sconce-e'), body: '#fde047', cap: '#9a3412' });
    pLantern(ctx, 184, 152, 0.9, {
      chain: true, round: true, lit: true,
      body: diff('west-sconce') ? '#38bdf8' : '#fde047',
      glow: diff('west-sconce') ? 'rgba(56,189,248,0.72)' : 'rgba(253,224,71,0.72)',
    });
    // Anomaly 15: Hanging Brass Orrery
    ctx.save(); ctx.translate(102, 214);
    ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(0, 0, 22, 10, 0.2, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = diff('orrery-orb') ? '#ef4444' : '#fbbf24'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    pGear(ctx, 482, 210, 18, 10, '#f0b878', '#8c4b20');
    pGear(ctx, 510, 200, 12, 8, '#fde68a', '#9a6b20');
    if (diff('wall-gears')) pGear(ctx, 490, 184, 10, 8, '#fef08a', '#b45309');

    pCreature(ctx, 214, 262, 'owl', '#8c6b52', '#3d2a1d', diff('sill-owl'), 1.05);
    pSign(ctx, 358, 260, 76, 24, diff('astro-sign') ? 'NOVA' : 'ASTRA', '#241845', '#110a24', '#fde68a');

    // West Alchemist Table + Elixirs + Crystal Urn
    pTable(ctx, 52, 386, 184, 62, { top: '#6c4226', cloth: '#3b1f5e', clothShade: '#1f0e36' });
    const elixirs = ['#38bdf8', '#a855f7', '#f59e0b'];
    if (diff('elixir-flasks')) elixirs.push('#22c55e');
    elixirs.forEach((c, i) => {
      const px = 86 + i * 16;
      pGlow(ctx, px, 372, 14, c, 'rgba(0,0,0,0)', true);
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(px, 372, 6.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(px - 2, 370, 1.8, 0, Math.PI * 2); ctx.fill();
    });
    pVase(ctx, 196, 376, 0.9, diff('crystal-urn') ? '#f87171' : '#c084fc', diff('crystal-urn') ? '#991b1b' : '#581c87');

    // Giant Burnished Brass Refractor Telescope (Anomaly 9: Objective Lens)
    ctx.save(); ctx.translate(304, 376);
    pShadow(ctx, 0, 62, 46, 10, 0.36);
    ctx.strokeStyle = '#3b2416'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(-28, 62); ctx.moveTo(0, 10); ctx.lineTo(28, 62); ctx.moveTo(0, 10); ctx.lineTo(0, 64); ctx.stroke();
    ctx.rotate(-0.45);
    const tg = ctx.createLinearGradient(0, -14, 0, 14); tg.addColorStop(0, '#f3c68f'); tg.addColorStop(0.55, '#b87333'); tg.addColorStop(1, '#4a2810');
    ctx.fillStyle = tg; ctx.fillRect(-48, -12, 96, 24);
    ctx.fillStyle = '#eab308'; ctx.fillRect(28, -15, 18, 30);
    const lCol = diff('telescope-lens') ? '#34d399' : '#38bdf8';
    pGlow(ctx, 46, 0, 22, lCol, 'rgba(0,0,0,0)', true);
    ctx.fillStyle = lCol; ctx.beginPath(); ctx.ellipse(46, 0, 6.5, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // East Star-Chart Table + Lamp
    pTable(ctx, 412, 386, 146, 62, { top: '#6c4226', cloth: '#1e3a5f', clothShade: '#0f1c33' });
    pLantern(ctx, 496, 356, 0.95, { lit: !diff('desk-lamp'), body: '#fbbf24', cap: '#9a3412' });

    // Floor Cat + Compass Star + Astrolabe
    pCreature(ctx, 124, 498, 'cat', '#6366f1', '#1e1b4b', diff('familiar-cat'), 1.15);
    ctx.save(); ctx.translate(300, 504);
    ctx.fillStyle = diff('zodiac-star') ? '#c084fc' : '#fde047';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, r = i % 2 === 0 ? 19 : 7.5;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
    pGear(ctx, 486, 498, 18, 10, diff('astrolabe-wheel') ? '#2dd4bf' : '#fde68a', diff('astrolabe-wheel') ? '#0f766e' : '#9a6b20');

    pDust(ctx, 60, 40, 480, 440, 28, '#e9d5ff', 740);
    pFinish(ctx, w, h, this.seed, 0.22);
  },
};
