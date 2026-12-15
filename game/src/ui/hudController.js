// Synchronizes the Curator Cockpit Rail, Spine Counter, Candle Gauge, and Forensics Feed.

import { MAX_HINTS, SIGNATURE_RULE_BANNER, WAX_REFILL_SECONDS, WAX_REFILL_STREAK, getCategoryMeta } from '../config.js';
import { computeScoreBreakdown } from '../engine/diffEngine.js';

function toRoman(n) {
  return ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][n - 1] ?? String(n);
}

export function formatClock(seconds) {
  const safe = Math.max(0, Math.round(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function createHudController(doc, scopeSummary) {
  const el = {
    plateSubtitle: doc.getElementById('plate-subtitle'),
    ruleBanner: doc.getElementById('rule-banner'),
    scopeStrip: doc.getElementById('scope-strip'),
    benchStage: doc.getElementById('bench-stage'),
    spineRemaining: doc.getElementById('spine-remaining'),
    spineStreak: doc.getElementById('spine-streak'),
    hudRemaining: doc.getElementById('hud-remaining'),
    hudProgress: doc.getElementById('hud-progress'),
    hudAccuracy: doc.getElementById('hud-accuracy'),
    sealPips: doc.getElementById('seal-pips'),
    candleCard: doc.getElementById('candle-card'),
    candleWaxRect: doc.getElementById('candle-wax-rect'),
    candleFlameOuter: doc.getElementById('candle-flame-outer'),
    candleFlameInner: doc.getElementById('candle-flame-inner'),
    candleWick: doc.getElementById('candle-wick'),
    hudTimer: doc.getElementById('hud-timer'),
    waxBar: doc.getElementById('wax-bar'),
    waxForecast: doc.getElementById('wax-forecast'),
    btnHint: doc.getElementById('btn-hint'),
    hintCount: doc.getElementById('hint-count'),
    btnLoupe: doc.getElementById('btn-loupe'),
    btnUv: doc.getElementById('btn-uv'),
    btnMute: doc.getElementById('btn-mute'),
    loupeReadoutA: doc.getElementById('loupe-readout-a'),
    loupeReadoutB: doc.getElementById('loupe-readout-b'),
    forensicsBox: doc.getElementById('forensics-box'),
    forensicsTitle: doc.getElementById('forensics-title'),
    forensicsBadge: doc.getElementById('forensics-badge'),
    forensicsBody: doc.getElementById('forensics-body'),
    findsCountChip: doc.getElementById('finds-count-chip'),
    findsList: doc.getElementById('finds-list'),
    statusLive: doc.getElementById('status-live'),
  };

  el.ruleBanner.textContent = SIGNATURE_RULE_BANNER;
  el.scopeStrip.textContent = `${scopeSummary.plateCount} PLATES · ${scopeSummary.totalAnomalies} CLUES · ${scopeSummary.categories} TYPES`;

  let lastPlateId = null;
  let lastFindsKey = '';

  function render(state) {
    const breakdown = computeScoreBreakdown(state);
    const plate = state.plate;
    const waxPct = Math.max(0, Math.min(100, (state.timeLeftSec / plate.timeLimitSec) * 100));
    const isCritical = waxPct <= 25 && !breakdown.completed;

    if (lastPlateId !== plate.id) {
      lastPlateId = plate.id;
      el.plateSubtitle.textContent = `PLATE ${toRoman(plate.index)} · ${plate.title.toUpperCase()} · ${plate.difficulty.toUpperCase()}`;
    }

    el.spineRemaining.textContent = String(breakdown.remainingCount);
    el.spineStreak.textContent = `×${state.streak}`;

    el.hudRemaining.textContent = `${breakdown.remainingCount} LEFT`;
    el.hudProgress.textContent =
      breakdown.hintPenaltyPoints > 0
        ? `${breakdown.foundCount} / ${breakdown.totalCount} FOUND · ${breakdown.totalScore} PTS (-${breakdown.hintPenaltyPoints} HINT)`
        : `${breakdown.foundCount} / ${breakdown.totalCount} FOUND · ${breakdown.totalScore} PTS`;
    el.hudAccuracy.textContent = `${breakdown.accuracyPct}% ACC`;

    // Seal pips
    if (el.sealPips.childElementCount !== breakdown.totalCount) {
      el.sealPips.replaceChildren();
      for (let i = 0; i < breakdown.totalCount; i++) {
        const pip = doc.createElement('span');
        pip.className = 'seal-pip';
        el.sealPips.appendChild(pip);
      }
    }
    Array.from(el.sealPips.children).forEach((pip, idx) => {
      pip.classList.toggle('found', idx < breakdown.foundCount);
    });

    // Candle wax gauge & in-frame critical urgency
    el.benchStage.classList.toggle('wax-critical', isCritical);
    el.candleCard.classList.toggle('critical', isCritical);
    el.hudTimer.textContent = formatClock(state.timeLeftSec);
    el.waxBar.style.width = `${waxPct.toFixed(1)}%`;

    const waxH = Math.max(4, Math.round((34 * waxPct) / 100));
    const waxY = 56 - waxH;
    el.candleWaxRect.setAttribute('y', String(waxY));
    el.candleWaxRect.setAttribute('height', String(waxH));
    el.candleWick.setAttribute('y1', String(waxY - 6));
    el.candleWick.setAttribute('y2', String(waxY));
    el.candleFlameOuter.setAttribute('cy', String(waxY - 10));
    el.candleFlameInner.setAttribute('cy', String(waxY - 9));

    const nextMod = state.streak % WAX_REFILL_STREAK;
    const toBonus = WAX_REFILL_STREAK - nextMod;
    el.waxForecast.textContent = `STREAK ×${state.streak} → +${toBonus} (+${WAX_REFILL_SECONDS}s) · MISS (-8s)`;

    // Tools state
    const hintsLeft = Math.max(0, MAX_HINTS - state.hintsUsed);
    el.hintCount.textContent = `(${hintsLeft})`;
    el.btnHint.disabled = hintsLeft === 0 || breakdown.remainingCount === 0 || state.ended;
    el.btnLoupe.classList.toggle('active', state.loupeEnabled);
    el.btnLoupe.setAttribute('aria-pressed', String(state.loupeEnabled));
    el.btnUv.classList.toggle('active', state.uvEnabled);
    el.btnUv.setAttribute('aria-pressed', String(state.uvEnabled));
    el.btnMute.setAttribute('aria-pressed', String(state.muted));
    el.btnMute.textContent = state.muted ? 'Muted ' : 'Audio ';
    const kbdM = doc.createElement('kbd');
    kbdM.textContent = 'M';
    el.btnMute.appendChild(kbdM);

    el.loupeReadoutA.textContent = state.loupeEnabled
      ? state.uvEnabled
        ? 'UV LOUPE 1.8×'
        : 'LOUPE 1.8×'
      : 'DIRECT VIEW';
    el.loupeReadoutB.textContent = state.paused ? 'PAUSED' : 'SYNCED';

    // Forensics card
    const f = state.forensics;
    el.forensicsBox.classList.remove('is-miss', 'is-hint');
    if (f?.kind === 'miss') el.forensicsBox.classList.add('is-miss');
    if (f?.kind === 'hint') el.forensicsBox.classList.add('is-hint');
    el.forensicsTitle.textContent = f?.title ?? 'INSPECTION BRIEF';
    el.forensicsBadge.textContent = f?.badge ?? 'READY';
    el.forensicsBody.textContent =
      f?.body ?? 'Inspect both plates with the synced 1.8× brass loupe. Stamp anomalies on either frame.';

    // Stamped clues feed (only rebuild when finds change)
    const findsKey = `${plate.id}:${state.finds.map((x) => x.id).join(',')}`;
    if (findsKey !== lastFindsKey) {
      lastFindsKey = findsKey;
      el.findsCountChip.textContent = `${state.finds.length} STAMPED`;
      el.findsList.replaceChildren();
      [...state.finds].reverse().forEach((item, revIdx) => {
        const orderNum = state.finds.length - revIdx;
        const catMeta = getCategoryMeta(item.category);
        const li = doc.createElement('li');

        const left = doc.createElement('span');
        left.className = 'find-left';
        const idxSpan = doc.createElement('span');
        idxSpan.className = 'find-idx';
        idxSpan.textContent = `#${orderNum}`;
        const nameSpan = doc.createElement('span');
        nameSpan.className = 'find-name';
        nameSpan.textContent = `${item.label} (${catMeta.short})`;
        left.append(idxSpan, nameSpan);

        const ptsSpan = doc.createElement('span');
        ptsSpan.className = 'find-pts';
        ptsSpan.textContent = `+${item.pointsEarned}`;

        li.append(left, ptsSpan);
        el.findsList.appendChild(li);
      });
    }
  }

  function announce(msg) {
    el.statusLive.textContent = msg;
  }

  return { render, announce };
}
