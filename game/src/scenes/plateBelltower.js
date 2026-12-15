// Plate II: Clockmaker's Midnight Belltower (Set I · Apprentice · 10 clues · 115s)
import {
  applyAtelierPaper, drawBackdrop, drawIsoBoat, drawIsoBox, drawIsoBridge,
  drawIsoClock, drawIsoCreature, drawIsoCylinder, drawIsoDustMotes, drawIsoGear,
  drawIsoLantern, drawIsoPlinth, drawIsoProp, drawIsoRoof, drawIsoTree, drawIsoWater, drawIsoWindow, isoProject,
} from '../engine/isoRenderer.js';

const P = (wx, wy, wz = 0) => isoProject(wx, wy, wz);
const ANOMALIES = [
  { id: 'crescent-moon', x: 96, y: 76, hitRadius: 28, label: 'Midnight Crescent Moon', category: 'reflection', clue: 'The midnight moon shifts from a thin crescent to a full glowing orb.' },
  { id: 'spire-vane', ...P(-2.8, -2.8, 7.6), hitRadius: 28, label: 'Belltower Weathervane', category: 'signage', clue: 'The copper weathervane points opposite above the clocktower spire.' },
  { id: 'tower-clock', ...P(-1.8, -2.6, 4.4), hitRadius: 28, label: 'Tower Master Dial', category: 'signage', clue: 'The illuminated tower clock reads 2:40 instead of 10:10.' },
  { id: 'sill-owl', ...P(-1.4, -0.8, 2.2), hitRadius: 26, label: 'Watchman Sill Owl', category: 'reflection', clue: 'The nocturnal owl perched on the cornice faces the opposite side.' },
  { id: 'atelier-lamp', ...P(3.6, -2.6, 2.1), hitRadius: 28, label: 'Workshop Amber Lamp', category: 'lighting', clue: 'The horologist workshop window glows emerald green instead of amber.' },
  { id: 'wall-gears', ...P(0.4, -1.1, 1.0), hitRadius: 26, label: 'Brass Wall Escapement', category: 'count', clue: 'Three interlocking brass gears spin on the workshop wall instead of two.' },
  { id: 'canal-bridge', ...P(0.2, 2.0, 0.5), hitRadius: 28, label: 'Cobble Canal Bridge', category: 'count', clue: 'The stone canal bridge carries 4 lantern finials instead of 3.' },
  { id: 'quayside-lantern', ...P(-3.6, 1.6, 1.6), hitRadius: 28, label: 'Quayside Iron Lantern', category: 'lighting', clue: 'The west canal lantern has been extinguished.' },
  { id: 'moored-skiff', ...P(-1.6, 3.6, 0.2), hitRadius: 28, label: 'Canal Wooden Skiff', category: 'reflection', clue: 'The moored canal boat swaps its sail tint from ivory to crimson.' },
  { id: 'guild-plaque', ...P(3.6, 0.8, 0.9), hitRadius: 26, label: 'Horology Guild Pillar', category: 'chromatic', clue: 'The courtyard brass pillar cap changes from gold to verdigris teal.' },
];

