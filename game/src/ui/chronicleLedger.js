// Editorial Chronicle Ledger modal with SVG discovery split-time bar chart and 100% reconciled score table.

import { computeScoreBreakdown } from '../engine/diffEngine.js';
import { formatClock } from './hudController.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = text;
  return node;
}

export function createChronicleLedger(doc, { onOpenAtlas, onReplay, onNextPlate }) {
  const dialog = doc.getElementById('chronicle-dialog');
  const titleEl = doc.getElementById('chronicle-title');
  const subtitleEl = doc.getElementById('chronicle-subtitle');
  const gradeEl = doc.getElementById('chronicle-grade');
  const chartSvg = doc.getElementById('chronicle-chart');
  const auditBody = doc.getElementById('chronicle-audit-body');
  const btnAtlas = doc.getElementById('btn-chronicle-atlas');
  const btnReplay = doc.getElementById('btn-chronicle-replay');
  const btnNext = doc.getElementById('btn-chronicle-next');

  btnAtlas.addEventListener('click', () => {
    dialog.close();
    onOpenAtlas();
  });
  btnReplay.addEventListener('click', () => {
    dialog.close();
    onReplay();
  });
  btnNext.addEventListener('click', () => {
    dialog.close();
    onNextPlate();
  });

  function renderSplitChart(plate, finds) {
    chartSvg.replaceChildren();
    const w = 440;
    const h = 175;
    const padL = 32;
    const padR = 14;
    const padT = 24;
    const padB = 28;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const totalSlots = plate.anomalies.length;
    const splits = plate.anomalies.map((_, idx) => finds[idx]?.splitSec ?? 0);
    const maxVal = Math.max(12, ...splits);

    // Inline color legend for Base vs Streak bonus bars
    const legend = [
      [padL + 166, '#10b981', 'Base +150'],
      [padL + 266, '#f59e0b', 'Streak +200–250'],
    ];
    for (const [lx, color, label] of legend) {
      chartSvg.appendChild(svgEl('circle', { cx: lx, cy: 11, r: 4, fill: color, stroke: '#fde68a', 'stroke-width': 0.7 }));
      chartSvg.appendChild(svgEl('text', { x: lx + 8, y: 14, fill: '#cbb996', 'font-size': 9.5, 'font-family': 'ui-monospace, monospace' }, label));
    }

    // Baseline grid lines
    for (const frac of [0, 0.5, 1]) {
      const gy = padT + plotH * (1 - frac);
      chartSvg.appendChild(
        svgEl('line', {
          x1: padL,
          y1: gy,
          x2: w - padR,
          y2: gy,
          stroke: 'rgba(212,166,74,0.22)',
          'stroke-width': 1,
        })
      );
      chartSvg.appendChild(
        svgEl(
          'text',
          {
            x: padL - 6,
            y: gy + 3,
            'text-anchor': 'end',
            fill: '#cbb996',
            'font-size': 9,
            'font-family': 'ui-monospace, monospace',
          },
          `${Math.round(maxVal * frac)}s`
        )
      );
    }

    const slotW = plotW / totalSlots;
    const barW = Math.min(28, slotW * 0.62);

    splits.forEach((sec, idx) => {
      const find = finds[idx];
      const cx = padL + slotW * (idx + 0.5);
      const bx = cx - barW / 2;
      const bh = find ? Math.max(4, (sec / maxVal) * plotH) : 0;
      const by = padT + plotH - bh;

      if (find) {
        const fill = find.streakBonus > 0 ? '#f59e0b' : '#10b981';
        chartSvg.appendChild(
          svgEl('rect', {
            x: bx,
            y: by,
            width: barW,
            height: bh,
            rx: 3,
            fill,
            stroke: '#fde68a',
            'stroke-width': 0.8,
          })
        );
        chartSvg.appendChild(
          svgEl(
            'text',
            {
              x: cx,
              y: by - 4,
              'text-anchor': 'middle',
              fill: '#fde68a',
              'font-size': 9,
              'font-family': 'ui-monospace, monospace',
            },
            `${sec.toFixed(1)}s`
          )
        );
      } else {
        chartSvg.appendChild(
          svgEl('rect', {
            x: bx,
            y: padT + plotH - 4,
            width: barW,
            height: 4,
            rx: 1,
            fill: 'rgba(239,68,68,0.45)',
          })
        );
      }

      chartSvg.appendChild(
        svgEl(
          'text',
          {
            x: cx,
            y: h - 10,
            'text-anchor': 'middle',
            fill: '#cbb996',
            'font-size': 9.5,
            'font-family': 'ui-monospace, monospace',
          },
          `#${idx + 1}`
        )
      );
    });
  }

  function renderAuditTable(breakdown) {
    auditBody.replaceChildren();
    const rows = [
      ['Base Anomalies Stamped', `${breakdown.foundCount}/${breakdown.totalCount} (+${breakdown.baseFindPoints})`],
      ['Streak Resonance Bonus', `+${breakdown.streakBonusPoints}`],
      ['Remaining Wax Bonus', `${formatClock(breakdown.waxRemainingSec)} (+${breakdown.waxTimeBonus})`],
      ['Ink Blot Miss Penalties', `-${breakdown.missPenaltyPoints} (${breakdown.missCount} miss)`, true],
      ['Brass Hint Deductions', `-${breakdown.hintPenaltyPoints} (${breakdown.hintsUsed} used)`, true],
      ['Accuracy / Peak Streak', `${breakdown.accuracyPct}% · ×${breakdown.maxStreak}`],
    ];

    for (const [label, val, neg] of rows) {
      const tr = doc.createElement('tr');
      if (neg) tr.className = 'audit-neg';
      const tdL = doc.createElement('td');
      tdL.textContent = label;
      const tdR = doc.createElement('td');
      tdR.textContent = val;
      tr.append(tdL, tdR);
      auditBody.appendChild(tr);
    }

    const totalTr = doc.createElement('tr');
    totalTr.className = 'audit-total';
    const tdTL = doc.createElement('td');
    tdTL.textContent = 'RECONCILED LEDGER TOTAL';
    const tdTR = doc.createElement('td');
    tdTR.textContent = `${breakdown.totalScore} PTS`;
    totalTr.append(tdTL, tdTR);
    auditBody.appendChild(totalTr);
  }

  function open(state, nextPlate) {
    const breakdown = computeScoreBreakdown(state);
    titleEl.textContent = breakdown.completed ? 'PLATE AUTHENTICATED · LEDGER' : 'CANDLE EXTINGUISHED · LEDGER';
    subtitleEl.textContent = `Plate ${state.plate.index} · ${state.plate.title} (${state.plate.difficulty})`;
    gradeEl.textContent = breakdown.completed ? breakdown.grade : '—';

    renderSplitChart(state.plate, state.finds);
    renderAuditTable(breakdown);

    btnNext.textContent = nextPlate ? `Next: ${nextPlate.title} →` : 'Return to Plate I →';
    if (!dialog.open) dialog.showModal();
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  return { open, close, isOpen: () => dialog.open };
}
