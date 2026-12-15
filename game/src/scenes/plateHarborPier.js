// Plate III: Coral Harbor Bookshop Pier (Set II · Journeyman · 12 clues · 125s)
import {
  applyAtelierPaper, drawBackdrop, drawIsoAwning, drawIsoBoat, drawIsoBox,
  drawIsoCreature, drawIsoCylinder, drawIsoDustMotes, drawIsoLantern,
  drawIsoPlinth, drawIsoRoof, drawIsoTree, drawIsoWater, drawIsoWindow, isoProject,
} from '../engine/isoRenderer.js';

const P = (wx, wy, wz = 0) => isoProject(wx, wy, wz);
const ANOMALIES = [
  { id: 'harbor-gulls', x: 140, y: 92, hitRadius: 28, label: 'Sunset Harbor Gulls', category: 'count', clue: 'Three seagulls wheel over the harbor instead of two.' },
  { id: 'lighthouse-band', ...P(-3.6, -3.6, 3.5), hitRadius: 28, label: 'Headland Lighthouse', category: 'chromatic', clue: 'The rocky lighthouse dome shifts from crimson to cobalt blue.' },
  { id: 'shop-chimney', ...P(0.8, -3.4, 4.6), hitRadius: 28, label: 'Bookshop Roof Chimney', category: 'architecture', clue: 'The brick attic chimney vanishes from the coral tile roof.' },
  { id: 'pier-awning', ...P(1.4, -0.6, 1.8), hitRadius: 26, label: 'Quayside Book Awning', category: 'chromatic', clue: 'The bookshop striped awning shifts from saffron gold to crimson.' },
  { id: 'upper-window', ...P(3.6, -2.6, 2.3), hitRadius: 26, label: 'Attic Reading Window', category: 'lighting', clue: 'The side loft window lamp turns off in the forgery.' },
  { id: 'book-crates', ...P(-0.8, 0.8, 0.6), hitRadius: 26, label: 'Outdoor Folio Crates', category: 'chromatic', clue: 'The outdoor leather folio stack changes from emerald to burgundy.' },
  { id: 'pier-bollards', ...P(-3.6, 1.4, 0.4), hitRadius: 26, label: 'Timber Pier Bollards', category: 'count', clue: 'Three mooring bollards line the dock edge instead of two.' },
  { id: 'pier-lantern', ...P(4.2, 0.2, 1.5), hitRadius: 26, label: 'East Harbor Lantern', category: 'lighting', clue: 'The east quayside lantern is unlit.' },
  { id: 'sloop-pennant', ...P(-0.2, 4.1, 1.4), hitRadius: 28, label: 'Moored Sloop Pennant', category: 'reflection', clue: 'The sloop sailboat faces the opposite direction along the quay.' },
  { id: 'cargo-barrel', ...P(3.8, 2.4, 0.6), hitRadius: 26, label: 'Tarred Pier Barrel', category: 'count', clue: 'Two oak cargo barrels sit beside the dock instead of one.' },
  { id: 'dock-cat', ...P(1.2, 2.5, 0.1), hitRadius: 24, label: 'Harbor Pier Cat', category: 'chromatic', clue: 'The dockside cat fur shifts from slate grey to warm ginger.' },
  { id: 'cypress-tree', ...P(-4.1, -1.0, 1.5), hitRadius: 28, label: 'Coastal Pine Tree', category: 'architecture', clue: 'The coastal tree changes from slender cypress to round canopy.' },
];