export const plateBelltower = {
  id: 'belltower',
  index: 2,
  set: 'Set I',
  title: "Clockmaker's Midnight Belltower",
  subtitle: 'Cobblestone Canal Square · Midnight',
  difficulty: 'Apprentice',
  timeLimitSec: 115,
  seed: 202,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawBackdrop(ctx, w, h, {
      skyTop: '#0b1428', skyMid: '#152749', skyBot: '#1d3258',
      stars: 46, moon: { x: 96, y: 76, crescent: !diff('crescent-moon') },
      clouds: 'rgba(65,92,145,0.22)', hills: 'rgba(10,18,36,0.55)', seed: this.seed,
    });

    drawIsoPlinth(ctx, 10, 10, 1.4, '#475569', '#2b3444', '#1c222e', 'rgba(15,23,42,0.35)');
    drawIsoWater(ctx, -4.6, 2.2, 0.04, 9.2, 2.2, { deep: '#0e243d', shallow: '#1c4266', shimmer: 'rgba(253,224,71,0.3)' });

    // Tall Gothic Stone Belltower (back-left) + warm gothic lancet window
    drawIsoBox(ctx, -4.0, -4.0, 0, 2.6, 2.6, 5.2, { top: '#64748b', left: '#475569', right: '#334155', shadow: true });
    drawIsoWindow(ctx, 'left', -3.3, -1.38, 1.4, 1.0, 1.9, { glass: '#fbbf24', glow: 'rgba(251,191,36,0.42)', frame: '#1e293b' });
    drawIsoRoof(ctx, -4.0, -4.0, 5.2, 2.6, 2.6, 2.1, { left: '#2d7b6f', right: '#1e5850', back: '#16423c', gable: '#475569' }, 'x');
    // Weathervane Spire (Anomaly 2)
    const sp = P(-2.8, -2.8, 7.2);
    ctx.save(); ctx.strokeStyle = '#eab308'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(sp.x, sp.y - 24); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    if (diff('spire-vane')) { ctx.moveTo(sp.x, sp.y - 20); ctx.lineTo(sp.x - 16, sp.y - 16); ctx.lineTo(sp.x, sp.y - 12); }
    else { ctx.moveTo(sp.x, sp.y - 20); ctx.lineTo(sp.x + 16, sp.y - 16); ctx.lineTo(sp.x, sp.y - 12); }
    ctx.closePath(); ctx.fill(); ctx.restore();

    // Master Tower Clock Dial (Anomaly 3)
    drawIsoClock(ctx, -1.8, -2.6, 4.4, 15, diff('tower-clock') ? 80 : 300, diff('tower-clock') ? 240 : 60, '#d4a64a', '#fef9c3');

    // Watchman Owl on cornice (Anomaly 4)
    drawIsoCreature(ctx, -1.4, -0.8, 2.2, 'owl', '#8b6546', diff('sill-owl'));

    // Cutaway Horologist Workshop (back-right) + arched workshop doorway
    drawIsoBox(ctx, -0.2, -4.0, 0, 3.8, 2.8, 2.8, { top: '#6b482e', left: '#52341f', right: '#3a2313', shadow: true });
    drawIsoWindow(ctx, 'left', 1.7, -1.18, 0.2, 1.1, 1.5, { glass: '#f59e0b', glow: 'rgba(245,158,11,0.42)', frame: '#231914' });
    drawIsoRoof(ctx, -0.2, -4.0, 2.8, 3.8, 2.8, 1.5, { left: '#334155', right: '#1e293b', back: '#0f172a', gable: '#52341f' }, 'x');
    // Workshop glowing window (Anomaly 5: amber vs emerald)
    drawIsoWindow(ctx, 'right', 3.62, -3.1, 1.5, 1.2, 1.1, {
      glass: diff('atelier-lamp') ? '#10b981' : '#f59e0b',
      glow: diff('atelier-lamp') ? 'rgba(16,185,129,0.55)' : 'rgba(251,191,36,0.55)',
      frame: '#231914',
    });

    // Brass Wall Escapement Gears (Anomaly 6: 2 vs 3 gears)
    drawIsoGear(ctx, 0.2, -1.1, 1.0, 11, 8, '#d4a64a');
    drawIsoGear(ctx, 0.9, -1.1, 0.85, 8, 6, '#b88b3a');
    if (diff('wall-gears')) drawIsoGear(ctx, 0.5, -1.1, 1.55, 7, 6, '#fde047');

    // Cobblestone Plaza Props (bench, dock crates, quay bollards — leaving miss spot clear)
    drawIsoProp(ctx, -2.4, 0.6, 0, 'bench', '#6c4226', '#1e293b');
    drawIsoProp(ctx, 2.7, -0.2, 0, 'crates', '#7c4f2b', '#b88b3a');
    for (const bx of [-3.8, -1.6, 2.4]) {
      drawIsoCylinder(ctx, bx, 2.0, 0, 3.5, 0.42, { top: '#64748b', light: '#475569', dark: '#1e293b' });
    }

    // Stone Arch Bridge over Canal (Anomaly 7: 3 vs 4 finials)
    drawIsoBridge(ctx, -0.2, 2.1, 0.05, 2.4, 1.0, { deck: '#94a3b8', rail: '#64748b', accent: '#fde047' }, 'y', diff('canal-bridge') ? 4 : 3);

    // Quayside Iron Lanterns (Anomaly 8: lit vs snuffed)
    drawIsoLantern(ctx, -3.6, 1.6, 0, 1.05, '#1e293b', '#fbbf24', !diff('quayside-lantern'), true);
    drawIsoLantern(ctx, 3.6, -0.6, 0, 0.95, '#1e293b', '#fbbf24', true, true);

    // Moored Canal Skiff Boat (Anomaly 9: ivory vs crimson sail)
    drawIsoBoat(ctx, -1.6, 3.6, 0.08, 0.95, '#6c4226', diff('moored-skiff') ? '#dc2626' : '#f5ebd2', 1, '#eab308');

    // Guild Pillar + Pine Trees (Anomaly 10: gold vs verdigris cap)
    drawIsoCylinder(ctx, 3.6, 0.8, 0, 10, 1.1, {
      top: diff('guild-plaque') ? '#14b8a6' : '#eab308', light: '#94a3b8', dark: '#475569',
    });
    drawIsoTree(ctx, 4.1, -3.2, 0, 0.85, 'pine', ['#1e4d40', '#113028'], this.seed + 3);
    drawIsoTree(ctx, -4.2, -1.2, 0, 0.78, 'pine', ['#1e4d40', '#113028'], this.seed + 5);

    drawIsoDustMotes(ctx, 100, 110, 320, 290, 16, '#fde68a', this.seed + 11);
    applyAtelierPaper(ctx, w, h, this.seed, 0.22);
  },
};
