// Pure, auditable difference-detection, Daily Seed subset selection, miss forensics, and ledger math.
import {
  BASE_FIND_POINTS, BLINK_WAX_COST_SECONDS, HINT_PENALTY_POINTS, MAX_STREAK_BONUS,
  MISS_PENALTY_POINTS, MISS_PENALTY_SECONDS, STREAK_STEP_BONUS, TIME_BONUS_PER_SEC,
  WAX_REFILL_SECONDS, WAX_REFILL_STREAK, getCategoryMeta,
} from '../config.js';
import { createRng, hashSeed } from './prng.js';

export function computeBearingLabel(dx, dy) {
  if (Math.hypot(dx, dy) < 1) return 'CENTER';
  return ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'][Math.round((((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360) / 45) % 8];
}

export function selectActiveAnomalies(plate, mode = 'curated', seedKey = '2026-12-16') {
  const pool = plate.anomalies;
  if (mode === 'daily') {
    const rng = createRng(hashSeed(plate.seed ?? 1, `daily:${plate.id}:${seedKey}`)), arr = [...pool];
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    return arr.slice(0, Math.min(10, arr.length));
  }
  return pool.slice(0, Math.min(plate.curatedCount ?? pool.length, pool.length));
}

export function applyBlinkPulse(state) {
  const next = Math.max(1, state.timeLeftSec - BLINK_WAX_COST_SECONDS), spent = Math.max(0, state.timeLeftSec - next);
  state.timeLeftSec = next; state.blinksUsed = (state.blinksUsed ?? 0) + 1;
  return spent;
}

export function evaluateInspectionClick(plateOrList, foundIds, cx, cy, curStreak = 0) {
  const list = Array.isArray(plateOrList) ? plateOrList : plateOrList.anomalies;
  const found = foundIds instanceof Set ? foundIds : new Set(foundIds);
  let matched = null, mDist = Infinity, nearest = null, nDist = Infinity;
  for (const a of list) {
    if (found.has(a.id)) continue;
    const d = Math.hypot(cx - a.x, cy - a.y);
    if (d < nDist) { nDist = d; nearest = a; }
    if (d <= a.hitRadius && d < mDist) { mDist = d; matched = a; }
  }
  if (matched) {
    const nextStreak = curStreak + 1;
    const streakBonus = Math.min(MAX_STREAK_BONUS, Math.max(0, nextStreak - 1) * STREAK_STEP_BONUS);
    return {
      hit: true, anomaly: matched, distancePx: Math.round(mDist), nextStreak,
      basePoints: BASE_FIND_POINTS, streakBonus, pointsEarned: BASE_FIND_POINTS + streakBonus,
      waxRefillSec: nextStreak % WAX_REFILL_STREAK === 0 ? WAX_REFILL_SECONDS : 0,
    };
  }
  const cat = getCategoryMeta(nearest?.category), dist = nearest ? Math.round(nDist) : 0, thr = nearest ? nearest.hitRadius : 30;
  const bearing = computeBearingLabel(nearest ? nearest.x - cx : 0, nearest ? nearest.y - cy : 0);
  return {
    hit: false, nearestAnomaly: nearest, nearestDistancePx: dist, thresholdPx: thr, bearing,
    regionDeltaPct: 0, penaltySeconds: MISS_PENALTY_SECONDS, penaltyPoints: MISS_PENALTY_POINTS,
    counterplayTip: nearest ? `0% delta at stamp. Nearest ${cat.short} clue is ${dist}px ${bearing} (hit <= ${thr}px). ${cat.tip}` : 'No unfound anomalies remain.',
  };
}

export function computeScoreBreakdown(state) {
  const active = state.activeAnomalies ?? state.plate.anomalies;
  const totalCount = active.length, foundCount = state.finds.length;
  const remainingCount = Math.max(0, totalCount - foundCount), completed = foundCount >= totalCount && totalCount > 0;
  let baseFindPoints = 0, streakBonusPoints = 0;
  for (const f of state.finds) { baseFindPoints += f.basePoints ?? BASE_FIND_POINTS; streakBonusPoints += f.streakBonus ?? 0; }
  const waxRemainingSec = Math.max(0, Math.round(state.timeLeftSec));
  const waxTimeBonus = completed ? waxRemainingSec * TIME_BONUS_PER_SEC : 0;
  const missCount = state.missCount ?? 0, hintsUsed = state.hintsUsed ?? 0, blinksUsed = state.blinksUsed ?? 0;
  const missPenaltyPoints = missCount * MISS_PENALTY_POINTS, hintPenaltyPoints = hintsUsed * HINT_PENALTY_POINTS;
  const totalScore = Math.max(0, baseFindPoints + streakBonusPoints + waxTimeBonus - missPenaltyPoints - hintPenaltyPoints);
  const attempts = foundCount + missCount, accuracyPct = attempts > 0 ? Math.round((foundCount / attempts) * 100) : 100;
  const grade = !completed ? 'C' : accuracyPct >= 90 && hintsUsed <= 1 && waxRemainingSec >= 25 ? 'S' : accuracyPct >= 75 && waxRemainingSec >= 10 ? 'A' : 'B';
  return {
    baseFindPoints, streakBonusPoints, waxTimeBonus, missPenaltyPoints, hintPenaltyPoints, totalScore, accuracyPct,
    grade, stars: completed ? (grade === 'S' ? 3 : grade === 'A' ? 2 : 1) : 0, foundCount, totalCount,
    remainingCount, missCount, hintsUsed, blinksUsed, waxRemainingSec, maxStreak: state.maxStreak ?? 0, completed,
  };
}
