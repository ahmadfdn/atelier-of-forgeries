// Plate VIII: Venetian Floating Lantern Canal (Set IV · Master · 14 clues · 140s)
import {
  applyAtelierPaper, drawBackdrop, drawIsoAwning, drawIsoBoat, drawIsoBox,
  drawIsoBridge, drawIsoClock, drawIsoCylinder, drawIsoDustMotes, drawIsoLantern,
  drawIsoPlinth, drawIsoRoof, drawIsoTree, drawIsoUmbrella, drawIsoWater, drawIsoWindow, isoProject,
} from '../engine/isoRenderer.js';

const P = (wx, wy, wz = 0) => isoProject(wx, wy, wz);
const ANOMALIES = [
  { id: 'sunset-birds', x: 118, y: 84, hitRadius: 28, label: 'Lagoon Swallows', category: 'count', clue: 'Four swallows circle the sunset sky instead of three.' },
  { id: 'bell-cupola', ...P(-2.4, -3.2, 5.2), hitRadius: 28, label: 'Palazzo Bell Cupola', category: 'chromatic', clue: 'The ochre palazzo cupola dome shifts from terracotta to jade green.' },
  { id: 'palazzo-clock', ...P(-1.4, -1.5, 2.7), hitRadius: 26, label: 'Ochre Palazzo Clock', category: 'signage', clue: 'The palazzo facade clock reads 1:50 instead of 10:10.' },
  { id: 'rose-roof', ...P(2.4, -3.0, 4.4), hitRadius: 30, label: 'Rose Palazzo Dormer', category: 'chromatic', clue: 'The east palazzo roof cupola shifts from coral to cobalt slate.' },
  { id: 'cafe-awning', ...P(-4.0, -1.0, 1.3), hitRadius: 26, label: 'Canal Café Awning', category: 'chromatic', clue: 'The striped canal café awning changes from crimson to emerald.' },
  { id: 'cafe-umbrella', ...P(-3.8, 1.4, 1.3), hitRadius: 26, label: 'Sunlit Café Parasol', category: 'chromatic', clue: 'The waterfront parasol switches from saffron gold to royal blue.' },
  { id: 'marble-bridge', ...P(0.0, 0.2, 0.8), hitRadius: 28, label: 'Grand Marble Footbridge', category: 'count', clue: 'The arched Venetian marble bridge carries 4 gold finials instead of 3.' },
  { id: 'balcony-lamp', ...P(1.75, -1.38, 2.1), hitRadius: 30, label: 'Balcony Amber Window', category: 'lighting', clue: 'The upper rose palazzo window glow is extinguished.' },
  { id: 'festival-lantern', ...P(4.0, -2.2, 1.6), hitRadius: 26, label: 'East Canal Lantern', category: 'lighting', clue: 'The east promenade lantern flame is snuffed out.' },
  { id: 'mooring-poles', ...P(-1.0, 2.4, 0.8), hitRadius: 26, label: 'Striped Mooring Poles', category: 'count', clue: 'Three striped Venetian mooring poles rise from the canal instead of two.' },
  { id: 'gondola-west', ...P(-2.8, 3.8, 0.2), hitRadius: 28, label: 'Moored West Gondola', category: 'reflection', clue: 'The west gondola boat reverses its prow direction.' },
  { id: 'gondola-east', ...P(1.6, 3.6, 0.2), hitRadius: 28, label: 'Festival East Gondola', category: 'chromatic', clue: 'The east gondola hull switches from obsidian black to crimson red.' },
  { id: 'cypress-terrace', ...P(4.2, 0.2, 1.6), hitRadius: 26, label: 'Terrace Cypress Tree', category: 'architecture', clue: 'The east terrace tree changes from tall cypress to round citrus.' },
  { id: 'urn-pillar', ...P(3.6, 2.6, 0.8), hitRadius: 26, label: 'Canal Corner Urn', category: 'chromatic', clue: 'The foreground marble urn swaps glaze from gold to crimson.' },
];

