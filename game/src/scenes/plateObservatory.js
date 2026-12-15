// Plate VII: Alchemist's Copper Observatory (Set IV · Master · 14 clues · 135s)
import {
  applyAtelierPaper, drawBackdrop, drawIsoBox, drawIsoClock, drawIsoCreature,
  drawIsoCylinder, drawIsoDustMotes, drawIsoGear, drawIsoLantern, drawIsoPlinth, isoProject,
} from '../engine/isoRenderer.js';

const P = (wx, wy, wz = 0) => isoProject(wx, wy, wz);
const ANOMALIES = [
  { id: 'zenith-stars', x: 130, y: 76, hitRadius: 28, label: 'Zenith Constellation', category: 'count', clue: 'Five golden stars form the upper constellation instead of four.' },
  { id: 'saturn-orb', x: 396, y: 82, hitRadius: 28, label: 'Ringed Celestial Planet', category: 'reflection', clue: 'The celestial planet ring tilts along the opposite diagonal.' },
  { id: 'copper-dome', ...P(-1.2, -2.0, 4.9), hitRadius: 30, label: 'Verdigris Dome Crown', category: 'chromatic', clue: 'The copper observatory dome shifts from verdigris teal to burnished bronze.' },
  { id: 'brass-telescope', ...P(0.8, -0.6, 3.8), hitRadius: 28, label: 'Brass Refractor Lens', category: 'lighting', clue: 'The telescope lens cap is closed instead of glowing sky-blue.' },
  { id: 'orrery-globe', ...P(-4.2, -2.2, 2.4), hitRadius: 26, label: 'Armillary Orrery Sun', category: 'chromatic', clue: 'The suspended armillary orb shifts from crimson Mars to emerald jade.' },
  { id: 'potion-vials', ...P(2.8, -3.2, 2.3), hitRadius: 28, label: 'Alchemist Reagent Row', category: 'count', clue: 'Four glowing reagent vials line the terrace shelf instead of three.' },
  { id: 'wall-astrolabe', ...P(-1.8, -0.6, 2.0), hitRadius: 26, label: 'Tower Astrolabe Dial', category: 'signage', clue: 'The tower astrolabe hands read 3:15 instead of 10:10.' },
  { id: 'cyan-crystal', ...P(-3.6, 1.2, 1.3), hitRadius: 26, label: 'Quartz Crystal Pedestal', category: 'lighting', clue: 'The crystal prism pedestal glows magenta instead of cyan.' },
  { id: 'scholar-candles', ...P(3.6, -1.2, 1.6), hitRadius: 26, label: 'Observatory Candelabra', category: 'lighting', clue: 'The east bronze terrace lamp is unlit.' },
  { id: 'brass-gear-desk', ...P(0.4, 0.8, 0.9), hitRadius: 26, label: 'Desk Armillary Gear', category: 'count', clue: 'Two interlocking brass gears sit on the map table instead of one.' },
  { id: 'owl-statue', ...P(-1.0, 3.4, 0.6), hitRadius: 26, label: 'Bronze Owl Familiar', category: 'reflection', clue: 'The bronze owl statue faces the opposite terrace edge.' },
  { id: 'floor-sigil', ...P(1.4, 3.6, 0.1), hitRadius: 28, label: 'Zodiac Floor Medallion', category: 'chromatic', clue: 'The inlaid stone zodiac ring shifts from gold to indigo.' },
  { id: 'spiral-pillar', ...P(4.0, 2.2, 0.9), hitRadius: 26, label: 'Sundial Obelisk Cap', category: 'architecture', clue: 'The east sundial pillar cap is missing its golden sphere.' },
  { id: 'scroll-chest', ...P(-3.2, 3.8, 0.5), hitRadius: 26, label: 'Star Chart Chest', category: 'chromatic', clue: 'The star chart chest clasp switches from gold to crimson.' },
];

