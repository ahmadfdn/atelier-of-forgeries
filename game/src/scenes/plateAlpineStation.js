// Plate V: Grand Orient Alpine Station (Set III · Inspector · 12 clues · 125s)
import {
  applyAtelierPaper, drawBackdrop, drawIsoBox, drawIsoClock, drawIsoCylinder,
  drawIsoDustMotes, drawIsoLantern, drawIsoPlinth, drawIsoRoof, drawIsoTree, isoProject,
} from '../engine/isoRenderer.js';

const P = (wx, wy, wz = 0) => isoProject(wx, wy, wz);
const ANOMALIES = [
  { id: 'alpine-moon', x: 408, y: 74, hitRadius: 28, label: 'Alpine Peak Moon', category: 'reflection', clue: 'The full alpine moon narrows into a glowing crescent.' },
  { id: 'station-clock', ...P(-2.4, -3.0, 4.2), hitRadius: 26, label: 'Station Gable Clock', category: 'signage', clue: 'The arched station clock reads 4:30 instead of 10:10.' },
  { id: 'canopy-trim', ...P(0.4, -2.0, 3.2), hitRadius: 30, label: 'Station Porch Canopy', category: 'chromatic', clue: 'The entrance porch roof awning shifts from copper bronze to frost teal.' },
  { id: 'loco-smoke', ...P(-3.4, 0.2, 3.3), hitRadius: 28, label: 'Locomotive Steam Plume', category: 'lighting', clue: 'The white steam plume vanishes above the locomotive funnel.' },
  { id: 'headlamp-beam', ...P(-4.0, 1.0, 1.1), hitRadius: 26, label: 'Brass Engine Headlamp', category: 'lighting', clue: 'The locomotive headlamp shifts from warm amber to icy cyan.' },
  { id: 'dining-windows', ...P(0.6, 1.2, 1.25), hitRadius: 32, label: 'Pullman Window Lamps', category: 'count', clue: 'Three illuminated Pullman car windows glow instead of four.' },
  { id: 'car-plaque', ...P(2.6, 0.4, 0.9), hitRadius: 26, label: 'Carriage Number Plate', category: 'signage', clue: 'The crimson carriage number badge changes from gold to emerald.' },
  { id: 'platform-signal', ...P(3.8, -0.5, 2.8), hitRadius: 28, label: 'Railway Semaphore Arm', category: 'architecture', clue: 'The tall signal semaphore arm tilts down instead of horizontal.' },
  { id: 'platform-lamp', ...P(3.6, 3.4, 1.6), hitRadius: 26, label: 'Platform Gas Lantern', category: 'lighting', clue: 'The foreground station gas lamp is extinguished.' },
  { id: 'luggage-trolley', ...P(-0.4, 3.6, 0.7), hitRadius: 26, label: 'Brass Luggage Trolley', category: 'chromatic', clue: 'The leather valise trunk swaps from saddle tan to royal crimson.' },
  { id: 'snow-pines', ...P(3.9, -3.5, 1.0), hitRadius: 30, label: 'Snowy Ridge Pines', category: 'count', clue: 'Three snow-capped alpine pines stand behind the platform instead of two.' },
  { id: 'rail-crates', ...P(-3.4, 3.6, 0.6), hitRadius: 26, label: 'Platform Mail Crates', category: 'count', clue: 'Two postal crates sit stacked by the tracks instead of one.' },
];

