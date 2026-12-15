// Plate VI: Sunken Jade Tea Pavilion (Set III · Inspector · 12 clues · 130s)
import {
  applyAtelierPaper, drawBackdrop, drawIsoBox, drawIsoBridge, drawIsoCylinder,
  drawIsoDustMotes, drawIsoLantern, drawIsoPlinth, drawIsoRoof, drawIsoTree, drawIsoWater, isoProject,
} from '../engine/isoRenderer.js';

const P = (wx, wy, wz = 0) => isoProject(wx, wy, wz);
const ANOMALIES = [
  { id: 'pagoda-finial', ...P(-1.0, -2.2, 5.2), hitRadius: 28, label: 'Pagoda Roof Finial', category: 'chromatic', clue: 'The curved pagoda crest finial shifts from gold to vermilion red.' },
  { id: 'eave-lanterns', ...P(0.8, -1.0, 2.8), hitRadius: 30, label: 'Pavilion Eave Lanterns', category: 'count', clue: 'Three glowing red paper lanterns hang beneath the tea eaves instead of two.' },
  { id: 'sakura-bloom', ...P(-4.0, -2.2, 2.1), hitRadius: 28, label: 'Sakura Cherry Tree', category: 'chromatic', clue: 'The cherry blossom canopy shifts from sakura pink to ivory white.' },
  { id: 'teapot-steam', ...P(0.3, 0.2, 1.1), hitRadius: 26, label: 'Cast-Iron Tetsubin', category: 'lighting', clue: 'The rising tea kettle steam wisps vanish above the low deck.' },
  { id: 'celadon-cups', ...P(2.2, 0.0, 0.7), hitRadius: 26, label: 'Lacquer Tea Tray Cups', category: 'count', clue: 'Four celadon teacups sit on the serving deck instead of three.' },
  { id: 'shoji-glow', ...P(-2.2, -0.8, 1.3), hitRadius: 26, label: 'Shoji Paper Screen', category: 'lighting', clue: 'The shoji lattice room turns dark instead of glowing warm cream.' },
  { id: 'drum-bridge', ...P(0.2, 2.7, 0.5), hitRadius: 26, label: 'Lacquer Drum Bridge', category: 'count', clue: 'The crimson arch bridge carries 4 gold rail posts instead of 3.' },
  { id: 'stone-toro', ...P(-3.6, 1.4, 1.4), hitRadius: 28, label: 'Stone Toro Lantern', category: 'lighting', clue: 'The moss-covered stone garden lantern light is snuffed out.' },
  { id: 'bonsai-pine', ...P(3.6, -1.4, 1.6), hitRadius: 28, label: 'Terrace Pine Bonsai', category: 'architecture', clue: 'The terrace pine changes silhouette to a tall slim cypress.' },
  { id: 'pond-lotus', ...P(-2.0, 3.6, 0.1), hitRadius: 26, label: 'Floating Pond Lotus', category: 'chromatic', clue: 'The floating water lotus blooms golden yellow instead of pink.' },
  { id: 'golden-koi', ...P(3.0, 2.6, 0.1), hitRadius: 26, label: 'Jade Pond Koi', category: 'reflection', clue: 'Two golden koi swim beneath the surface instead of one.' },
  { id: 'bamboo-grove', ...P(3.8, -4.1, 1.8), hitRadius: 30, label: 'Misty Bamboo Grove', category: 'count', clue: 'Four bamboo stalks rise behind the pavilion instead of three.' },
];

