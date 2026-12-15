// Pure, auditable difference-detection, miss forensics, and ledger scoring math.

import {
  BASE_FIND_POINTS,
  HINT_PENALTY_POINTS,
  MAX_STREAK_BONUS,
  MISS_PENALTY_POINTS,
  STREAK_STEP_BONUS,
  TIME_BONUS_PER_SEC,
  WAX_REFILL_SECONDS,
  WAX_REFILL_STREAK,
  getCategoryMeta,
} from '../config.js';

export function computeBearingLabel(dx, dy) {
  if (Math.hypot(dx, dy) < 1) return 'CENTER';
  const deg = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
  const dirs = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'];
  return dirs[Math.round(deg / 45) % 8];
}

export function evaluateInspectionClick(plate, foundIds, clickX, clickY, currentStreak = 0) {
  const foundSet = foundIds instanceof Set ? foundIds : new Set(foundIds);
  const remaining = plate.anomalies.filter((a) => !foundSet.has(a.id));

  let matched = null;
  let matchedDist = Infinity;
  let nearest = null;
  let nearestDist = Infinity;

  for (const anomaly of remaining) {
    const dist = Math.hypot(clickX - anomaly.x, clickY - anomaly.y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = anomaly;
    }
    if (dist <= anomaly.hitRadius && dist < matchedDist) {
      matchedDist = dist;
      matched = anomaly;
    }
  }

  if (matched) {
    const nextStreak = currentStreak + 1;
    const streakBonus = Math.min(MAX_STREAK_BONUS, Math.max(0, nextStreak - 1) * STREAK_STEP_BONUS);
    const pointsEarned = BASE_FIND_POINTS + streakBonus;
    const waxRefillSec = nextStreak % WAX_REFILL_STREAK === 0 ? WAX_REFILL_SECONDS : 0;
    return {
      hit: true,
      anomaly: matched,
      distancePx: Math.round(matchedDist),
      nextStreak,
      basePoints: BASE_FIND_POINTS,
      streakBonus,
      pointsEarned,
      waxRefillSec,
    };
  }

  const dx = nearest ? nearest.x - clickX : 0;
  const dy = nearest ? nearest.y - clickY : 0;
  const catMeta = getCategoryMeta(nearest?.category);
  const roundedDist = nearest ? Math.round(nearestDist) : 0;
  const threshold = nearest ? nearest.hitRadius : 30;
  const bearing = computeBearingLabel(dx, dy);

  return {
    hit: false,
    nearestAnomaly: nearest,
    nearestDistancePx: roundedDist,
    thresholdPx: threshold,
    bearing,
    regionDeltaPct: 0,
    penaltySeconds: 8,
    penaltyPoints: MISS_PENALTY_POINTS,
    counterplayTip: nearest
      ? `0% delta at stamp. Nearest ${catMeta.short} clue is ${roundedDist}px ${bearing} (hit <= ${threshold}px). ${catMeta.tip}`
      : 'No unfound anomalies remain on this plate.',
  };
}

export function computeScoreBreakdown(state) {
  const totalCount = state.plate.anomalies.length;
  const foundCount = state.finds.length;
  const remainingCount = Math.max(0, totalCount - foundCount);
  const completed = foundCount >= totalCount && totalCount > 0;

  let baseFindPoints = 0;
  let streakBonusPoints = 0;
  for (const f of state.finds) {
    baseFindPoints += f.basePoints ?? BASE_FIND_POINTS;
    streakBonusPoints += f.streakBonus ?? 0;
  }

  const waxRemainingSec = Math.max(0, Math.round(state.timeLeftSec));
  const waxTimeBonus = completed ? waxRemainingSec * TIME_BONUS_PER_SEC : 0;
  const missCount = state.missCount ?? 0;
  const hintsUsed = state.hintsUsed ?? 0;
  const missPenaltyPoints = missCount * MISS_PENALTY_POINTS;
  const hintPenaltyPoints = hintsUsed * HINT_PENALTY_POINTS;

  const rawTotal =
    baseFindPoints + streakBonusPoints + waxTimeBonus - missPenaltyPoints - hintPenaltyPoints;
  const totalScore = Math.max(0, rawTotal);

  const totalAttempts = foundCount + missCount;
  const accuracyPct = totalAttempts > 0 ? Math.round((foundCount / totalAttempts) * 100) : 100;

  let grade = 'C';
  if (completed) {
    if (accuracyPct >= 90 && hintsUsed <= 1 && waxRemainingSec >= 25) grade = 'S';
    else if (accuracyPct >= 75 && waxRemainingSec >= 10) grade = 'A';
    else grade = 'B';
  }

  const stars = completed ? (grade === 'S' ? 3 : grade === 'A' ? 2 : 1) : 0;

  return {
    baseFindPoints,
    streakBonusPoints,
    waxTimeBonus,
    missPenaltyPoints,
    hintPenaltyPoints,
    totalScore,
    accuracyPct,
    grade,
    stars,
    foundCount,
    totalCount,
    remainingCount,
    missCount,
    hintsUsed,
    waxRemainingSec,
    maxStreak: state.maxStreak ?? 0,
    completed,
  };
}
