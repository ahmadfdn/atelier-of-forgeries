// Plate II: Horologist's Midnight Clockshop (Set I · Apprentice · Curated 10 / Pool 15 · 115s)
import {
  A, drawArchedWindow, drawBookshelf, drawChandelier, drawClock, drawCreature, drawFramedArt,
  drawGear, drawGrandfatherClock, drawLantern, drawPotionRow, drawRoomShell, drawSignboard,
  drawTable, drawVase, drawVignettePaper,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('crescent-moon', 266, 112, 28, 'Midnight Crescent Moon', 'reflection', 'The midnight moon through the Gothic arch shifts from a crescent to a full orb.'),
  A('master-clock', 96, 186, 28, 'Grandfather Master Dial', 'signage', 'The towering grandfather clock reads 2:40 instead of 10:10.'),
  A('wall-clock-r', 472, 118, 28, 'Regulator Wall Clock', 'signage', 'The east brass regulator clock changes from 9:00 to 6:20.'),
  A('sill-owl', 356, 264, 28, 'Watchman Sill Owl', 'reflection', 'The nocturnal owl perched on the stone sill shifts its eyes from amber to ice blue.'),
  A('banker-lamp', 454, 368, 28, 'Horologist Banker Lamp', 'lighting', 'The glowing workbench banker lamp shifts from emerald green to amber gold.'),
  A('brass-gears', 526, 238, 28, 'Escapement Wall Gears', 'count', 'Three interlocking brass gears hang on the wall instead of two.'),
  A('chandelier-flame', 162, 82, 28, 'Workshop Brass Chandelier', 'lighting', 'The third candle on the brass chandelier is snuffed out.'),
  A('oil-vials', 356, 392, 28, 'Lubricant Glass Vials', 'count', 'Four watchmaker oil vials line the bench instead of three.'),
  A('shop-cat', 174, 496, 28, 'Midnight Workshop Cat', 'reflection', 'The charcoal workshop cat on the carpet faces the opposite way.'),
  A('pendulum-bob', 96, 306, 32, 'Brass Clock Pendulum', 'reflection', 'The grandfather clock pendulum swings right instead of left.'),
  // Pool slots 11-15
  A('celestial-art', 416, 214, 28, 'Framed Solar Chart', 'chromatic', 'The framed astronomical chart shifts its central sun from gold to crimson.'),
  A('entry-lantern', 544, 108, 28, 'East Wall Sconce', 'lighting', 'The east iron wall lantern is extinguished.'),
  A('bench-vase', 542, 392, 26, 'Tools Ceramic Jar', 'chromatic', 'The bench tool crock switches from cobalt blue to terracotta red.'),
  A('guild-sign', 254, 320, 28, 'Horology Guild Crest', 'signage', 'The brass workshop nameplate reads TEMPS instead of HORUS.'),
  A('floor-gear', 422, 512, 28, 'Spare Floor Cogwheel', 'chromatic', 'The spare cogwheel resting on the floorboards shifts from brass to copper red.'),
];

