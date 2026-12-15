// Plate I: Sunlit Botanical Conservatory (Set I · Apprentice · 10 clues · 110s)
import {
  applyAtelierPaper, drawBackdrop, drawIsoAwning, drawIsoBox, drawIsoBridge,
  drawIsoClock, drawIsoCreature, drawIsoCylinder, drawIsoDustMotes, drawIsoFountain,
  drawIsoLantern, drawIsoPlinth, drawIsoProp, drawIsoRoof, drawIsoTree, drawIsoWater, drawIsoWindow, isoProject,
} from '../engine/isoRenderer.js';

const P = (wx, wy, wz = 0) => isoProject(wx, wy, wz);
const ANOMALIES = [
  { id: 'sky-birds', x: 404, y: 92, hitRadius: 30, label: 'Conservatory Swallows', category: 'count', clue: 'Four swallows glide above the sunlit ridge instead of three.' },
  { id: 'glass-crest', ...P(-2.2, -2.5, 6.2), hitRadius: 28, label: 'Stained Roof Crest', category: 'chromatic', clue: 'The conservatory finial orb shifts from amber gold to ruby crimson.' },
  { id: 'wall-clock', ...P(-1.0, -3.5, 2.7), hitRadius: 26, label: 'Courtyard Gable Clock', category: 'signage', clue: 'The courtyard wall clock reads 3:45 instead of 10:10.' },
  { id: 'pergola-awning', ...P(2.1, -1.2, 2.0), hitRadius: 32, label: 'Terracotta Pergola Awning', category: 'chromatic', clue: 'The striped pergola awning switches from terracotta to teal.' },
  { id: 'hanging-lantern', ...P(-4.0, 0.2, 2.0), hitRadius: 28, label: 'Courtyard Post Lantern', category: 'lighting', clue: 'The west stone lantern flame is snuffed out.' },
  { id: 'citrus-tree', ...P(4.1, 0.4, 1.5), hitRadius: 30, label: 'Blooming Citrus Tree', category: 'chromatic', clue: 'The sunlit citrus tree bears crimson blossoms instead of golden fruit.' },
  { id: 'koi-fountain', ...P(0.2, 0.4, 0.4), hitRadius: 30, label: 'Marble Basin Koi', category: 'count', clue: 'Three golden koi swim inside the central stone fountain instead of two.' },
  { id: 'garden-bridge', ...P(0.0, 3.3, 0.5), hitRadius: 28, label: 'Canal Footbridge Posts', category: 'count', clue: 'The wooden garden bridge rail carries 4 brass posts instead of 3.' },
  { id: 'ginger-cat', ...P(-2.6, 3.2, 0.1), hitRadius: 26, label: 'Sleeping Ginger Cat', category: 'reflection', clue: 'The napping ginger cat faces the opposite direction on the flagstones.' },
  { id: 'glazed-amphora', ...P(3.4, 2.6, 0.6), hitRadius: 26, label: 'Terracotta Garden Urn', category: 'chromatic', clue: 'The foreground glazed amphora shifts from terracotta orange to cobalt blue.' },
];

