// Plate I: Sunlit Botanical Glasshouse (Apprentice - 8 anomalies - 105s)
import {
  INK, applyPaperFinish, drawBird, drawBookStack, drawCloudBank, drawDistantLandscape,
  drawDustMotes, drawFernCluster, drawGradientRect, drawHangingBasket, drawLantern,
  drawLightShaft, drawOpenJournal, drawRug, drawSleepingCat, drawSoftShadow,
  drawTerracottaPot, drawTileFloor, drawWoodShelf, drawWroughtFiligree, roundRectPath,
} from '../engine/artPrimitives.js';

export const plateGlasshouse = {
  id: 'glasshouse',
  index: 1,
  title: 'Sunlit Botanical Glasshouse',
  subtitle: 'Conservatory Wing · Morning Light',
  difficulty: 'Apprentice',
  timeLimitSec: 105,
  seed: 101,
  palette: ['#f5ebd2', '#2d6a4f', '#d97742', '#e9c46a'],
  anomalies: [
    { id: 'stained-diamond', x: 260, y: 78, hitRadius: 30, label: 'Stained Roof Crest', category: 'chromatic', clue: 'The conservatory arch crest switches from amber gold to ruby crimson.' },
    { id: 'roof-birds', x: 428, y: 84, hitRadius: 34, label: 'Conservatory Sparrows', category: 'count', clue: 'An extra sparrow rests on the upper glass roof beam (3 vs 4).' },
    { id: 'hanging-lantern', x: 112, y: 132, hitRadius: 32, label: 'Brass Hanging Lantern', category: 'detail', clue: 'The left hanging glass lantern flame has been snuffed out.' },
    { id: 'cobalt-planter', x: 112, y: 264, hitRadius: 32, label: 'Fern Planter Glaze', category: 'chromatic', clue: 'The upper shelf fern pot is glazed cobalt blue instead of terracotta.' },
    { id: 'butterfly-cloche', x: 398, y: 262, hitRadius: 30, label: 'Specimen Cloche Wing', category: 'chromatic', clue: 'The pinned butterfly inside the bell jar changes wing hue from gold to teal.' },
    { id: 'watering-can', x: 422, y: 382, hitRadius: 32, label: 'Copper Watering Can', category: 'silhouette', clue: 'The copper watering can is missing its flared brass rose sprinkler head.' },
    { id: 'ginger-cat', x: 108, y: 446, hitRadius: 32, label: 'Sleeping Ginger Cat', category: 'silhouette', clue: 'The napping cat curls its tail to the right instead of the left.' },
    { id: 'fountain-koi', x: 268, y: 470, hitRadius: 34, label: 'Stone Basin Koi', category: 'count', clue: 'The central stone fountain holds 3 golden koi instead of 2.' },
  ],
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    // 1. Morning sky, soft clouds & distant Victorian botanical grounds
    drawGradientRect(ctx, 0, 0, w, 340, '#f7e6b7', '#cde4c8');
    drawCloudBank(ctx, 24, 34, 470, 68, 'rgba(255,252,240,0.65)', this.seed + 2);
    drawDistantLandscape(ctx, 0, 175, w, 165, 'garden');

    // 2. Iron conservatory ribs, arch & Victorian filigree
    ctx.strokeStyle = '#3b4e43'; ctx.lineWidth = 4;
    for (let x = 52; x <= 468; x += 104) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 340); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(260, 145, 208, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 145); ctx.lineTo(w, 145); ctx.moveTo(0, 235); ctx.lineTo(w, 235); ctx.stroke();
    drawWroughtFiligree(ctx, 186, 145, 36, '#3b4e43');
    drawWroughtFiligree(ctx, 334, 145, 36, '#3b4e43');

    // Stained-glass crest diamond (Anomaly 1)
    ctx.save();
    ctx.fillStyle = diff('stained-diamond') ? '#be123c' : '#eab308'; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(260, 50); ctx.lineTo(286, 78); ctx.lineTo(260, 106); ctx.lineTo(234, 78); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef3c7'; ctx.beginPath(); ctx.arc(260, 78, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Sunbeams & floating pollen/dust motes
    drawLightShaft(ctx, 130, 0, 230, 0, 390, 420, 220, 420, 'rgba(255,245,190,0.34)', 'rgba(255,245,190,0)');
    drawLightShaft(ctx, 290, 0, 370, 0, 500, 380, 390, 380, 'rgba(255,240,180,0.25)', 'rgba(255,240,180,0)');
    drawDustMotes(ctx, 160, 50, 260, 340, 22, '#fffbeb', this.seed + 5);

    // Conservatory sparrows (Anomaly 2)
    drawBird(ctx, 372, 86, 0.9, '#8c6239', true);
    drawBird(ctx, 404, 82, 0.85, '#a47148', false);
    drawBird(ctx, 462, 86, 0.9, '#7f5539', false);
    if (diff('roof-birds')) drawBird(ctx, 434, 82, 0.88, '#9c6644', true);

    // Hanging floral baskets & corner ivy vines
    drawHangingBasket(ctx, 186, 152, 0.92, '#fb7185', this.seed + 7);
    drawHangingBasket(ctx, 334, 152, 0.92, '#f59e0b', this.seed + 9);
    ctx.save();
    for (const [vx, dir] of [[34, 1], [486, -1]]) {
      ctx.strokeStyle = '#1b4332'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(vx, 0); ctx.quadraticCurveTo(vx + dir * 24, 58, vx + dir * 10, 118); ctx.stroke();
      for (const [lx, ly] of [[vx + dir * 10, 28], [vx + dir * 18, 56], [vx + dir * 14, 84], [vx + dir * 10, 110]]) {
        ctx.fillStyle = '#40916c'; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(lx, ly, 7, 4.5, dir * 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();

    // 3. Brick wainscot with stone coping & tiled conservatory floor
    drawGradientRect(ctx, 0, 336, w, 62, '#a86446', '#7b412a', 1.8);
    drawGradientRect(ctx, 0, 332, w, 9, '#d6c7ae', '#a8967a', 1.5);
    ctx.save(); ctx.strokeStyle = 'rgba(42,20,12,0.42)'; ctx.lineWidth = 1.1;
    for (let row = 0; row < 4; row++) {
      const ry = 341 + row * 14.5, offset = (row % 2) * 24;
      ctx.beginPath(); ctx.moveTo(0, ry); ctx.lineTo(w, ry); ctx.stroke();
      for (let bx = offset; bx < w; bx += 48) { ctx.beginPath(); ctx.moveTo(bx, ry); ctx.lineTo(bx, Math.min(398, ry + 14.5)); ctx.stroke(); }
    }
    ctx.restore();
    drawTileFloor(ctx, 0, 398, w, h - 398, '#d9bf97', '#c29c6e', 'rgba(65,42,24,0.42)', 9, 4);

    // Coiled green garden hose on left wainscot
    ctx.save(); ctx.strokeStyle = '#14532d'; ctx.lineWidth = 6;
    for (let r = 0; r < 3; r++) { ctx.beginPath(); ctx.ellipse(44, 376, 16 - r * 3, 12 - r * 2, 0, 0, Math.PI * 2); ctx.stroke(); }
    ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 3.2;
    for (let r = 0; r < 3; r++) { ctx.beginPath(); ctx.ellipse(44, 376, 16 - r * 3, 12 - r * 2, 0, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();

    // 4. Potting shelves + rich botanical props
    drawWoodShelf(ctx, 44, 292, 168, 12, '#8b5a34', '#5c381c');
    drawWoodShelf(ctx, 308, 292, 168, 12, '#8b5a34', '#5c381c');
    drawLantern(ctx, 112, 132, 1.05, '#c89b44', '#fcd34d', !diff('hanging-lantern'));

    // Ceramic pitcher & seed packets on left shelf
    ctx.save(); ctx.fillStyle = '#e7dcc2'; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    roundRectPath(ctx, 54, 266, 20, 26, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d97706'; ctx.fillRect(54, 276, 20, 4);
    ctx.restore();

    drawFernCluster(ctx, 112, 238, 1.05, '#2d6a4f', '#52b788', this.seed + 11);
    drawTerracottaPot(ctx, 112, 268, 46, 42, diff('cobalt-planter') ? '#2563eb' : '#d2693c', diff('cobalt-planter') ? '#60a5fa' : '#e48a5b', '#f4e2c2');
    drawTerracottaPot(ctx, 174, 275, 26, 28, '#c96238', '#df8358');
    drawFernCluster(ctx, 174, 257, 0.55, '#40916c', '#74c69d', this.seed + 14);

    // Center tall botanical tree with blossom buds
    drawFernCluster(ctx, 260, 212, 1.35, '#1b4332', '#40916c', this.seed + 17);
    for (const [bx, by] of [[242, 186], [262, 174], [279, 192]]) {
      ctx.fillStyle = '#fb7185'; ctx.strokeStyle = INK; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    drawTerracottaPot(ctx, 260, 262, 54, 48, '#b55632', '#d6784f');
    drawWoodShelf(ctx, 212, 292, 96, 12, '#8b5a34', '#5c381c');

    drawBookStack(ctx, 314, 292, [{ w: 13, h: 42, color: '#2b6cb0' }, { w: 15, h: 48, color: '#2f855a' }, { w: 12, h: 38, color: '#b7791f' }]);
    // Twine spool on far right shelf
    ctx.save(); ctx.fillStyle = '#c4955e'; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    roundRectPath(ctx, 444, 268, 18, 24, 3); ctx.fill(); ctx.stroke(); ctx.restore();

    // Specimen Cloche (Anomaly 5)
    ctx.save(); drawSoftShadow(ctx, 398, 292, 30, 5, 0.2);
    ctx.fillStyle = '#4a3121'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    roundRectPath(ctx, 370, 282, 56, 10, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('butterfly-cloche') ? '#14b8a6' : '#f59e0b';
    ctx.beginPath(); ctx.ellipse(389, 258, 10, 7, -0.35, 0, Math.PI * 2); ctx.ellipse(407, 258, 10, 7, 0.35, 0, Math.PI * 2);
    ctx.ellipse(391, 268, 7, 5, 0.35, 0, Math.PI * 2); ctx.ellipse(405, 268, 7, 5, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.fillRect(396.5, 250, 3, 22);
    ctx.fillStyle = 'rgba(219,244,255,0.24)'; ctx.strokeStyle = '#6c8b99'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(398, 255, 24, Math.PI, 0); ctx.lineTo(422, 282); ctx.lineTo(374, 282); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 5. Floor rug, ginger cat (Anomaly 7), stone koi fountain (Anomaly 8) & foreground props
    drawRug(ctx, 112, 456, 62, 24, '#9e3b33', '#e9c46a', '#264653');
    drawSleepingCat(ctx, 108, 446, '#df823b', '#9c4a1a', diff('ginger-cat') ? 'right' : 'left');
    drawOpenJournal(ctx, 186, 526, 48, 26, '#5c381f');
    drawTerracottaPot(ctx, 42, 514, 30, 32, '#c8643a', '#df8358');
    drawTerracottaPot(ctx, 466, 502, 36, 44, '#b55632', '#d6784f', '#eab308');
    drawFernCluster(ctx, 466, 474, 0.7, '#2d6a4f', '#52b788', this.seed + 21);

    drawSoftShadow(ctx, 268, 494, 88, 18, 0.25);
    ctx.save(); ctx.fillStyle = '#9ea6a0'; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(268, 476, 84, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2d7b85'; ctx.beginPath(); ctx.ellipse(268, 472, 70, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(224,247,250,0.38)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(240, 472, 15, 6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#40916c'; ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.ellipse(314, 477, 10, 4.5, 0, 0.3, Math.PI * 2); ctx.lineTo(314, 477); ctx.closePath(); ctx.fill(); ctx.stroke();
    const drawKoi = (kx, ky, ang, col) => {
      ctx.save(); ctx.translate(kx, ky); ctx.rotate(ang); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(0, 0, 10, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(-15, -4); ctx.lineTo(-15, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    };
    drawKoi(240, 472, 0.2, '#f97316'); drawKoi(292, 468, 2.9, '#fef3c7');
    if (diff('fountain-koi')) drawKoi(266, 480, -0.4, '#ef4444');
    ctx.restore();

    // Potting bench & Copper Watering Can (Anomaly 6)
    drawWoodShelf(ctx, 368, 408, 118, 12, '#7c4d2b', '#4d2d16');
    ctx.save(); drawSoftShadow(ctx, 422, 408, 28, 5, 0.22);
    ctx.fillStyle = '#c86d42'; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    roundRectPath(ctx, 406, 372, 34, 34, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#c86d42'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(442, 388, 11, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(442, 388, 12.5, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.strokeStyle = '#c86d42'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(407, 396); ctx.lineTo(384, 374); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(407, 393); ctx.lineTo(384, 371); ctx.moveTo(407, 399); ctx.lineTo(384, 377); ctx.stroke();
    if (!diff('watering-can')) {
      ctx.fillStyle = '#eab308'; ctx.beginPath(); ctx.ellipse(382, 372, 7, 10, -0.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    applyPaperFinish(ctx, w, h, this.seed, 0.16);
  },
};