export const plateHarborPier = {
  id: 'harborpier',
  index: 3,
  set: 'Set II',
  title: 'Coral Harbor Bookshop Pier',
  subtitle: 'Quayside Folio Wharf · Sunset',
  difficulty: 'Journeyman',
  timeLimitSec: 125,
  seed: 303,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawBackdrop(ctx, w, h, {
      skyTop: '#2b4560', skyMid: '#d96e57', skyBot: '#f3c18c',
      sun: { x: 410, y: 120, r: 120 }, clouds: 'rgba(255,228,196,0.45)', hills: 'rgba(42,74,88,0.35)', seed: this.seed,
    });
    const gulls = [[124, 90], [156, 86]];
    if (diff('harbor-gulls')) gulls.push([140, 108]);
    ctx.save(); ctx.strokeStyle = '#263849'; ctx.lineWidth = 2;
    for (const [gx, gy] of gulls) {
      ctx.beginPath(); ctx.moveTo(gx - 7, gy + 2); ctx.quadraticCurveTo(gx - 3, byFix(gy), gx, gy);
      ctx.quadraticCurveTo(gx + 3, byFix(gy), gx + 7, gy + 2); ctx.stroke();
    }
    ctx.restore();
    function byFix(y) { return y - 4; }

    drawIsoPlinth(ctx, 10, 10, 1.4, '#c4956a', '#8c5e3c', '#5c3a21', 'rgba(65,38,18,0.28)');
    drawIsoWater(ctx, -4.8, 2.4, 0.04, 9.6, 2.4, { deep: '#164e63', shallow: '#2a9d8f', shimmer: 'rgba(254,215,170,0.4)' });

    // Rocky Lighthouse Islet (back-left)
    drawIsoCylinder(ctx, -3.6, -3.6, 0, 18, 0.8, { top: '#94a3b8', light: '#64748b', dark: '#334155' });
    drawIsoCylinder(ctx, -3.6, -3.6, 0.8, 11, 2.7, {
      top: diff('lighthouse-band') ? '#2563eb' : '#dc2626', light: '#f8fafc', dark: '#cbd5e1',
    });
    drawIsoLantern(ctx, -3.6, -3.6, 3.8, 0.9, '#1e293b', '#fde047', true, false);

    // Two-story Cream Harbor Bookshop
    drawIsoBox(ctx, -0.4, -4.0, 0, 4.0, 3.0, 3.4, { top: '#f4e6cf', left: '#e5d1ad', right: '#c4ab82', shadow: true });
    drawIsoRoof(ctx, -0.4, -4.0, 3.4, 4.0, 3.0, 1.6, { left: '#d95b43', right: '#a83c28', back: '#822c1d', gable: '#e5d1ad' }, 'x');
    if (!diff('shop-chimney')) {
      drawIsoBox(ctx, 0.6, -3.4, 4.2, 0.7, 0.7, 1.1, { top: '#9a3412', left: '#b91c1c', right: '#7f1d1d' });
    }
    drawIsoWindow(ctx, 'right', 3.62, -3.1, 1.8, 1.1, 1.0, {
      glass: diff('upper-window') ? '#475569' : '#fde047',
      glow: diff('upper-window') ? null : 'rgba(253,224,71,0.5)',
    });
    drawIsoAwning(ctx, 'left', 0.2, -1.0, 1.5, 3.0, 1.1, diff('pier-awning') ? '#dc2626' : '#eab308', '#fffbeb', 6);

    // Outdoor Book Folio Crates (Anomaly 6)
    drawIsoBox(ctx, -1.2, 0.4, 0, 1.1, 0.9, 0.8, {
      top: diff('book-crates') ? '#9f1239' : '#059669', left: '#8b5a34', right: '#5c381c', shadow: true,
    });

    // Pier Bollards (Anomaly 7: 2 vs 3)
    const bollardXs = diff('pier-bollards') ? [-4.3, -3.6, -2.9] : [-4.1, -3.1];
    for (const bx of bollardXs) {
      drawIsoCylinder(ctx, bx, 1.4, 0, 6, 0.65, { top: '#d4a64a', light: '#5c3a21', dark: '#3a2313' });
    }

    // East Lantern (Anomaly 8)
    drawIsoLantern(ctx, 4.2, 0.2, 0, 1.0, '#334155', '#fb923c', !diff('pier-lantern'), true);

    // Moored Sloop Boat (Anomaly 9: facing direction)
    drawIsoBoat(ctx, -0.2, 4.1, 0.08, 1.0, '#7c4a2d', '#fffbeb', diff('sloop-pennant') ? -1 : 1, '#e63946');

    // Cargo Barrels (Anomaly 10: 1 vs 2)
    drawIsoCylinder(ctx, 3.8, 2.4, 0, 8, 0.85, { top: '#a47148', light: '#8b5a34', dark: '#4d2c15' });
    if (diff('cargo-barrel')) drawIsoCylinder(ctx, 4.3, 1.8, 0, 8, 0.85, { top: '#a47148', light: '#8b5a34', dark: '#4d2c15' });

    // Dock Cat (Anomaly 11) & Coastal Tree (Anomaly 12)
    drawIsoCreature(ctx, 1.2, 2.5, 0.1, 'cat', diff('dock-cat') ? '#e07a38' : '#64748b', false);
    drawIsoTree(ctx, -4.1, -1.0, 0, 0.95, diff('cypress-tree') ? 'canopy' : 'cypress', ['#2d6a4f', '#1b4332'], this.seed + 7);

    drawIsoDustMotes(ctx, 110, 90, 300, 290, 16, '#fed7aa', this.seed + 13);
    applyAtelierPaper(ctx, w, h, this.seed, 0.16);
  },
};
