// Plate IV: Terracotta Windmill Bakery (Set II · Journeyman · 12 clues · 125s)
import {
  applyAtelierPaper, drawBackdrop, drawIsoAwning, drawIsoBox, drawIsoCreature,
  drawIsoCylinder, drawIsoDustMotes, drawIsoLantern, drawIsoPlinth, drawIsoRoof,
  drawIsoTree, drawIsoWater, drawIsoWindow, isoProject,
} from '../engine/isoRenderer.js';

const P = (wx, wy, wz = 0) => isoProject(wx, wy, wz);
const ANOMALIES = [
  { id: 'mill-cap', ...P(-2.2, -2.4, 5.8), hitRadius: 28, label: 'Windmill Conical Cap', category: 'chromatic', clue: 'The stone windmill conical cap shifts from terracotta to slate indigo.' },
  { id: 'mill-sails', ...P(-1.4, -1.4, 3.4), hitRadius: 30, label: 'Canvas Windmill Sails', category: 'architecture', clue: 'The four timber windmill sails are rotated 45 degrees.' },
  { id: 'oven-smoke', ...P(3.2, -3.2, 4.4), hitRadius: 28, label: 'Bakery Oven Smoke', category: 'lighting', clue: 'The rising bread-oven smoke plume disappears above the chimney.' },
  { id: 'stall-awning', ...P(2.4, -1.2, 1.9), hitRadius: 26, label: 'Bakery Stall Awning', category: 'chromatic', clue: 'The market stall awning changes from ochre gold to crimson red.' },
  { id: 'bread-loaves', ...P(1.8, 0.6, 0.6), hitRadius: 26, label: 'Artisan Bread Display', category: 'count', clue: 'Four crusty loaves rest on the market counter instead of three.' },
  { id: 'roof-doves', ...P(0.2, -3.5, 3.4), hitRadius: 26, label: 'Bakery Roof Doves', category: 'count', clue: 'Three white doves perch on the bakery gable instead of two.' },
  { id: 'stone-well', ...P(-2.8, 2.2, 0.8), hitRadius: 28, label: 'Courtyard Stone Well', category: 'architecture', clue: 'The courtyard stone well lacks its wooden roof canopy.' },
  { id: 'well-lantern', ...P(-4.0, -0.2, 1.5), hitRadius: 26, label: 'Terrace Post Lantern', category: 'lighting', clue: 'The west courtyard lantern is snuffed out.' },
  { id: 'mill-door', ...P(-2.2, -0.6, 1.0), hitRadius: 26, label: 'Mill Loft Window', category: 'lighting', clue: 'The round mill loft window switches from warm yellow to dark slate.' },
  { id: 'cypress-pair', ...P(4.2, -1.8, 1.5), hitRadius: 32, label: 'Hilltop Cypress Trio', category: 'count', clue: 'An extra cypress tree stands behind the bakery (2 vs 3).' },
  { id: 'lavender-cat', ...P(0.2, 3.2, 0.2), hitRadius: 26, label: 'Courtyard Tabby Cat', category: 'reflection', clue: 'The courtyard cat faces the opposite side near the steps.' },
  { id: 'flower-pots', ...P(4.2, 3.0, 0.7), hitRadius: 26, label: 'Terracotta Herb Urns', category: 'chromatic', clue: 'The foreground terracotta urn changes glaze to emerald green.' },
];