export const plateTeaPavilion = {
  id: 'teapavilion',
  index: 6,
  set: 'Set III',
  title: 'Sunken Jade Tea Pavilion',
  subtitle: 'Misty Bamboo Garden · Koi Pond',
  difficulty: 'Inspector',
  timeLimitSec: 130,
  seed: 606,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawBackdrop(ctx, w, h, {
      skyTop: '#a9d1c0', skyMid: '#dcece2', skyBot: '#b6d6c6',
      clouds: 'rgba(255,255,255,0.58)', hills: 'rgba(72,126,104,0.34)', seed: this.seed,
    });

    drawIsoPlinth(ctx, 10, 10, 1.4, '#3a6e60', '#24473d', '#162d26');
    drawIsoWater(ctx, -4.6, 0.6, 0.04, 9.2, 4.0, { deep: '#144d53', shallow: '#257982', shimmer: 'rgba(255,248,220,0.32)' });

    // Misty Bamboo Grove back-right (Anomaly 12: 3 vs 4 stalks)
    const stalkCount = diff('bamboo-grove') ? 4 : 3;
    for (let i = 0; i < stalkCount; i++) {
      drawIsoCylinder(ctx, 3.3 + i * 0.34, -4.1, 0, 3.5, 3.2, { top: '#86efac', light: '#4ade80', dark: '#15803d' });
    }

    // Wooden Tea Deck & Vermilion Lacquer Pavilion
    drawIsoBox(ctx, -2.6, -4.0, 0, 4.8, 3.2, 0.5, { top: '#a47148', left: '#7c4d2b', right: '#523219' });
    drawIsoBox(ctx, -2.2, -3.6, 0.5, 3.2, 2.4, 2.1, {
      top: '#f4e6cf',
      left: diff('shoji-glow') ? '#475569' : '#fef3c7',
      right: '#b91c1c', edge: '#7f1d1d', shadow: true,
    });
    drawIsoRoof(ctx, -2.5, -3.9, 2.6, 3.8, 3.0, 1.9, { left: '#1e3a3a', right: '#0f2424', back: '#0a1818', gable: '#b91c1c', ribs: '#d4a64a' }, 'x');
    drawIsoCylinder(ctx, -1.0, -2.2, 4.5, 6, 0.8, {
      top: diff('pagoda-finial') ? '#dc2626' : '#fbbf24',
      light: diff('pagoda-finial') ? '#b91c1c' : '#d4a64a',
      dark: '#78350f',
    });

    // Eave Red Paper Lanterns (Anomaly 2: 2 vs 3)
    const eaveXs = diff('eave-lanterns') ? [0.2, 0.8, 1.4] : [0.4, 1.2];
    for (const lx of eaveXs) {
      drawIsoLantern(ctx, lx, -1.0, 2.8, 0.72, '#231914', '#ef4444', true, false);
    }

    // Cast-Iron Tetsubin Teapot & Steam (Anomaly 4) + Celadon Cups (Anomaly 5)
    drawIsoCylinder(ctx, 0.3, 0.2, 0.5, 8, 0.45, { top: '#334155', light: '#475569', dark: '#0f172a' });
    if (!diff('teapot-steam')) {
      const tp = P(0.3, 0.2, 1.1);
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(tp.x, tp.y); ctx.quadraticCurveTo(tp.x - 6, tp.y - 10, tp.x + 3, tp.y - 20); ctx.stroke();
      ctx.restore();
    }
    const cupCount = diff('celadon-cups') ? 4 : 3;
    for (let i = 0; i < cupCount; i++) {
      drawIsoCylinder(ctx, 1.7 + i * 0.34, 0.0, 0.5, 3.5, 0.22, { top: '#a7f3d0', light: '#6ee7b7', dark: '#059669' });
    }

    // Sakura Tree (Anomaly 3) & Terrace Bonsai (Anomaly 9)
    drawIsoTree(ctx, -4.0, -2.2, 0, 1.1, 'canopy', [
      diff('sakura-bloom') ? '#fffbeb' : '#f9a8d4',
      diff('sakura-bloom') ? '#e2e8f0' : '#db2777',
    ], this.seed + 3);
    drawIsoTree(ctx, 3.6, -1.4, 0, 0.9, diff('bonsai-pine') ? 'cypress' : 'pine', ['#2d6a4f', '#1b4332'], this.seed + 5);

    // Drum Bridge (Anomaly 7) & Stone Toro Lantern (Anomaly 8)
    drawIsoBridge(ctx, 0.0, 1.5, 0.05, 2.5, 1.0, { deck: '#b91c1c', rail: '#7f1d1d', accent: '#fbbf24' }, 'y', diff('drum-bridge') ? 4 : 3);
    drawIsoLantern(ctx, -3.6, 1.4, 0, 1.0, '#64748b', '#fde047', !diff('stone-toro'), true);

    // Pond Lotus (Anomaly 10) & Koi (Anomaly 11)
    const lp = P(-2.0, 3.6, 0.1);
    ctx.save(); ctx.fillStyle = '#2d6a4f'; ctx.beginPath(); ctx.ellipse(lp.x, lp.y, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = diff('pond-lotus') ? '#facc15' : '#f472b6'; ctx.beginPath(); ctx.arc(lp.x, lp.y - 4, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore();

    const kp = P(3.0, 2.6, 0.1);
    ctx.save(); ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.ellipse(kp.x, kp.y, 9, 4, 0.2, 0, Math.PI * 2); ctx.fill();
    if (diff('golden-koi')) { ctx.beginPath(); ctx.ellipse(kp.x + 16, kp.y - 8, 8, 3.5, -0.3, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();

    drawIsoDustMotes(ctx, 80, 60, 360, 310, 18, '#fbcfe8', this.seed + 13);
    applyAtelierPaper(ctx, w, h, this.seed, 0.16);
  },
};
