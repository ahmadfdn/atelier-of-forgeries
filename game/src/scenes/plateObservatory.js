// Plate V: Alchemist's Rooftop Observatory (Master - 11 anomalies - 115s)
import { INK, applyPaperFinish, drawBrassGear, drawCandleStick, drawDustMotes, drawGlassBottle, drawGradientRect, drawOpenJournal, drawSoftShadow, drawWoodPlanks, drawWoodShelf, roundRectPath } from '../engine/artPrimitives.js';

export const plateObservatory = {
  id: 'observatory',
  index: 5,
  title: "Alchemist's Rooftop Observatory",
  subtitle: 'Copper Celestial Dome · Starlight',
  difficulty: 'Master',
  timeLimitSec: 115,
  seed: 505,
  palette: ['#1b1f4b', '#2a9d8f', '#e9c46a', '#f4ede2'],
  anomalies: [
    { id: 'star-constellation', x: 260, y: 74, hitRadius: 32, label: 'Dome Zenith Stars', category: 'count', clue: 'The dome aperture reveals 5 bright stars instead of 4.' },
    { id: 'saturn-ring', x: 112, y: 118, hitRadius: 32, label: 'Suspended Saturn Model', category: 'silhouette', clue: 'The hanging brass Saturn ring tilts in the opposite diagonal.' },
    { id: 'orrery-planet', x: 410, y: 118, hitRadius: 32, label: 'Celestial Orrery Orb', category: 'chromatic', clue: 'The centerpiece orrery planet shifts from vermilion red to jade green.' },
    { id: 'vial-count', x: 102, y: 234, hitRadius: 34, label: 'Reagent Shelf Vials', category: 'count', clue: 'The reagent shelf holds 4 glass alchemical vials instead of 3.' },
    { id: 'telescope-cap', x: 302, y: 212, hitRadius: 32, label: 'Brass Refractor Lens', category: 'detail', clue: 'The brass telescope objective is capped shut with a leather cover.' },
    { id: 'candle-candelabra', x: 416, y: 234, hitRadius: 32, label: 'Scholar Candelabra', category: 'count', clue: 'The shelf brass candelabra carries 3 lit tapers instead of 2.' },
    { id: 'crystal-prism', x: 114, y: 356, hitRadius: 32, label: 'Refracting Crystal Shard', category: 'chromatic', clue: 'The desk quartz crystal radiates magenta light instead of cyan.' },
    { id: 'astrolabe-dial', x: 260, y: 368, hitRadius: 32, label: 'Brass Astrolabe Pointer', category: 'silhouette', clue: 'The desk astrolabe rule arm rotates to point upward-left instead of upward-right.' },
    { id: 'quill-curl', x: 410, y: 356, hitRadius: 30, label: 'Inkwell Swan Quill', category: 'silhouette', clue: 'The swan feather quill leans left instead of right in its brass inkwell.' },
    { id: 'zodiac-seal', x: 166, y: 472, hitRadius: 32, label: 'Floor Chart Wax Seal', category: 'chromatic', clue: 'The star chart wax ribbon seal shifts from crimson to royal indigo.' },
    { id: 'owl-bookend', x: 354, y: 472, hitRadius: 32, label: 'Verdigris Owl Statuette', category: 'detail', clue: 'The verdigris bronze owl statue sits facing opposite with glowing eyes.' },
  ],
  render(ctx, w, h, variant) {
    const diff = (id) => variant === 'forgery' && id;
    drawGradientRect(ctx, 0, 0, w, 404, '#1b2042', '#10132b');
    ctx.strokeStyle = '#2d6a62'; ctx.lineWidth = 4;
    for (const rx of [68, 174, 346, 452]) { ctx.beginPath(); ctx.moveTo(rx, 0); ctx.quadraticCurveTo(260, 48, rx, 404); ctx.stroke(); }
    drawBrassGear(ctx, 172, 224, 14, 8, '#946b3c');
    drawBrassGear(ctx, 344, 224, 14, 8, '#946b3c');
    ctx.save(); ctx.fillStyle = '#070b1e'; ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(260, 96, 76, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const neb = ctx.createRadialGradient(260, 96, 6, 260, 96, 70);
    neb.addColorStop(0, 'rgba(45,212,191,0.22)'); neb.addColorStop(1, 'rgba(7,11,30,0)');
    ctx.fillStyle = neb; ctx.beginPath(); ctx.arc(260, 96, 70, 0, Math.PI * 2); ctx.fill();
    const stars = [[226, 76], [254, 58], [288, 72], [270, 96]];
    if (diff('star-constellation')) stars.push([236, 98]);
    ctx.strokeStyle = 'rgba(253,230,138,0.45)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); stars.forEach(([sx, sy], i) => (i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy))); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    for (const [sx, sy] of stars) { ctx.beginPath(); ctx.arc(sx, sy, 4, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(112, 0); ctx.lineTo(112, 118); ctx.stroke();
    ctx.translate(112, 118); ctx.fillStyle = '#eab308'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.rotate(diff('saturn-ring') ? -0.45 : 0.45);
    ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(0, 0, 32, 8, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(410, 0); ctx.lineTo(410, 118); ctx.moveTo(372, 118); ctx.lineTo(448, 118); ctx.stroke();
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(374, 118, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('orrery-planet') ? '#10b981' : '#e11d48';
    ctx.beginPath(); ctx.arc(410, 118, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(446, 118, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawWoodShelf(ctx, 42, 256, 128, 10, '#6b472b', '#412814');
    drawWoodShelf(ctx, 354, 256, 128, 10, '#6b472b', '#412814');
    const vialColors = diff('vial-count') ? ['#38bdf8', '#f59e0b', '#10b981', '#ec4899'] : ['#38bdf8', '#f59e0b', '#10b981'];
    vialColors.forEach((col, i) => drawGlassBottle(ctx, (diff('vial-count') ? 74 : 82) + i * 19, 256, 15, 36 + (i % 2) * 7, 'rgba(219,234,254,0.45)', col, true));
    for (const tx of (diff('candle-candelabra') ? [386, 416, 446] : [396, 436])) drawCandleStick(ctx, tx, 256, '#fef3c7', true);
    ctx.save(); drawSoftShadow(ctx, 260, 326, 52, 8, 0.26);
    ctx.strokeStyle = '#5c381f'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(260, 232); ctx.lineTo(222, 326); ctx.moveTo(260, 232); ctx.lineTo(298, 326); ctx.stroke();
    ctx.translate(260, 224); ctx.rotate(-0.26);
    ctx.fillStyle = '#d4a64a'; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    roundRectPath(ctx, -46, -12, 92, 24, 4); ctx.fill(); ctx.stroke();
    ctx.fillRect(-58, -6, 14, 12); ctx.strokeRect(-58, -6, 14, 12);
    if (diff('telescope-cap')) { ctx.fillStyle = '#5c381f'; roundRectPath(ctx, 42, -14, 12, 28, 3); ctx.fill(); ctx.stroke(); }
    else { ctx.fillStyle = '#7dd3fc'; ctx.beginPath(); ctx.ellipse(46, 0, 5, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    drawWoodPlanks(ctx, 0, 404, w, h - 404, '#4e3524', '#2e1d12', this.seed, 5);
    drawGradientRect(ctx, 52, 386, 416, 22, '#7d502d', '#4a2d16', 1.8);
    ctx.save();
    const crystalCol = diff('crystal-prism') ? '#ec4899' : '#22d3ee';
    const glow = ctx.createRadialGradient(114, 356, 4, 114, 356, 36);
    glow.addColorStop(0, crystalCol); glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(114, 356, 36, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = crystalCol; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(114, 326); ctx.lineTo(132, 356); ctx.lineTo(124, 386); ctx.lineTo(104, 386); ctx.lineTo(96, 356); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.translate(260, 368);
    ctx.fillStyle = '#d4a64a'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(0, 0, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.rotate(diff('astrolabe-dial') ? -0.85 : 0.85);
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 16); ctx.lineTo(0, -22); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#334155'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    roundRectPath(ctx, 396, 368, 28, 18, 4); ctx.fill(); ctx.stroke();
    ctx.translate(410, 368); if (diff('quill-curl')) ctx.scale(-1, 1);
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, -26, 26, -34); ctx.quadraticCurveTo(14, -14, 4, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#f4e4c1'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    roundRectPath(ctx, 114, 452, 108, 44, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('zodiac-seal') ? '#3730a3' : '#be123c';
    ctx.beginPath(); ctx.arc(168, 474, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(354, 472);
    ctx.fillStyle = '#2d7b6f'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 4, 18, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = diff('owl-bookend') ? '#fbbf24' : '#94a3b8';
    ctx.beginPath(); ctx.arc(-6, -6, 4.5, 0, Math.PI * 2); ctx.arc(6, -6, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawOpenJournal(ctx, 184, 376, 42, 20, '#4a2c16');
    drawDustMotes(ctx, 100, 40, 320, 320, 18, '#bae6fd', this.seed + 11);
    applyPaperFinish(ctx, w, h, this.seed, 0.22);
  },
};
