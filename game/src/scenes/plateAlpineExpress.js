// Plate V: Grand Orient Alpine Dining Car (Set III · Inspector · Curated 14 / Pool 15 · 130s)
import {
  A, drawArchedWindow, drawChandelier, drawClock, drawCreature, drawFramedArt,
  drawLantern, drawPastryStand, drawPottedPlant, drawRoomShell, drawSignboard,
  drawTable, drawVase, drawVignettePaper,
} from '../engine/painterEngine.js';

const ANOMALIES = [
  A('alpine-moon', 112, 124, 28, 'Alpine Peak Moon', 'reflection', 'The winter moon outside the west carriage window shifts from crescent to full.'),
  A('carriage-clock', 300, 84, 28, 'Express Brass Clock', 'signage', 'The central Art Deco carriage clock reads 7:20 instead of 10:10.'),
  A('west-sconce', 204, 128, 28, 'West Art Deco Sconce', 'lighting', 'The brass carriage wall sconce on the left pillar is turned off.'),
  A('east-sconce', 396, 128, 28, 'East Art Deco Sconce', 'lighting', 'The east brass wall sconce glows emerald instead of warm amber.'),
  A('alpine-poster', 300, 196, 28, 'Zermatt Travel Poster', 'chromatic', 'The framed mountain travel poster shifts its sun from gold to crimson.'),
  A('luggage-hatbox', 486, 76, 28, 'Overhead Hatbox', 'chromatic', 'The striped luggage hatbox on the brass rack changes from burgundy to teal.'),
  A('carriage-plaque', 300, 274, 28, 'Carriage Brass Plaque', 'signage', 'The dining car nameplate reads CAR IV instead of ORIENT.'),
  A('table-lamp-l', 108, 342, 28, 'West Table Lamp', 'lighting', 'The shaded brass lamp on the left dining table is extinguished.'),
  A('table-pastry', 196, 368, 28, 'Silver Pastry Tier', 'count', 'Three iced scones sit on the left dining stand instead of two.'),
  A('table-vase-r', 422, 356, 28, 'East Table Rose Vase', 'chromatic', 'The crystal dining vase on the right shifts from cobalt to emerald.'),
  A('table-lamp-r', 506, 342, 28, 'East Table Lamp', 'chromatic', 'The right dining lamp shade switches from amber gold to ruby red.'),
  A('aisle-cat', 300, 492, 28, 'Sleeping Passenger Cat', 'reflection', 'The tuxedo cat napping on the crimson aisle runner faces the opposite way.'),
  A('floor-plant-l', 74, 506, 28, 'Corner Brass Planter', 'chromatic', 'The foreground brass palm pot bears crimson berries instead of gold.'),
  A('window-owl', 488, 222, 28, 'Snowy Sill Owl', 'reflection', 'The snowy owl perched outside the east window shifts its eye tint.'),
  // Pool slot 15
  A('ceiling-chandelier', 112, 66, 28, 'Dining Ceiling Fixture', 'count', 'Only two bulbs glow on the west ceiling fixture instead of three.'),
];