export const plateVenetianCanal = {
  id: 'venetiancanal',
  index: 8,
  set: 'Set IV',
  title: 'Venetian Floating Lantern Canal',
  subtitle: 'Twin Lagoon Palazzos · Golden Hour',
  difficulty: 'Master',
  timeLimitSec: 140,
  seed: 808,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawBackdrop(ctx, w, h, {
      skyTop: '#2a4d69', skyMid: '#e77e5b', skyBot: '#f8d49a',
      sun: { x: 400, y: 105, r: 140 }, clouds: 'rgba(255,235,205,0.52)', hills: 'rgba(54,84,104,0.3)', seed: this.seed,
    });
    const birds = [[96, 86], [120, 74], [142, 90]];
    if (diff('sunset-birds')) birds.push([116, 102]);
    ctx.save(); ctx.strokeStyle = '#2c3e50'; ctx.lineWidth = 2;
    for (const [bx, by] of birds) {
      ctx.beginPath(); ctx.moveTo(bx - 6, by + 2); ctx.quadraticCurveTo(bx - 2, by - 4, bx, by);
      ctx.quadraticCurveTo(bx + 2, by - 4, bx + 6, by + 2); ctx.stroke();
    }
    ctx.restore();

    drawIsoPlinth(ctx, 10, 10, 1.4, '#e5d3b3', '#b89468', '#8b6844', 'rgba(110,75,45,0.2)');
    drawIsoWater(ctx, -4.6, 0.2, 0.04, 9.2, 4.4, { deep: '#0e7490', shallow: '#22d3ee', shimmer: 'rgba(254,240,138,0.42)' });

    // Ochre West Palazzo + Cupola + Clock (Anomalies 2, 3, 5)
    drawIsoBox(ctx, -4.2, -4.2, 0, 3.6, 2.8, 3.4, { top: '#f4e6cf', left: '#eab676', right: '#c78a44', shadow: true });
    drawIsoRoof(ctx, -4.2, -4.2, 3.4, 3.6, 2.8, 1.2, { left: '#c96238', right: '#9b4322', back: '#7c2d12', gable: '#eab676' }, 'x');
    drawIsoCylinder(ctx, -2.4, -3.2, 4.4, 11, 0.8, {
      top: diff('bell-cupola') ? '#10b981' : '#d97706',
      light: diff('bell-cupola') ? '#059669' : '#c96238',
      dark: '#475569',
    });
    drawIsoClock(ctx, -1.4, -1.5, 2.7, 11, diff('palazzo-clock') ? 55 : 300, diff('palazzo-clock') ? 300 : 60);
    drawIsoAwning(ctx, 'left', -4.2, -1.0, 1.3, 2.0, 1.0, diff('cafe-awning') ? '#059669' : '#dc2626', '#fffbeb', 5);

    // Rose East Palazzo + Roof Cupola (Anomaly 4) + Balcony Window (Anomaly 8)
    drawIsoBox(ctx, 0.8, -4.2, 0, 3.4, 2.8, 3.0, { top: '#fce7f3', left: '#e5989b', right: '#b56576', shadow: true });
    drawIsoRoof(ctx, 0.8, -4.2, 3.0, 3.4, 2.8, 1.3, { left: '#e07a5f', right: '#b24b32', back: '#7f1d1d', gable: '#e5989b' }, 'x');
    drawIsoCylinder(ctx, 2.4, -3.0, 4.1, 10, 0.8, {
      top: diff('rose-roof') ? '#2563eb' : '#e07a5f',
      light: diff('rose-roof') ? '#334155' : '#b24b32',
      dark: '#1e293b',
    });
    drawIsoWindow(ctx, 'left', 1.2, -1.38, 1.6, 1.1, 1.0, {
      glass: diff('balcony-lamp') ? '#334155' : '#fde047',
      glow: diff('balcony-lamp') ? null : 'rgba(253,224,71,0.55)',
    });

    // Grand Marble Footbridge (Anomaly 7: 3 vs 4 finials)
    drawIsoBridge(ctx, 0.0, -0.8, 0.05, 2.6, 1.1, { deck: '#f8fafc', rail: '#cbd5e1', accent: '#eab308' }, 'y', diff('marble-bridge') ? 4 : 3);

    // Café Parasol (Anomaly 6) & East Lantern (Anomaly 9)
    drawIsoUmbrella(ctx, -3.8, 1.4, 0, 17, diff('cafe-umbrella') ? '#2563eb' : '#eab308', '#fffbeb');
    drawIsoLantern(ctx, 4.0, -2.2, 0, 1.0, '#1e293b', '#fde047', !diff('festival-lantern'), true);

    // Striped Mooring Poles (Anomaly 10: 2 vs 3)
    const poleXs = diff('mooring-poles') ? [-1.6, -1.0, -0.4] : [-1.4, -0.6];
    for (const px of poleXs) {
      drawIsoCylinder(ctx, px, 2.4, 0, 4.5, 1.1, { top: '#fbbf24', light: '#2563eb', dark: '#1e3a8a' });
    }

    // Twin Gondolas (Anomalies 11 & 12)
    drawIsoBoat(ctx, -2.8, 3.8, 0.08, 0.95, '#1e293b', '#fde68a', diff('gondola-west') ? -1 : 1, '#dc2626');
    drawIsoBoat(ctx, 1.6, 3.6, 0.08, 0.95, diff('gondola-east') ? '#be123c' : '#1e293b', '#fffbeb', -1, '#eab308');

    // Terrace Tree (Anomaly 13) & Corner Urn (Anomaly 14)
    drawIsoTree(ctx, 4.2, 0.2, 0, 0.9, diff('cypress-terrace') ? 'canopy' : 'cypress', ['#2d6a4f', '#1b4332'], this.seed + 5);
    drawIsoCylinder(ctx, 3.6, 2.6, 0, 10, 0.85, {
      top: diff('urn-pillar') ? '#be123c' : '#fbbf24',
      light: '#e2e8f0', dark: '#94a3b8',
    });

    drawIsoDustMotes(ctx, 80, 70, 360, 310, 18, '#fef3c7', this.seed + 15);
    applyAtelierPaper(ctx, w, h, this.seed, 0.14);
  },
};