export const plateAlpineStation = {
  id: 'alpinestation',
  index: 5,
  set: 'Set III',
  title: 'Grand Orient Alpine Station',
  subtitle: 'Snowy Night Platform · First Class',
  difficulty: 'Inspector',
  timeLimitSec: 125,
  seed: 505,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawBackdrop(ctx, w, h, {
      skyTop: '#0b152b', skyMid: '#182b4d', skyBot: '#29426b',
      stars: 52, moon: { x: 408, y: 74, crescent: diff('alpine-moon') },
      hills: 'rgba(18,32,58,0.65)', seed: this.seed,
    });

    drawIsoPlinth(ctx, 10, 10, 1.4, '#cbd5e1', '#64748b', '#475569', 'rgba(71,85,105,0.28)');

    // Railway tracks along front-left-to-right axis
    ctx.save(); ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.6;
    for (const wy of [-0.1, 1.1]) {
      const a = P(-4.6, wy, 0.04), b = P(4.6, wy, 0.04);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.restore();

    // Station Canopy Building (back)
    drawIsoBox(ctx, -3.6, -4.2, 0, 6.2, 2.4, 2.6, { top: '#e2e8f0', left: '#94a3b8', right: '#64748b', shadow: true });
    drawIsoRoof(ctx, -3.6, -4.2, 2.6, 6.2, 2.4, 1.5, {
      left: '#b45309', right: '#78350f', back: '#1e293b', gable: '#cbd5e1', ribs: '#d4a64a',
    }, 'x');
    drawIsoRoof(ctx, -0.4, -2.6, 2.6, 1.8, 1.2, 0.9, {
      left: diff('canopy-trim') ? '#14b8a6' : '#d97706',
      right: diff('canopy-trim') ? '#0f766e' : '#92400e',
      back: '#1e293b', gable: '#fde68a',
    }, 'x');
    drawIsoClock(ctx, -2.4, -3.0, 4.2, 13, diff('station-clock') ? 135 : 300, diff('station-clock') ? 180 : 60);

    // Locomotive Engine & Crimson Pullman Dining Car
    drawIsoBox(ctx, -4.0, -0.4, 0.1, 2.0, 1.6, 1.8, { top: '#334155', left: '#1e293b', right: '#0f172a', shadow: true });
    drawIsoCylinder(ctx, -3.4, 0.2, 1.9, 7, 0.9, { top: '#d4a64a', light: '#334155', dark: '#0f172a' });
    if (!diff('loco-smoke')) {
      const sm = P(-3.4, 0.2, 3.2);
      ctx.save(); ctx.fillStyle = 'rgba(226,232,240,0.75)';
      for (const [ox, oy, r] of [[0, 0, 8], [8, -12, 10], [18, -22, 12]]) { ctx.beginPath(); ctx.arc(sm.x + ox, sm.y + oy, r, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    // Engine Headlamp (Anomaly 5)
    const hl = P(-4.0, 1.0, 1.1);
    ctx.save(); ctx.fillStyle = diff('headlamp-beam') ? '#38bdf8' : '#fde047'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(hl.x, hl.y, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();

    // Pullman Dining Carriage (burgundy & gold)
    drawIsoBox(ctx, -1.6, -0.4, 0.1, 4.8, 1.6, 1.9, { top: '#d4a64a', left: '#7f1d1d', right: '#581111', shadow: true });
    const winCount = diff('dining-windows') ? 3 : 4;
    for (let i = 0; i < winCount; i++) {
      const wp = P(-0.8 + i * 0.65, 1.22, 1.25);
      ctx.save(); ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 1.4;
      ctx.fillRect(wp.x - 6, wp.y - 7, 12, 14); ctx.strokeRect(wp.x - 6, wp.y - 7, 12, 14); ctx.restore();
    }
    // Carriage Plaque (Anomaly 7)
    const pl = P(2.6, 0.4, 0.9);
    ctx.save(); ctx.fillStyle = diff('car-plaque') ? '#10b981' : '#eab308'; ctx.strokeStyle = '#231914'; ctx.lineWidth = 1.3;
    ctx.fillRect(pl.x - 9, pl.y - 6, 18, 12); ctx.strokeRect(pl.x - 9, pl.y - 6, 18, 12); ctx.restore();

    // Railway Semaphore Signal (Anomaly 8)
    const sg = P(3.8, -0.5, 0);
    ctx.save(); ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(sg.x, sg.y); ctx.lineTo(sg.x, sg.y - 54); ctx.stroke();
    ctx.translate(sg.x, sg.y - 48);
    if (diff('platform-signal')) ctx.rotate(0.65);
    ctx.fillStyle = '#dc2626'; ctx.fillRect(0, -4, 24, 8);
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(14, -4, 5, 8);
    ctx.restore();

    // Platform Lamp, Luggage Trolley, Snow Pines & Mail Crates
    drawIsoLantern(ctx, 3.6, 3.4, 0, 1.0, '#1e293b', '#fde047', !diff('platform-lamp'), true);
    drawIsoBox(ctx, -0.6, 3.2, 0, 1.0, 0.8, 0.7, {
      top: diff('luggage-trolley') ? '#be123c' : '#b45309', left: '#92400e', right: '#5c2808', shadow: true,
    });
    drawIsoTree(ctx, 3.8, -3.9, 0, 0.9, 'pine', ['#1e4d40', '#113028', '#f1f5f9'], this.seed + 2);
    drawIsoTree(ctx, 3.0, -4.1, 0, 0.8, 'pine', ['#1e4d40', '#113028', '#f1f5f9'], this.seed + 4);
    if (diff('snow-pines')) drawIsoTree(ctx, 4.0, -3.3, 0, 0.7, 'pine', ['#1e4d40', '#113028', '#f1f5f9'], this.seed + 6);

    drawIsoBox(ctx, -3.6, 3.3, 0, 0.9, 0.8, 0.65, { top: '#d97706', left: '#a16207', right: '#713f12', shadow: true });
    if (diff('rail-crates')) drawIsoBox(ctx, -3.5, 3.3, 0.65, 0.7, 0.65, 0.55, { top: '#eab308', left: '#b45309', right: '#78350f' });

    drawIsoDustMotes(ctx, 90, 60, 340, 320, 22, '#e2e8f0', this.seed + 11);
    applyAtelierPaper(ctx, w, h, this.seed, 0.2);
  },
};