export const plateObservatory = {
  id: 'observatory',
  index: 7,
  set: 'Set IV',
  title: "Alchemist's Copper Observatory",
  subtitle: 'Celestial Dome Terrace · Starlight',
  difficulty: 'Master',
  timeLimitSec: 135,
  seed: 707,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawBackdrop(ctx, w, h, {
      skyTop: '#0b0e26', skyMid: '#181e4a', skyBot: '#292e6b',
      stars: 60, clouds: 'rgba(45,212,191,0.12)', hills: 'rgba(12,14,34,0.65)', seed: this.seed,
    });

    // Zenith Constellation (Anomaly 1: 4 vs 5 stars)
    const cStars = [[104, 82], [124, 62], [148, 72], [134, 94]];
    if (diff('zenith-stars')) cStars.push([112, 100]);
    ctx.save(); ctx.strokeStyle = 'rgba(253,230,138,0.4)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); cStars.forEach(([sx, sy], i) => (i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy))); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    for (const [sx, sy] of cStars) { ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();

    // Ringed Celestial Planet (Anomaly 2: tilt)
    ctx.save(); ctx.translate(396, 82);
    ctx.fillStyle = '#eab308'; ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
    ctx.rotate(diff('saturn-orb') ? -0.45 : 0.45);
    ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(0, 0, 24, 6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    drawIsoPlinth(ctx, 10, 10, 1.4, '#3b4269', '#252a45', '#171a2e', 'rgba(148,163,184,0.2)');

    // Main Observatory Stone Cylinder + Verdigris Dome (Anomaly 3)
    drawIsoCylinder(ctx, -1.2, -2.0, 0, 36, 3.4, { top: '#475569', light: '#64748b', dark: '#334155' });
    const domeBase = P(-1.2, -2.0, 3.4);
    ctx.save();
    ctx.fillStyle = diff('copper-dome') ? '#b45309' : '#2a9d8f'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(domeBase.x, domeBase.y, 38, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Brass Refractor Telescope (Anomaly 4: lens glow vs closed cap)
    const tb = P(0.8, -0.6, 3.8);
    ctx.save(); ctx.translate(tb.x, tb.y); ctx.rotate(-0.32);
    ctx.fillStyle = '#d4a64a'; ctx.strokeStyle = '#231914'; ctx.lineWidth = 1.4;
    ctx.fillRect(-26, -6, 40, 12); ctx.strokeRect(-26, -6, 40, 12);
    ctx.fillStyle = diff('brass-telescope') ? '#5c3a21' : '#38bdf8';
    ctx.fillRect(14, -7, 6, 14); ctx.strokeRect(14, -7, 6, 14);
    ctx.restore();

    // Wall Astrolabe Clock (Anomaly 7)
    drawIsoClock(ctx, -1.8, -0.6, 2.0, 11, diff('wall-astrolabe') ? 90 : 300, diff('wall-astrolabe') ? 90 : 60, '#d4a64a', '#1e293b');

    // Armillary Orrery Pedestal (Anomaly 5)
    drawIsoCylinder(ctx, -4.2, -2.2, 0, 9, 1.5, { top: '#d4a64a', light: '#64748b', dark: '#334155' });
    const orb = P(-4.2, -2.2, 2.4);
    ctx.save(); ctx.fillStyle = diff('orrery-globe') ? '#10b981' : '#e11d48'; ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(orb.x, orb.y, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();

    // Reagent Shelf + Glowing Vials (Anomaly 6: 3 vs 4)
    drawIsoBox(ctx, 1.6, -4.0, 0, 2.6, 1.4, 1.6, { top: '#78502d', left: '#5c381f', right: '#3d2412', shadow: true });
    const vialCols = diff('potion-vials') ? ['#38bdf8', '#f59e0b', '#10b981', '#ec4899'] : ['#38bdf8', '#f59e0b', '#10b981'];
    vialCols.forEach((vc, i) => {
      drawIsoCylinder(ctx, 2.0 + i * 0.55, -3.2, 1.6, 4, 0.7, { top: vc, light: vc, dark: '#1e293b' });
    });

    // Quartz Crystal Pedestal (Anomaly 8: cyan vs magenta)
    drawIsoBox(ctx, -4.0, 0.8, 0, 1.0, 1.0, 0.8, { top: '#64748b', left: '#475569', right: '#334155', shadow: true });
    const cp = P(-3.6, 1.2, 1.3), cCol = diff('cyan-crystal') ? '#ec4899' : '#22d3ee';
    ctx.save(); ctx.fillStyle = cCol; ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cp.x, cp.y - 14); ctx.lineTo(cp.x + 8, cp.y); ctx.lineTo(cp.x, cp.y + 8); ctx.lineTo(cp.x - 8, cp.y); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();

    // East Lantern (Anomaly 9) & Map Table Gears (Anomaly 10)
    drawIsoLantern(ctx, 3.6, -1.2, 0, 1.0, '#d4a64a', '#fde047', !diff('scholar-candles'), true);
    drawIsoBox(ctx, -0.2, 0.2, 0, 1.6, 1.2, 0.7, { top: '#8b5a34', left: '#5c381f', right: '#3a2313', shadow: true });
    drawIsoGear(ctx, 0.3, 0.8, 0.9, 9, 7, '#d4a64a');
    if (diff('brass-gear-desk')) drawIsoGear(ctx, 0.9, 0.8, 0.9, 7, 6, '#fde047');

    // Bronze Owl (Anomaly 11), Floor Sigil (Anomaly 12), Obelisk (Anomaly 13) & Star Chest (Anomaly 14)
    drawIsoCreature(ctx, -1.0, 3.4, 0.6, 'owl', '#2d7b6f', diff('owl-statue'));
    const fp = P(1.4, 3.6, 0.1);
    ctx.save(); ctx.strokeStyle = diff('floor-sigil') ? '#6366f1' : '#fbbf24'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(fp.x, fp.y, 18, 9, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

    drawIsoCylinder(ctx, 4.0, 2.2, 0, 7, 1.2, { top: '#94a3b8', light: '#64748b', dark: '#334155' });
    if (!diff('spiral-pillar')) {
      const ob = P(4.0, 2.2, 1.35);
      ctx.save(); ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(ob.x, ob.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    drawIsoBox(ctx, -3.6, 3.4, 0, 1.0, 0.8, 0.6, {
      top: diff('scroll-chest') ? '#be123c' : '#eab308', left: '#5c381f', right: '#3a2313', shadow: true,
    });

    drawIsoDustMotes(ctx, 80, 60, 360, 340, 24, '#bae6fd', this.seed + 17);
    applyAtelierPaper(ctx, w, h, this.seed, 0.2);
  },
};