export const plateConservatory = {
  id: 'conservatory',
  index: 1,
  set: 'Set I',
  title: 'Sunlit Botanical Conservatory',
  subtitle: 'Victorian Glasshouse Courtyard · Morning',
  difficulty: 'Apprentice',
  timeLimitSec: 110,
  seed: 101,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawBackdrop(ctx, w, h, {
      skyTop: '#d7ecdc', skyMid: '#f6ebd0', skyBot: '#d9c59e',
      sun: { x: 110, y: 76, r: 150 }, clouds: 'rgba(255,253,245,0.62)', hills: 'rgba(115,165,128,0.32)', seed: this.seed,
    });
    // Sky birds (Anomaly 1: 3 vs 4)
    const birds = [[376, 88], [404, 78], [430, 94]];
    if (diff('sky-birds')) birds.push([418, 106]);
    ctx.save(); ctx.strokeStyle = '#3e5446'; ctx.lineWidth = 2;
    for (const [bx, by] of birds) {
      ctx.beginPath(); ctx.moveTo(bx - 7, by + 2); ctx.quadraticCurveTo(bx - 3, by - 4, bx, by);
      ctx.quadraticCurveTo(bx + 3, by - 4, bx + 7, by + 2); ctx.stroke();
    }
    ctx.restore();

    drawIsoPlinth(ctx, 10, 10, 1.4, '#e5d4b3', '#b89468', '#8d6b47', 'rgba(120,86,54,0.22)');
    // Shimmering courtyard canal along front-south edge
    drawIsoWater(ctx, -3.5, 2.6, 0.04, 7.2, 1.6, { deep: '#2a7f8a', shallow: '#52b2bf', shimmer: 'rgba(255,255,255,0.4)' });

    // Back-left Glass Conservatory Wing + sunlit glasshouse windows
    drawIsoBox(ctx, -4.4, -4.4, 0, 4.4, 3.2, 2.8, { top: '#d8efe7', left: '#a6d8cc', right: '#86bfb2', edge: '#345e53', shadow: true });
    drawIsoWindow(ctx, 'left', -4.0, -1.18, 0.6, 1.4, 1.5, { glass: '#e0f7fa', glow: 'rgba(255,251,235,0.35)', frame: '#2e594d' });
    drawIsoWindow(ctx, 'left', -2.2, -1.18, 0.6, 1.4, 1.5, { glass: '#e0f7fa', glow: 'rgba(255,251,235,0.35)', frame: '#2e594d' });
    drawIsoRoof(ctx, -4.4, -4.4, 2.8, 4.4, 3.2, 2.2, { left: '#bfe8dc', right: '#8bc9ba', back: '#72b3a3', gable: '#cdeee3', ribs: '#2e594d', edge: '#2e594d' }, 'x');
    // Stained finial spire on roof crest (Anomaly 2)
    drawIsoCylinder(ctx, -2.2, -2.8, 4.9, 6, 1.1, { top: diff('glass-crest') ? '#e11d48' : '#f59e0b', light: '#d4a64a', dark: '#8c621c' });

    // Courtyard Wall Clock on glasshouse front (Anomaly 3)
    drawIsoClock(ctx, -1.0, -3.5, 2.7, 13, diff('wall-clock') ? 105 : 300, diff('wall-clock') ? 270 : 60);

    // Back-right Stone Potting Pavilion + doorway + Striped Pergola Awning (Anomaly 4)
    drawIsoBox(ctx, 0.2, -4.4, 0, 3.8, 2.6, 2.4, { top: '#efe2c6', left: '#d9c39b', right: '#b89d74', shadow: true });
    drawIsoWindow(ctx, 'left', 1.4, -1.78, 0.0, 1.1, 1.6, { glass: '#5c3a21', frame: '#3e2723', mullion: false });
    drawIsoRoof(ctx, 0.2, -4.4, 2.4, 3.8, 2.6, 1.4, { left: '#c96238', right: '#9b4322', back: '#823418', gable: '#e5d3b3' }, 'x');
    drawIsoAwning(ctx, 'left', 0.9, -1.8, 1.85, 2.4, 1.0, diff('pergola-awning') ? '#0d9488' : '#d2693c', '#faf3e0', 5);

    // Lush 3D Trees & Potted Ferns (Anomaly 6: citrus tree gold vs crimson fruit)
    drawIsoTree(ctx, -4.1, -0.8, 0, 0.9, 'cypress', ['#40916c', '#1b4332'], this.seed + 2);
    drawIsoTree(ctx, 4.1, -3.6, 0, 0.85, 'cypress', ['#52b788', '#2d6a4f'], this.seed + 4);
    drawIsoTree(ctx, 4.1, 0.4, 0, 1.05, 'canopy', ['#52b788', '#2d6a4f', diff('citrus-tree') ? '#ef4444' : '#fbbf24'], this.seed + 6);
    drawIsoTree(ctx, -3.8, 4.1, 0, 0.72, 'canopy', ['#74c69d', '#2d6a4f'], this.seed + 8);

    // Central Tiered Marble Koi Fountain (Anomaly 7: 2 vs 3 koi)
    drawIsoFountain(ctx, 0.2, 0.4, 0, 29, '#f0e7d5', '#3296a6', diff('koi-fountain') ? 3 : 2);

    // Courtyard Post Lantern (Anomaly 5: lit vs snuffed)
    drawIsoLantern(ctx, -4.0, 0.2, 0, 1.05, '#2b453c', '#fde047', !diff('hanging-lantern'), true);
    drawIsoLantern(ctx, 4.0, 1.5, 0, 0.9, '#2b453c', '#fde047', true, true);

    // Courtyard Storytelling Props (flowerbeds, bench, potting crates, water lilies)
    drawIsoProp(ctx, -2.4, -0.6, 0, 'bench', '#8c5a32', '#3a2313');
    drawIsoProp(ctx, -2.2, 0.4, 0, 'flowerbed', '#b89468', '#a855f7');
    drawIsoProp(ctx, 2.4, 0.8, 0, 'flowerbed', '#b89468', '#f43f5e');
    drawIsoProp(ctx, 3.2, -0.9, 0, 'crates', '#9c6644', '#d2693c');
    drawIsoProp(ctx, -1.7, 3.4, 0.06, 'lily', '#2d6a4f', '#fbcfe8');
    drawIsoProp(ctx, 1.6, 3.5, 0.06, 'lily', '#2d6a4f', '#fbcfe8');
    drawIsoProp(ctx, 2.5, 3.1, 0.06, 'lily', '#2d6a4f', '#fef08a');

    // Arched Wooden Garden Bridge (Anomaly 8: 3 vs 4 brass posts)
    drawIsoBridge(ctx, -0.5, 2.4, 0.05, 2.0, 1.0, { deck: '#9c6644', rail: '#6c4226', accent: '#eab308' }, 'y', diff('garden-bridge') ? 4 : 3);

    // Sleeping Ginger Cat (Anomaly 9: facing flip)
    drawIsoCreature(ctx, -2.6, 3.2, 0.1, 'cat', '#df823b', diff('ginger-cat'));

    // Foreground Terracotta/Cobalt Glazed Amphora Urn (Anomaly 10)
    drawIsoCylinder(ctx, 3.4, 2.6, 0, 12, 0.9, {
      top: diff('glazed-amphora') ? '#60a5fa' : '#e48a5b',
      light: diff('glazed-amphora') ? '#2563eb' : '#d2693c',
      dark: diff('glazed-amphora') ? '#1e3a8a' : '#7c2d12',
    });

    drawIsoDustMotes(ctx, 90, 80, 340, 320, 20, '#fffbeb', this.seed + 15);
    applyAtelierPaper(ctx, w, h, this.seed, 0.14);
  },
};
