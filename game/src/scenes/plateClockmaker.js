// Plate II: Clockmaker's Midnight Atelier (Journeyman - 10 anomalies - 115s)
import {
  INK, applyPaperFinish, drawBookStack, drawBrassGear, drawClockDial, drawCloudBank,
  drawDistantLandscape, drawDustMotes, drawFramedArtwork, drawGlassBottle, drawGradientRect,
  drawLightShaft, drawOpenJournal, drawSoftShadow, drawWoodPlanks, drawWoodShelf, roundRectPath,
} from '../engine/artPrimitives.js';

export const plateClockmaker = {
  id: 'clockmaker',
  index: 2,
  title: "Clockmaker's Midnight Atelier",
  subtitle: 'Upper Horology Workshop · Midnight',
  difficulty: 'Journeyman',
  timeLimitSec: 115,
  seed: 202,
  palette: ['#132238', '#c89b44', '#5c3a21', '#f5e4bc'],
  anomalies: [
    { id: 'moon-tilt', x: 224, y: 92, hitRadius: 30, label: 'Attic Crescent Moon', category: 'silhouette', clue: 'The crescent moon outside the gothic window faces the opposite horizon.' },
    { id: 'wall-bells', x: 416, y: 96, hitRadius: 32, label: 'Brass Chime Bells', category: 'count', clue: 'The upper rack displays 4 brass chime bells instead of 3.' },
    { id: 'wall-clock-hands', x: 102, y: 162, hitRadius: 32, label: 'Regulator Wall Clock', category: 'silhouette', clue: 'The brass wall clock hands read 2:40 instead of 10:10.' },
    { id: 'window-owl', x: 312, y: 228, hitRadius: 30, label: 'Night Watch Owl', category: 'detail', clue: 'The wooden owl perched on the sill opens bright amber eyes.' },
    { id: 'blueprint-numeral', x: 422, y: 212, hitRadius: 32, label: 'Gear Blueprint Plaque', category: 'detail', clue: 'The framed escapement blueprint is stamped VI instead of IV.' },
    { id: 'grandfather-pendulum', x: 84, y: 344, hitRadius: 34, label: 'Tall Case Pendulum', category: 'silhouette', clue: 'The grandfather clock brass pendulum swings to the right side.' },
    { id: 'cog-jar', x: 186, y: 324, hitRadius: 30, label: 'Emerald Oil Jar', category: 'chromatic', clue: 'The apothecary jar of watch oil shifts from amber gold to emerald green.' },
    { id: 'bench-lamp', x: 424, y: 328, hitRadius: 34, label: 'Artisan Desk Lamp', category: 'chromatic', clue: 'The shaded workbench lamp glass is ruby crimson instead of emerald.' },
    { id: 'pocket-watch', x: 322, y: 410, hitRadius: 30, label: 'Velvet Cushion Watch', category: 'detail', clue: 'The brass pocket watch lid sits snapped shut instead of open.' },
    { id: 'oil-can', x: 204, y: 484, hitRadius: 30, label: 'Copper Oiler Spout', category: 'silhouette', clue: 'The copper oiler can on the lower bench faces left instead of right.' },
  ],
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawGradientRect(ctx, 0, 0, w, 405, '#2b2019', '#1b130e');
    for (let x = 28; x < w; x += 68) {
      ctx.strokeStyle = 'rgba(15,10,7,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 405); ctx.stroke();
    }
    // Wainscot chair rail & decorative wall brass gears
    drawGradientRect(ctx, 0, 276, w, 8, '#5c3a21', '#342012', 1.2);
    drawBrassGear(ctx, 152, 88, 17, 9, '#a67c33');
    drawBrassGear(ctx, 166, 118, 12, 7, '#8c6426');
    drawBrassGear(ctx, 354, 134, 15, 8, '#a67c33');
    drawWoodPlanks(ctx, 0, 405, w, h - 405, '#5b3c25', '#342012', this.seed, 5);

    // Gothic Window with clouds, rooftops & clocktower silhouette
    ctx.save();
    ctx.fillStyle = '#0e1b33'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(186, 250); ctx.lineTo(186, 105); ctx.quadraticCurveTo(260, 26, 334, 105); ctx.lineTo(334, 250); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.save(); ctx.clip();
    drawCloudBank(ctx, 186, 108, 148, 42, 'rgba(71,98,145,0.35)', this.seed + 3);
    drawDistantLandscape(ctx, 186, 166, 148, 84, 'rooftops');
    ctx.restore();
    ctx.fillStyle = '#fef3c7';
    for (const [sx, sy, sr] of [[208, 128, 1.8], [282, 86, 2], [306, 148, 1.5], [244, 162, 1.4]]) {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    }
    ctx.save(); ctx.translate(224, 92);
    if (diff('moon-tilt')) ctx.scale(-1, 1);
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0e1b33'; ctx.beginPath(); ctx.arc(7, -3, 14, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#3b281a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(260, 56); ctx.lineTo(260, 250); ctx.moveTo(186, 166); ctx.lineTo(334, 166); ctx.stroke();
    ctx.fillStyle = '#6c492d'; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    roundRectPath(ctx, 176, 246, 168, 14, 3); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawLightShaft(ctx, 195, 250, 320, 250, 390, 440, 160, 440, 'rgba(147,197,253,0.14)', 'rgba(147,197,253,0)');

    // Perching Owl (Anomaly 4)
    ctx.save(); ctx.translate(312, 228);
    ctx.fillStyle = '#78573d'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 4, 13, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-10, -10); ctx.lineTo(-14, -18); ctx.lineTo(-4, -13); ctx.moveTo(10, -10); ctx.lineTo(14, -18); ctx.lineTo(4, -13); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d6c1a3'; ctx.beginPath(); ctx.arc(-5, -5, 4.5, 0, Math.PI * 2); ctx.arc(5, -5, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (diff('window-owl')) {
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(-5, -5, 3, 0, Math.PI * 2); ctx.arc(5, -5, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-5, -5, 1.3, 0, Math.PI * 2); ctx.arc(5, -5, 1.3, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-8, -5); ctx.lineTo(-2, -5); ctx.moveTo(2, -5); ctx.lineTo(8, -5); ctx.stroke();
    }
    ctx.restore();

    // Wall Chime Bells (Anomaly 2)
    drawWoodShelf(ctx, 358, 72, 120, 10, '#6c492d', '#472c18');
    for (const bx of (diff('wall-bells') ? [386, 407, 428, 449] : [392, 417, 442])) {
      ctx.save(); ctx.fillStyle = '#d4a64a'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(bx - 10, 108); ctx.quadraticCurveTo(bx - 8, 84, bx, 82); ctx.quadraticCurveTo(bx + 8, 84, bx + 10, 108); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(bx, 109, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // Wall Clock + hanging brass weights (Anomaly 3)
    ctx.save(); ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(92, 194); ctx.lineTo(92, 224); ctx.moveTo(112, 194); ctx.lineTo(112, 220); ctx.stroke();
    ctx.fillStyle = '#b58938'; ctx.fillRect(89, 222, 6, 12); ctx.fillRect(109, 218, 6, 12);
    ctx.restore();
    drawClockDial(ctx, 102, 162, 36, diff('wall-clock-hands') ? 80 : 300, diff('wall-clock-hands') ? 240 : 60);

    // Framed Gear Blueprint (Anomaly 5)
    drawFramedArtwork(ctx, 372, 166, 98, 88, '#946b3c', '#1e3a5f', (c, fx, fy, fw, fh) => {
      c.strokeStyle = 'rgba(191,219,254,0.45)'; c.lineWidth = 1.4;
      c.beginPath(); c.arc(fx + fw * 0.45, fy + fh * 0.55, 22, 0, Math.PI * 2); c.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        c.beginPath(); c.moveTo(fx + fw * 0.45 + Math.cos(a) * 18, fy + fh * 0.55 + Math.sin(a) * 18);
        c.lineTo(fx + fw * 0.45 + Math.cos(a) * 27, fy + fh * 0.55 + Math.sin(a) * 27); c.stroke();
      }
      c.fillStyle = '#e0f2fe'; c.font = '700 18px Georgia, serif'; c.textAlign = 'center';
      c.fillText(diff('blueprint-numeral') ? 'VI' : 'IV', fx + fw * 0.78, fy + 24);
    });

    // Tall Grandfather Clock (Anomaly 6)
    ctx.save(); drawSoftShadow(ctx, 84, 434, 42, 10, 0.3);
    ctx.fillStyle = '#4c2e19'; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    roundRectPath(ctx, 48, 224, 72, 206, 4); ctx.fill(); ctx.stroke();
    drawClockDial(ctx, 84, 258, 24, 30, 180, '#d4a64a', '#efe3c6');
    ctx.fillStyle = '#18100b'; ctx.fillRect(60, 296, 48, 114); ctx.strokeRect(60, 296, 48, 114);
    const pendX = diff('grandfather-pendulum') ? 96 : 72;
    ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(84, 300); ctx.lineTo(pendX, 370); ctx.stroke();
    ctx.fillStyle = '#eab308'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(pendX, 374, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Shelves + Oil Jar (Anomaly 7) + Workbench Props
    drawWoodShelf(ctx, 146, 344, 96, 10, '#784c2b', '#4d2c15');
    drawGlassBottle(ctx, 186, 344, 32, 46, 'rgba(220,242,255,0.45)', diff('cog-jar') ? '#10b981' : '#f59e0b', true);
    drawSoftShadow(ctx, 320, 444, 175, 16, 0.28);
    drawGradientRect(ctx, 146, 422, 340, 20, '#875734', '#5c381f', 1.8);
    ctx.fillStyle = '#472a15'; ctx.strokeStyle = INK;
    ctx.fillRect(162, 442, 18, 72); ctx.strokeRect(162, 442, 18, 72);
    ctx.fillRect(454, 442, 18, 72); ctx.strokeRect(454, 442, 18, 72);
    drawWoodShelf(ctx, 170, 496, 296, 10, '#6a4326', '#422814');

    // Workbench horology ledgers, open blueprint book & brass tools
    drawBookStack(ctx, 164, 422, [{ w: 12, h: 32, color: '#7c2d12' }, { w: 14, h: 36, color: '#1e3a5f' }]);
    drawOpenJournal(ctx, 250, 412, 46, 22, '#4a2c16');
    drawBrassGear(ctx, 378, 414, 10, 7, '#d4a64a');
    drawBrassGear(ctx, 396, 416, 7, 6, '#b88b3a');
    // Lower shelf coiled springs & wooden stool
    drawBrassGear(ctx, 312, 484, 13, 8, '#c89b44');
    ctx.save(); ctx.fillStyle = '#6c492d'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    roundRectPath(ctx, 360, 482, 54, 14, 3); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Desk Lamp + dust motes (Anomaly 8)
    ctx.save();
    const lampGlow = ctx.createRadialGradient(418, 348, 8, 396, 390, 96);
    lampGlow.addColorStop(0, 'rgba(253,224,71,0.38)'); lampGlow.addColorStop(1, 'rgba(253,224,71,0)');
    ctx.fillStyle = lampGlow; ctx.beginPath(); ctx.arc(396, 388, 96, 0, Math.PI * 2); ctx.fill();
    drawDustMotes(ctx, 355, 340, 80, 76, 12, '#fde68a', this.seed + 19);
    ctx.fillStyle = '#c89b44'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(438, 422, 22, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(438, 420); ctx.lineTo(438, 336); ctx.lineTo(418, 326); ctx.stroke();
    ctx.fillStyle = diff('bench-lamp') ? '#dc2626' : '#059669'; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(392, 338); ctx.quadraticCurveTo(418, 304, 446, 338); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Velvet Cushion & Pocket Watch (Anomaly 9)
    ctx.save(); ctx.fillStyle = '#7f1d1d'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    roundRectPath(ctx, 292, 404, 62, 18, 6); ctx.fill(); ctx.stroke();
    if (diff('pocket-watch')) {
      ctx.fillStyle = '#d4a64a'; ctx.beginPath(); ctx.ellipse(323, 406, 16, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(323, 406, 7, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.fillStyle = '#d4a64a'; ctx.beginPath(); ctx.ellipse(314, 392, 11, 8, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawClockDial(ctx, 324, 408, 12, 60, 300, '#d4a64a', '#fffbeb');
    }
    ctx.restore();

    // Copper Oiler Can (Anomaly 10)
    ctx.save(); ctx.translate(204, 484);
    if (diff('oil-can')) ctx.scale(-1, 1);
    ctx.fillStyle = '#c26538'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-14, 12); ctx.lineTo(14, 12); ctx.lineTo(9, -6); ctx.lineTo(-9, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(8, -2); ctx.lineTo(28, -14); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(-14, 4, 6, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.restore();
    applyPaperFinish(ctx, w, h, this.seed, 0.24);
  },
};