export const plateWindmill = {
  id: 'windmill',
  index: 4,
  set: 'Set II',
  title: 'Terracotta Windmill Bakery',
  subtitle: 'Sunlit Provençal Terrace · Harvest Noon',
  difficulty: 'Journeyman',
  timeLimitSec: 125,
  seed: 404,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawBackdrop(ctx, w, h, {
      skyTop: '#8cc7e8', skyMid: '#e6eff2', skyBot: '#f5dec2',
      sun: { x: 96, y: 74, r: 140 }, clouds: 'rgba(255,255,255,0.72)', hills: 'rgba(138,168,125,0.35)', seed: this.seed,
    });

    drawIsoPlinth(ctx, 10, 10, 1.4, '#e6d3ad', '#b89468', '#8b6844', 'rgba(120,82,48,0.22)');
    drawIsoWater(ctx, -4.4, 3.0, 0.04, 4.8, 1.4, { deep: '#2b7b85', shallow: '#5fb6c2', shimmer: 'rgba(255,255,255,0.4)' });

    // Tall Cylindrical Stone Windmill (back-left)
    drawIsoCylinder(ctx, -2.2, -2.4, 0, 28, 4.4, { top: '#d6c3a5', light: '#efe2c6', dark: '#a89270' });
    // Conical Cap (Anomaly 1)
    const capB = P(-2.2, -2.4, 4.4), capT = P(-2.2, -2.4, 6.2);
    ctx.save(); ctx.fillStyle = diff('mill-cap') ? '#334155' : '#c85a32'; ctx.strokeStyle = '#3b2416'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(capB.x - 30, capB.y); ctx.lineTo(capT.x, capT.y); ctx.lineTo(capB.x + 30, capB.y); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Loft Window (Anomaly 9)
    drawIsoWindow(ctx, 'left', -2.5, -1.0, 0.6, 0.9, 0.9, {
      glass: diff('mill-door') ? '#334155' : '#fde047',
      glow: diff('mill-door') ? null : 'rgba(253,224,71,0.45)',
    });

    // Windmill 4 Sails (Anomaly 2: rotated 45 deg)
    const hub = P(-1.4, -1.4, 3.4);
    ctx.save(); ctx.translate(hub.x, hub.y);
    if (diff('mill-sails')) ctx.rotate(Math.PI / 4);
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.rotate((i * Math.PI) / 2);
      ctx.strokeStyle = '#4a3121'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -33); ctx.stroke();
      ctx.fillStyle = '#faf3e0'; ctx.strokeStyle = '#6c492d'; ctx.lineWidth = 1;
      ctx.fillRect(2, -31, 9, 22); ctx.strokeRect(2, -31, 9, 22);
      ctx.restore();
    }
    ctx.fillStyle = '#d4a64a'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Bakery Building & Oven Chimney (Anomaly 3: smoke plume)
    drawIsoBox(ctx, 1.0, -4.0, 0, 3.0, 2.4, 2.4, { top: '#f4e6cf', left: '#e5d1ad', right: '#c4ab82', shadow: true });
    drawIsoRoof(ctx, 1.0, -4.0, 2.4, 3.0, 2.4, 1.2, { left: '#c85a32', right: '#9b4322', back: '#7c2d12', gable: '#e5d1ad' }, 'x');
    drawIsoBox(ctx, 2.8, -3.5, 2.8, 0.7, 0.7, 1.0, { top: '#7f1d1d', left: '#b91c1c', right: '#7f1d1d' });
    if (!diff('oven-smoke')) {
      const sm = P(3.2, -3.2, 4.1);
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.72)';
      for (const [ox, oy, r] of [[0, 0, 7], [6, -12, 9], [14, -24, 11]]) {
        ctx.beginPath(); ctx.arc(sm.x + ox, sm.y + oy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Doves on Bakery Roof (Anomaly 6: 2 vs 3)
    drawIsoCreature(ctx, 0.0, -3.5, 3.4, 'bird', '#f8fafc', false);
    drawIsoCreature(ctx, 0.5, -3.4, 3.4, 'bird', '#f8fafc', true);
    if (diff('roof-doves')) drawIsoCreature(ctx, 1.0, -3.3, 3.3, 'bird', '#f8fafc', false);

    // Striped Bakery Awning & Bread Counter (Anomaly 4 & 5)
    drawIsoAwning(ctx, 'left', 1.2, -1.6, 1.6, 2.6, 1.0, diff('stall-awning') ? '#dc2626' : '#eab308', '#fffbeb', 5);
    drawIsoBox(ctx, 1.1, 0.1, 0, 1.8, 0.8, 0.65, { top: '#c4955e', left: '#8b5a34', right: '#5c381c' });
    const loafCount = diff('bread-loaves') ? 4 : 3;
    for (let i = 0; i < loafCount; i++) {
      const lp = P(1.3 + i * 0.42, 0.5, 0.72);
      ctx.save(); ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#4a2c16'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(lp.x, lp.y, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    }

    // Stone Well (Anomaly 7: canopy roof missing)
    drawIsoCylinder(ctx, -2.8, 2.2, 0, 14, 0.75, { top: '#3b8291', light: '#cbd5e1', dark: '#64748b' });
    if (!diff('stone-well')) {
      drawIsoRoof(ctx, -3.3, 1.7, 1.2, 1.0, 1.0, 0.65, { left: '#a47148', right: '#6c4728', back: '#4d2c15' }, 'x');
    }

    // Lantern, Cypresses, Cat & Herb Urn (Anomalies 8, 10, 11, 12)
    drawIsoLantern(ctx, -4.0, -0.2, 0, 0.95, '#3b281a', '#fde047', !diff('well-lantern'), true);
    drawIsoTree(ctx, 4.2, -3.2, 0, 0.85, 'cypress', ['#40916c', '#1b4332'], this.seed + 2);
    drawIsoTree(ctx, 4.2, -0.4, 0, 0.85, 'cypress', ['#52b788', '#2d6a4f'], this.seed + 4);
    if (diff('cypress-pair')) drawIsoTree(ctx, 4.2, -1.8, 0, 0.8, 'cypress', ['#40916c', '#1b4332'], this.seed + 6);

    drawIsoCreature(ctx, 0.2, 3.2, 0.1, 'cat', '#d97706', diff('lavender-cat'));
    drawIsoCylinder(ctx, 4.2, 3.0, 0, 11, 0.8, {
      top: diff('flower-pots') ? '#34d399' : '#e48a5b',
      light: diff('flower-pots') ? '#059669' : '#c96238',
      dark: diff('flower-pots') ? '#064e3b' : '#7c2d12',
    });

    drawIsoDustMotes(ctx, 90, 90, 340, 300, 16, '#fef3c7', this.seed + 9);
    applyAtelierPaper(ctx, w, h, this.seed, 0.14);
  },
};
