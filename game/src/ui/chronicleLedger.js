// Editorial Chronicle Ledger Certificate with Live Annotated Diff-Map, SVG split-time bar chart, and reconciled audit table.
import { PLATE_HEIGHT, PLATE_WIDTH } from '../config.js';
import { computeScoreBreakdown } from '../engine/diffEngine.js';
import { formatClock } from './hudController.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, text = null) => {
  const n = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  if (text !== null) n.textContent = text;
  return n;
};

export function createChronicleLedger(doc, { onOpenAtlas, onDailySeed, onReplay, onNextPlate }) {
  const $ = (id) => doc.getElementById(id);
  const dialog = $('chronicle-dialog'), titleEl = $('chronicle-title'), subtitleEl = $('chronicle-subtitle'), gradeEl = $('chronicle-grade');
  const diffMap = $('chronicle-diffmap'), chartSvg = $('chronicle-chart'), auditBody = $('chronicle-audit-body'), btnNext = $('btn-chronicle-next');

  $('btn-chronicle-atlas').addEventListener('click', () => { dialog.close(); onOpenAtlas(); });
  $('btn-chronicle-daily').addEventListener('click', () => { dialog.close(); onDailySeed(); });
  $('btn-chronicle-replay').addEventListener('click', () => { dialog.close(); onReplay(); });
  btnNext.addEventListener('click', () => { dialog.close(); onNextPlate(); });

  function renderDiffMap(state, src) {
    const ctx = diffMap.getContext('2d'), cw = diffMap.width, ch = diffMap.height;
    ctx.clearRect(0, 0, cw, ch);
    if (src) ctx.drawImage(src, 0, 0, PLATE_WIDTH, PLATE_HEIGHT, 0, 0, cw, ch);
    ctx.fillStyle = 'rgba(18,12,8,0.22)'; ctx.fillRect(0, 0, cw, ch);
    const sx = cw / PLATE_WIDTH, sy = ch / PLATE_HEIGHT;
    const order = new Map(state.finds.map((f, i) => [f.id, i + 1]));
    for (const a of state.activeAnomalies ?? state.plate.anomalies) {
      const px = a.x * sx, py = a.y * sy, num = order.get(a.id);
      ctx.save(); ctx.beginPath(); ctx.arc(px, py, 9.5, 0, Math.PI * 2);
      ctx.fillStyle = num ? '#065f46' : '#7f1d1d'; ctx.strokeStyle = num ? '#fde68a' : '#fca5a5'; ctx.lineWidth = 1.8; ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fffbeb'; ctx.font = '700 8.5px ui-monospace,SFMono-Regular,Menlo,monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(num ? String(num) : '!', px, py + 0.5); ctx.restore();
    }
  }

  function renderSplitChart(active, finds) {
    chartSvg.replaceChildren();
    const w = 420, h = 190, pL = 32, pR = 12, pT = 26, pB = 28, pW = w - pL - pR, pH = h - pT - pB;
    const splits = active.map((_, i) => finds[i]?.splitSec ?? 0), maxVal = Math.max(12, ...splits);
    const mf = 'ui-monospace, monospace';

    for (const [lx, fill, lbl] of [[pL + 148, '#10b981', 'Base +150'], [pL + 248, '#f59e0b', 'Streak +200–250']]) {
      chartSvg.appendChild(svgEl('circle', { cx: lx, cy: 11, r: 4, fill, stroke: '#fde68a', 'stroke-width': 0.7 }));
      chartSvg.appendChild(svgEl('text', { x: lx + 8, y: 14, fill: '#cbb996', 'font-size': 9.5, 'font-family': mf }, lbl));
    }
    for (const frac of [0, 0.5, 1]) {
      const gy = pT + pH * (1 - frac);
      chartSvg.appendChild(svgEl('line', { x1: pL, y1: gy, x2: w - pR, y2: gy, stroke: 'rgba(212,166,74,0.22)', 'stroke-width': 1 }));
      chartSvg.appendChild(svgEl('text', { x: pL - 6, y: gy + 3, 'text-anchor': 'end', fill: '#cbb996', 'font-size': 9, 'font-family': mf }, `${Math.round(maxVal * frac)}s`));
    }
    const slotW = pW / active.length, barW = Math.min(26, slotW * 0.62);
    splits.forEach((sec, i) => {
      const f = finds[i], cx = pL + slotW * (i + 0.5), bx = cx - barW / 2, bh = f ? Math.max(4, (sec / maxVal) * pH) : 0, by = pT + pH - bh;
      if (f) {
        chartSvg.appendChild(svgEl('rect', { x: bx, y: by, width: barW, height: bh, rx: 3, fill: f.streakBonus > 0 ? '#f59e0b' : '#10b981', stroke: '#fde68a', 'stroke-width': 0.8 }));
        chartSvg.appendChild(svgEl('text', { x: cx, y: by - 4, 'text-anchor': 'middle', fill: '#fde68a', 'font-size': 8.8, 'font-family': mf }, `${sec.toFixed(1)}s`));
      } else {
        chartSvg.appendChild(svgEl('rect', { x: bx, y: pT + pH - 4, width: barW, height: 4, rx: 1, fill: 'rgba(239,68,68,0.45)' }));
      }
      chartSvg.appendChild(svgEl('text', { x: cx, y: h - 10, 'text-anchor': 'middle', fill: '#cbb996', 'font-size': 9, 'font-family': mf }, `#${i + 1}`));
    });
  }

  function renderAuditTable(b) {
    auditBody.replaceChildren();
    const rows = [
      ['Base Anomalies Stamped', `${b.foundCount}/${b.totalCount} (+${b.baseFindPoints})`],
      ['Streak Resonance Bonus', `+${b.streakBonusPoints}`],
      ['Remaining Wax Bonus', `${formatClock(b.waxRemainingSec)} (+${b.waxTimeBonus})`],
      ['Ink Blot Miss Penalties', `-${b.missPenaltyPoints} (${b.missCount} miss)`, 1],
      ['Brass Hint Deductions', `-${b.hintPenaltyPoints} (${b.hintsUsed} used)`, 1],
      ['Accuracy / Peak Streak', `${b.accuracyPct}% · ×${b.maxStreak}`],
      ['RECONCILED LEDGER TOTAL', `${b.totalScore} PTS`, 2],
    ];
    for (const [l, v, kind] of rows) {
      const tr = doc.createElement('tr');
      if (kind === 1) tr.className = 'audit-neg';
      if (kind === 2) tr.className = 'audit-total';
      const tdL = doc.createElement('td'); tdL.textContent = l;
      const tdR = doc.createElement('td'); tdR.textContent = v;
      tr.append(tdL, tdR); auditBody.appendChild(tr);
    }
  }

  function open(state, nextPlate, src) {
    const b = computeScoreBreakdown(state);
    titleEl.textContent = b.completed ? 'PLATE AUTHENTICATED · CHRONICLE LEDGER' : 'CANDLE EXTINGUISHED · CHRONICLE LEDGER';
    subtitleEl.textContent = `Plate ${state.plate.index} · ${state.plate.title} (${state.mode === 'daily' ? 'Daily Seed' : state.plate.difficulty})`;
    gradeEl.textContent = b.completed ? b.grade : '—';
    renderDiffMap(state, src);
    renderSplitChart(state.activeAnomalies ?? state.plate.anomalies, state.finds);
    renderAuditTable(b);
    btnNext.textContent = nextPlate ? `Next: ${nextPlate.title} →` : 'Return to Plate I →';
    if (!dialog.open) dialog.showModal();
  }

  return { open, close: () => { if (dialog.open) dialog.close(); }, isOpen: () => dialog.open };
}
