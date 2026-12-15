// Plate VI: Sunken Porcelain Tea Pavilion (Grandmaster - 11 anomalies - 120s)
import { INK, applyPaperFinish, drawCloudBank, drawDistantLandscape, drawDustMotes, drawGradientRect, drawSoftShadow, drawTeaCup, roundRectPath } from '../engine/artPrimitives.js';

export const plateTeaPavilion = {
  id: 'teapavilion',
  index: 6,
  title: 'Sunken Porcelain Tea Pavilion',
  subtitle: 'Misty Jade Garden · Koi Pond',
  difficulty: 'Grandmaster',
  timeLimitSec: 120,
  seed: 606,
  palette: ['#2b7a68', '#c83e37', '#f5ebd6', '#16424a'],
  anomalies: [
    { id: 'lantern-tassels', x: 98, y: 86, hitRadius: 32, label: 'Vermilion Paper Lantern', category: 'count', clue: 'The vermilion pavilion lantern hangs 2 gold tassels instead of 1.' },
    { id: 'scroll-stamp', x: 258, y: 94, hitRadius: 36, label: 'Calligraphy Hanko Seal', category: 'detail', clue: 'The red ink artist seal sits at the top-right corner of the scroll instead of bottom-left.' },
    { id: 'shoji-blossom', x: 418, y: 96, hitRadius: 32, label: 'Sakura Shoji Shadow', category: 'count', clue: 'An extra pink sakura blossom blooms on the shoji lattice screen (3 vs 4).' },
    { id: 'bonsai-crown', x: 106, y: 212, hitRadius: 36, label: 'Ancient Pine Bonsai', category: 'silhouette', clue: 'The gnarled pine bonsai canopy leans to the left instead of the right.' },
    { id: 'teapot-steam', x: 260, y: 236, hitRadius: 32, label: 'Cast-Iron Tetsubin', category: 'detail', clue: 'The steaming kettle plume vanishes completely above the spout.' },
    { id: 'teabox-emblem', x: 414, y: 234, hitRadius: 32, label: 'Lacquer Tea Caddy', category: 'chromatic', clue: 'The carved medallion on the lacquer tea box switches from gold to jade cyan.' },
    { id: 'tray-teacups', x: 174, y: 336, hitRadius: 36, label: 'Celadon Tea Service', category: 'count', clue: 'The bamboo serving tray holds 4 celadon teacups instead of 3.' },
    { id: 'bamboo-whisk', x: 348, y: 334, hitRadius: 32, label: 'Ceremonial Bamboo Ladle', category: 'silhouette', clue: 'The bamboo water ladle rests with its scoop facing left instead of right.' },
    { id: 'bridge-posts', x: 106, y: 468, hitRadius: 36, label: 'Arched Lacquer Bridge', category: 'count', clue: 'The miniature crimson bridge rail displays 4 gold finials instead of 3.' },
    { id: 'lotus-bloom', x: 260, y: 472, hitRadius: 32, label: 'Pond Lotus Blossom', category: 'chromatic', clue: 'The floating lotus flower blooms ivory white instead of sakura pink.' },
    { id: 'pond-koi', x: 414, y: 468, hitRadius: 32, label: 'Golden Pond Koi', category: 'silhouette', clue: 'The large golden koi swims rightward toward the reeds instead of left.' },
  ],
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawGradientRect(ctx, 0, 0, w, 390, '#dcebe2', '#9ac5b0');
    drawCloudBank(ctx, 40, 42, 440, 50, 'rgba(255,255,255,0.45)', this.seed + 3);
    drawDistantLandscape(ctx, 0, 140, w, 140, 'mountains');
    ctx.strokeStyle = 'rgba(45,106,79,0.35)'; ctx.lineWidth = 7;
    for (const bx of [52, 74, 444, 470]) { ctx.beginPath(); ctx.moveTo(bx, 0); ctx.lineTo(bx + 6, 390); ctx.stroke(); }
    drawGradientRect(ctx, 18, 0, 26, 405, '#c83e37', '#8c1d18', 1.8);
    drawGradientRect(ctx, w - 44, 0, 26, 405, '#c83e37', '#8c1d18', 1.8);
    drawGradientRect(ctx, 0, 0, w, 28, '#3f281c', '#23160f', 1.8);
    ctx.save(); ctx.fillStyle = '#dc2626'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(98, 72, 22, 28, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#23160f'; ctx.fillRect(86, 42, 24, 6); ctx.fillRect(86, 98, 24, 6);
    ctx.strokeStyle = '#eab308'; ctx.lineWidth = 3;
    for (const tx of (diff('lantern-tassels') ? [91, 105] : [98])) { ctx.beginPath(); ctx.moveTo(tx, 104); ctx.lineTo(tx, 126); ctx.stroke(); }
    ctx.restore();
    ctx.save(); drawSoftShadow(ctx, 260, 104, 52, 64, 0.16);
    ctx.fillStyle = '#e7d7b8'; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    roundRectPath(ctx, 212, 36, 96, 128, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fcf6e8'; ctx.fillRect(224, 48, 72, 102); ctx.strokeRect(224, 48, 72, 102);
    ctx.strokeStyle = '#2d3748'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(232, 126); ctx.quadraticCurveTo(256, 72, 288, 124); ctx.stroke();
    ctx.fillStyle = '#dc2626';
    if (diff('scroll-stamp')) ctx.fillRect(270, 62, 13, 13); else ctx.fillRect(236, 118, 13, 13);
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#faf3e3'; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    roundRectPath(ctx, 356, 40, 114, 124, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#7c5333'; ctx.lineWidth = 2;
    for (const gx of [394, 432]) { ctx.beginPath(); ctx.moveTo(gx, 40); ctx.lineTo(gx, 164); ctx.stroke(); }
    for (const gy of [82, 122]) { ctx.beginPath(); ctx.moveTo(356, gy); ctx.lineTo(470, gy); ctx.stroke(); }
    ctx.strokeStyle = '#4a2e1d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(470, 62); ctx.quadraticCurveTo(426, 86, 384, 126); ctx.stroke();
    const blossoms = [[448, 68], [418, 92], [390, 118]];
    if (diff('shoji-blossom')) blossoms.push([444, 108]);
    ctx.fillStyle = '#f472b6'; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
    for (const [fx, fy] of blossoms) { ctx.beginPath(); ctx.arc(fx, fy, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    drawGradientRect(ctx, 42, 268, w - 84, 104, '#8b5e3c', '#5a3820', 1.8);
    ctx.save(); ctx.fillStyle = '#334155'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    roundRectPath(ctx, 76, 250, 60, 18, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#5c3a21'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(106, 250); ctx.quadraticCurveTo(diff('bonsai-crown') ? 92 : 120, 224, diff('bonsai-crown') ? 88 : 124, 206); ctx.stroke();
    ctx.fillStyle = '#2d6a4f'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(diff('bonsai-crown') ? 88 : 124, 200, 21, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.save(); drawSoftShadow(ctx, 260, 268, 28, 5, 0.24);
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(260, 252, 24, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(280, 248); ctx.lineTo(298, 232); ctx.lineTo(294, 242); ctx.lineTo(280, 256); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(260, 238, 20, Math.PI, 0); ctx.stroke();
    if (!diff('teapot-steam')) {
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2.4;
      for (const sx of [292, 304]) { ctx.beginPath(); ctx.moveTo(sx, 224); ctx.quadraticCurveTo(sx - 6, 208, sx + 4, 194); ctx.stroke(); }
    }
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#7f1d1d'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    roundRectPath(ctx, 388, 214, 52, 54, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('teabox-emblem') ? '#06b6d4' : '#eab308';
    ctx.beginPath(); ctx.arc(414, 240, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.fillStyle = '#d4a373'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    roundRectPath(ctx, 112, 326, 128, 30, 6); ctx.fill(); ctx.stroke();
    for (const cx of (diff('tray-teacups') ? [146, 165, 184, 203] : [152, 174, 196])) drawTeaCup(ctx, cx, 344, '#84cc9e', '#d8f3dc');
    ctx.restore();
    ctx.save(); ctx.translate(348, 336); if (diff('bamboo-whisk')) ctx.scale(-1, 1);
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-34, 6); ctx.lineTo(18, -6); ctx.stroke();
    ctx.strokeStyle = '#d4a373'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#c4955e'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    roundRectPath(ctx, 14, -14, 16, 18, 3); ctx.fill(); ctx.stroke(); ctx.restore();
    drawGradientRect(ctx, 0, 372, w, h - 372, '#1c5d63', '#0d3138', 1.8);
    ctx.save(); ctx.fillStyle = '#b91c1c'; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(32, 492); ctx.quadraticCurveTo(106, 434, 180, 492); ctx.lineTo(180, 514); ctx.quadraticCurveTo(106, 456, 32, 514); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    for (const px of (diff('bridge-posts') ? [74, 95, 116, 137] : [80, 106, 132])) {
      const py = 466 - Math.sin(((px - 32) / 148) * Math.PI) * 20;
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#2d6a4f'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(260, 486, 34, 14, 0, 0.3, Math.PI * 2); ctx.lineTo(260, 486); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('lotus-bloom') ? '#fffbeb' : '#f472b6';
    for (const ang of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.ellipse(260 + ang * 18, 472, 9, 14, ang, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    ctx.save(); ctx.translate(414, 468); if (diff('pond-koi')) ctx.scale(-1, 1);
    ctx.fillStyle = '#f97316'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 0, 24, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(36, -10); ctx.lineTo(36, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-14, -3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    drawDustMotes(ctx, 60, 60, 400, 260, 16, '#fbcfe8', this.seed + 14);
    applyPaperFinish(ctx, w, h, this.seed, 0.18);
  },
};
