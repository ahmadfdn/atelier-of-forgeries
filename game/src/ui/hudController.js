// Synchronizes Top Bar, Brass Spine, Candle Gauge, Optical Instruments, and Forensics Dock.
import { MAX_HINTS, SIGNATURE_RULE_BANNER, WAX_REFILL_SECONDS, WAX_REFILL_STREAK } from '../config.js';
import { computeScoreBreakdown } from '../engine/diffEngine.js';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

export function formatClock(seconds) {
  const safe = Math.max(0, Math.round(seconds));
  return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
}

export function createHudController(doc, scopeSummary) {
  const $ = (id) => doc.getElementById(id);
  const el = {
    sub: $('plate-subtitle'), rule: $('rule-banner'), scope: $('scope-strip'), mode: $('btn-mode'),
    stage: $('bench-stage'), spRem: $('spine-remaining'), spStr: $('spine-streak'),
    rem: $('hud-remaining'), prog: $('hud-progress'), acc: $('hud-accuracy'), pips: $('seal-pips'),
    cCard: $('candle-card'), waxRect: $('candle-wax-rect'), flOut: $('candle-flame-outer'),
    flIn: $('candle-flame-inner'), wick: $('candle-wick'), timer: $('hud-timer'),
    waxBar: $('wax-bar'), forecast: $('wax-forecast'), hint: $('btn-hint'), hintCnt: $('hint-count'),
    loupe: $('btn-loupe'), uv: $('btn-uv'), blink: $('btn-blink'), mute: $('btn-mute'),
    rA: $('loupe-readout-a'), rB: $('loupe-readout-b'), fBox: $('forensics-box'),
    fTitle: $('forensics-title'), fBadge: $('forensics-badge'), fBody: $('forensics-body'),
    fCnt: $('finds-count-chip'), live: $('status-live'),
  };

  el.rule.textContent = SIGNATURE_RULE_BANNER;
  el.scope.textContent = `${scopeSummary.plateCount} PLATES · ${scopeSummary.totalAnomalies} CLUES · ${scopeSummary.categories} TYPES`;

  const setBtnKbd = (btn, text, key) => {
    btn.textContent = `${text} `;
    const k = doc.createElement('kbd'); k.textContent = key; btn.appendChild(k);
  };

  let lastSubKey = '';

  function render(state, blinkActive = false) {
    const b = computeScoreBreakdown(state), plate = state.plate;
    const waxPct = Math.max(0, Math.min(100, (state.timeLeftSec / plate.timeLimitSec) * 100));
    const critical = waxPct <= 25 && !b.completed;

    const subKey = `${plate.id}:${state.mode}`;
    if (lastSubKey !== subKey) {
      lastSubKey = subKey;
      const tag = state.mode === 'daily' ? 'DAILY SEED' : plate.difficulty.toUpperCase();
      el.sub.textContent = `PLATE ${ROMAN[plate.index - 1] ?? plate.index} · ${plate.title.toUpperCase()} · ${tag}`;
    }

    el.mode.classList.toggle('active', state.mode === 'daily');
    el.mode.setAttribute('aria-pressed', String(state.mode === 'daily'));
    setBtnKbd(el.mode, state.mode === 'daily' ? 'Daily' : 'Curated', 'S');

    el.spRem.textContent = String(b.remainingCount);
    el.spStr.textContent = `×${state.streak}`;
    el.rem.textContent = `${b.remainingCount} LEFT`;
    el.prog.textContent = b.hintPenaltyPoints > 0
      ? `${b.foundCount}/${b.totalCount} FOUND · ${b.totalScore} PTS (-${b.hintPenaltyPoints} HINT)`
      : `${b.foundCount} / ${b.totalCount} FOUND · ${b.totalScore} PTS`;
    el.acc.textContent = `${b.accuracyPct}% ACC`;

    if (el.pips.childElementCount !== b.totalCount) {
      el.pips.replaceChildren();
      for (let i = 0; i < b.totalCount; i++) {
        const pip = doc.createElement('span'); pip.className = 'seal-pip'; el.pips.appendChild(pip);
      }
    }
    Array.from(el.pips.children).forEach((pip, i) => pip.classList.toggle('found', i < b.foundCount));

    el.stage.classList.toggle('wax-critical', critical);
    el.cCard.classList.toggle('critical', critical);
    el.timer.textContent = formatClock(state.timeLeftSec);
    el.waxBar.style.width = `${waxPct.toFixed(1)}%`;

    const waxH = Math.max(4, Math.round((34 * waxPct) / 100)), waxY = 56 - waxH;
    el.waxRect.setAttribute('y', String(waxY)); el.waxRect.setAttribute('height', String(waxH));
    el.wick.setAttribute('y1', String(waxY - 6)); el.wick.setAttribute('y2', String(waxY));
    el.flOut.setAttribute('cy', String(waxY - 10)); el.flIn.setAttribute('cy', String(waxY - 9));

    const toBonus = WAX_REFILL_STREAK - (state.streak % WAX_REFILL_STREAK);
    el.forecast.textContent = `STREAK ×${state.streak} → +${toBonus} (+${WAX_REFILL_SECONDS}s) · MISS (-8s)`;

    const hintsLeft = Math.max(0, MAX_HINTS - state.hintsUsed);
    el.hintCnt.textContent = `(${hintsLeft})`;
    el.hint.disabled = hintsLeft === 0 || b.remainingCount === 0 || state.ended;
    el.loupe.classList.toggle('active', state.loupeEnabled); el.loupe.setAttribute('aria-pressed', String(state.loupeEnabled));
    el.uv.classList.toggle('active', state.uvEnabled); el.uv.setAttribute('aria-pressed', String(state.uvEnabled));
    el.blink.classList.toggle('active', blinkActive); el.blink.setAttribute('aria-pressed', String(blinkActive));
    el.blink.disabled = state.ended || state.paused;
    el.mute.setAttribute('aria-pressed', String(state.muted));
    setBtnKbd(el.mute, state.muted ? 'Muted' : 'Audio', 'M');

    el.rA.textContent = state.loupeEnabled ? (blinkActive ? 'BLINK 2.0×' : state.uvEnabled ? 'UV LOUPE 2.0×' : 'LOUPE 2.0×') : 'DIRECT VIEW';
    el.rB.textContent = state.paused ? 'PAUSED' : state.mode === 'daily' ? 'DAILY SEED' : 'SYNCED';

    const f = state.forensics;
    el.fBox.classList.remove('is-miss', 'is-hint');
    if (f?.kind === 'miss') el.fBox.classList.add('is-miss');
    if (f?.kind === 'hint') el.fBox.classList.add('is-hint');
    el.fTitle.textContent = f?.title ?? 'INSPECTION BRIEF';
    el.fBadge.textContent = f?.badge ?? 'READY';
    el.fBody.textContent = f?.body ?? 'Inspect both plates with the synced 2.0× brass loupe.';
    el.fCnt.textContent = `${state.finds.length} STAMPED`;
  }

  return { render, announce: (msg) => { el.live.textContent = msg; } };
}