export const plateAlpineExpress = {
  id: 'alpineexpress',
  index: 5,
  set: 'Set III',
  title: 'Grand Orient Alpine Dining Car',
  subtitle: 'Vintage Express Carriage · Winter Night',
  difficulty: 'Inspector',
  curatedCount: 14,
  timeLimitSec: 130,
  seed: 505,
  anomalies: ANOMALIES,
  render(ctx, w, h, variant, activeIds = null) {
    const diff = (id) => variant === 'forgery' && (!activeIds || activeIds.has(id));
    drawRoomShell(ctx, w, h, {
      ceilH: 48, floorY: 392, wallTop: '#5e1d26', wallBot: '#421219', wallPattern: 'stripe',
      stripeCol: 'rgba(253,230,138,0.06)', wainscot: '#4e2c18', wainscotH: 88, trim: '#d4a64a',
      ceilCol: '#2b1810', floorTop: '#7a5233', floorBot: '#4c301c', floorStyle: 'checker',
      checkerCol: 'rgba(255,245,220,0.12)',
      rug: { x: 222, y: 416, w: 156, h: 144, col: '#7f1d1d', border: '#eab308' },
    });

    // Panoramic Alpine Snow Windows (left & right)
    drawArchedWindow(ctx, 36, 94, 150, 174, {
      rect: true, frame: '#5c341d', sill: '#8c5a32', cols: 2, rows: 2, curtain: '#7f1d1d',
      sky: { top: '#0f1c38', mid: '#1e3a5f', bot: '#93c5fd', stars: 32, moon: { x: 76, y: 30, r: 14, crescent: !diff('alpine-moon') }, mountains: '#dbeafe', seed: 505 },
    });
    drawArchedWindow(ctx, 414, 94, 150, 174, {
      rect: true, frame: '#5c341d', sill: '#8c5a32', cols: 2, rows: 2, curtain: '#7f1d1d',
      sky: { top: '#0f1c38', mid: '#1e3a5f', bot: '#93c5fd', stars: 32, mountains: '#e2e8f0', seed: 507 },
    });

    // Overhead Brass Luggage Racks + Anomaly 6 (Hatbox) + Anomaly 15 (Ceiling Fixture)
    ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 2.6;
    ctx.strokeRect(420, 68, 132, 18);
    ctx.save(); ctx.fillStyle = diff('luggage-hatbox') ? '#0d9488' : '#881337'; ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.4;
    ctx.fillRect(466, 62, 40, 26); ctx.strokeRect(466, 62, 40, 26);
    ctx.fillStyle = '#fde68a'; ctx.fillRect(466, 72, 40, 5); ctx.restore();
    drawChandelier(ctx, 112, 66, 48, 3, diff('ceiling-chandelier') ? 2 : 3);

    // Anomaly 2: Art Deco Clock + Anomaly 5: Alpine Poster + Anomaly 7: Carriage Plaque
    drawClock(ctx, 300, 84, 24, diff('carriage-clock') ? 220 : 300, diff('carriage-clock') ? 120 : 60);
    drawFramedArt(ctx, 268, 162, 64, 68, 'mountain', { accent: diff('alpine-poster') ? '#ef4444' : '#f59e0b' });
    drawSignboard(ctx, 258, 262, 84, 24, diff('carriage-plaque') ? 'CAR IV' : 'ORIENT', '#2b1812', '#fde68a');

    // Anomaly 3 & 4: Pillar Art Deco Sconces
    drawLantern(ctx, 204, 128, 0.9, { round: true, lit: !diff('west-sconce'), body: '#fde047' });
    drawLantern(ctx, 396, 128, 0.9, {
      round: true, lit: true,
      body: diff('east-sconce') ? '#10b981' : '#fde047',
      glow: diff('east-sconce') ? 'rgba(16,185,129,0.75)' : 'rgba(253,224,71,0.75)',
    });

    // Anomaly 14: Snowy Owl on East Window Sill
    drawCreature(ctx, 488, 222, 'owl', '#e2e8f0', diff('window-owl'), 1.0);

    // Left Dining Table + Anomaly 8 (Lamp) + Anomaly 9 (Pastry Stand)
    drawTable(ctx, 46, 376, 190, 74, { top: '#5c341d', cloth: '#fef8e7' });
    drawLantern(ctx, 108, 342, 0.9, { lit: !diff('table-lamp-l'), body: '#fbbf24', cap: '#b45309' });
    drawPastryStand(ctx, 196, 368, diff('table-pastry') ? 3 : 2, '#be123c');

    // Right Dining Table + Anomaly 10 (Vase) + Anomaly 11 (Lamp)
    drawTable(ctx, 364, 376, 190, 74, { top: '#5c341d', cloth: '#fef8e7' });
    drawVase(ctx, 422, 356, 0.92, diff('table-vase-r') ? '#10b981' : '#2563eb', '#fde68a', [[-5, -24, '#f43f5e'], [5, -24, '#fb7185']]);
    drawLantern(ctx, 506, 342, 0.9, {
      lit: true, body: diff('table-lamp-r') ? '#ef4444' : '#fbbf24',
      glow: diff('table-lamp-r') ? 'rgba(239,68,68,0.65)' : 'rgba(251,191,36,0.65)', cap: '#78350f',
    });

    // Anomaly 12: Tuxedo Cat + Anomaly 13: Corner Planter
    drawCreature(ctx, 300, 492, 'cat', '#1e293b', diff('aisle-cat'), 1.2);
    drawPottedPlant(ctx, 74, 512, 1.0, { pot: '#c89b3c', leafCol: '#166534', bloom: diff('floor-plant-l') ? '#ef4444' : '#fbbf24' });
    drawPottedPlant(ctx, 528, 512, 0.92, { pot: '#c89b3c', leafCol: '#166534' });

    drawVignettePaper(ctx, w, h, this.seed, 0.17);
  },
};