export const plateClockshop = {
  id: 'clockshop',
  index: 2,
  set: 'Set I',
  title: "Horologist's Midnight Clockshop",
  subtitle: 'Antique Swiss Watchmaker Study · Midnight',
  difficulty: 'Apprentice',
  curatedCount: 10,
  timeLimitSec: 115,
  seed: 202,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    drawRoomShell(ctx, w, h, {
      ceilH: 44, floorY: 406, wallTop: '#1b2845', wallBot: '#243456', wallPattern: 'stripe',
      stripeCol: 'rgba(255,235,190,0.05)', wainscot: '#3e2618', wainscotH: 88, trim: '#c89b3c',
      ceilCol: '#18100c', floorTop: '#4e311d', floorBot: '#2f1c10',
      rug: { x: 132, y: 454, w: 324, h: 98, col: '#6d1d26', border: '#d4a64a' },
    });

    // Gothic Arched Moonlit Window (Anomaly 1: crescent vs full moon)
    drawArchedWindow(ctx, 212, 54, 176, 224, {
      frame: '#2b1c14', sill: '#5c3c24', cols: 2, rows: 3, curtain: '#4c1d28',
      sky: {
        top: '#0a1329', mid: '#152749', bot: '#1e3a5f', stars: 44,
        moon: { x: 54, y: 58, r: 16, crescent: !diff('crescent-moon') },
        skyline: '#0c172e', seed: 202,
      },
      beam: 'rgba(186,230,253,0.12)',
    });

    // Grandfather Clock on Left (Anomaly 2: dial hands + Anomaly 10: pendulum swing)
    drawGrandfatherClock(ctx, 58, 128, 76, 278, diff('master-clock') ? 80 : 300, diff('master-clock') ? 240 : 60, {
      wood: '#4d2b16', pendulumOffset: diff('pendulum-bob') ? 11 : -11,
    });

    // Wall Bookshelf & Parts Cabinet
    drawBookshelf(ctx, 146, 276, 62, 130, { wood: '#4a2b18', rows: 3, seed: 204 });

    // Anomaly 7: Overhead Chandelier (3 vs 2 lit)
    drawChandelier(ctx, 162, 82, 52, 3, diff('chandelier-flame') ? 2 : 3);

    // Anomaly 3: Regulator Wall Clock
    drawClock(ctx, 472, 118, 25, diff('wall-clock-r') ? 185 : 270, diff('wall-clock-r') ? 120 : 0, { rim: '#d4a64a' });

    // Anomaly 12: East Wall Sconce
    drawLantern(ctx, 544, 108, 0.92, { chain: true, lit: !diff('entry-lantern'), body: '#fbbf24' });

    // Anomaly 11: Framed Solar Chart
    drawFramedArt(ctx, 392, 186, 48, 56, 'sun', { accent: diff('celestial-art') ? '#ef4444' : '#fbbf24' });

    // Anomaly 6: Interlocking Wall Gears (2 vs 3)
    drawGear(ctx, 514, 244, 18, 10, '#d4a64a');
    drawGear(ctx, 540, 232, 12, 8, '#b88b3a');
    if (diff('brass-gears')) drawGear(ctx, 522, 218, 10, 8, '#fde047');

    // Anomaly 4: Watchman Owl on Window Sill
    drawCreature(ctx, 356, 264, 'owl', '#7c5a40', diff('sill-owl'), 1.05);

    // Anomaly 14: Horology Guild Signboard
    drawSignboard(ctx, 218, 308, 72, 24, diff('guild-sign') ? 'TEMPS' : 'HORUS', '#24150e', '#fde68a');

    // Horologist Workbench (right) + Anomaly 5 (Banker Lamp) + Anomaly 8 (Vials) + Anomaly 13 (Tool Jar)
    drawTable(ctx, 326, 404, 242, 76, { top: '#6e4225', leg: '#3d2313' });
    // Banker's Lamp
    ctx.save(); ctx.translate(454, 386);
    ctx.fillStyle = '#c89b3c'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
    ctx.fillRect(-10, 12, 20, 6); ctx.strokeRect(-10, 12, 20, 6);
    ctx.fillRect(-2.5, -10, 5, 22); ctx.strokeRect(-2.5, -10, 5, 22);
    const lGlow = diff('banker-lamp') ? 'rgba(251,191,36,0.5)' : 'rgba(16,185,129,0.5)';
    const lg = ctx.createRadialGradient(0, -14, 3, 0, -14, 34); lg.addColorStop(0, lGlow); lg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(0, -14, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = diff('banker-lamp') ? '#f59e0b' : '#10b981';
    ctx.beginPath(); ctx.moveTo(-18, -8); ctx.lineTo(-11, -22); ctx.lineTo(11, -22); ctx.lineTo(18, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Oil Vials (3 vs 4)
    const vials = ['#38bdf8', '#f59e0b', '#a855f7'];
    if (diff('oil-vials')) vials.push('#22c55e');
    drawPotionRow(ctx, 336, 396, vials);

    // Tool Jar
    drawVase(ctx, 542, 390, 0.9, diff('bench-vase') ? '#dc2626' : '#2563eb', '#eab308');

    // Anomaly 9: Midnight Workshop Cat on Carpet
    drawCreature(ctx, 174, 496, 'cat', '#334155', diff('shop-cat'), 1.2);

    // Anomaly 15: Spare Floor Cogwheel
    drawGear(ctx, 422, 512, 17, 10, diff('floor-gear') ? '#dc2626' : '#d4a64a');

    drawVignettePaper(ctx, w, h, this.seed, 0.2);
  },
};
