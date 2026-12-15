// Verifies scope counts, anomaly geometry spacing, miss forensics, and ledger score math.

import assert from 'node:assert/strict';
import { computeScoreBreakdown, evaluateInspectionClick } from '../game/src/engine/diffEngine.js';
import { PLATES, getScopeSummary } from '../game/src/scenes/sceneRegistry.js';
import { PLATE_HEIGHT, PLATE_WIDTH } from '../game/src/config.js';

const scope = getScopeSummary();
assert.equal(scope.plateCount, 6, 'Expected 6 diorama plates');
assert.equal(scope.totalAnomalies, 60, 'Expected 60 total anomalies');
assert.equal(scope.categories, 4, 'Expected 4 anomaly categories');

for (const plate of PLATES) {
  assert.ok(plate.anomalies.length >= 8, `${plate.id} has fewer than 8 anomalies`);
  for (let i = 0; i < plate.anomalies.length; i++) {
    const a = plate.anomalies[i];
    assert.ok(a.x >= 44 && a.x <= PLATE_WIDTH - 44, `${plate.id}:${a.id} x out of bounds: ${a.x}`);
    assert.ok(a.y >= 44 && a.y <= PLATE_HEIGHT - 44, `${plate.id}:${a.id} y out of bounds: ${a.y}`);
    assert.ok(a.hitRadius >= 26 && a.hitRadius <= 38, `${plate.id}:${a.id} hitRadius unexpected: ${a.hitRadius}`);
    for (let j = i + 1; j < plate.anomalies.length; j++) {
      const b = plate.anomalies[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      assert.ok(dist >= 64, `${plate.id}: ${a.id} & ${b.id} too close (${dist.toFixed(1)}px)`);
    }
  }
}

// Simulate full Plate I run with 1 miss and 1 hint
const plate = PLATES[0];
const foundIds = new Set();
const finds = [];
let streak = 0;
let maxStreak = 0;

for (let i = 0; i < plate.anomalies.length; i++) {
  if (i === 4) {
    const miss = evaluateInspectionClick(plate, foundIds, 180, 180, streak);
    assert.equal(miss.hit, false);
    assert.ok(miss.nearestDistancePx > 0);
    assert.equal(miss.regionDeltaPct, 0);
    streak = 0;
  }
  const a = plate.anomalies[i];
  const hit = evaluateInspectionClick(plate, foundIds, a.x, a.y, streak);
  assert.equal(hit.hit, true);
  foundIds.add(a.id);
  streak = hit.nextStreak;
  maxStreak = Math.max(maxStreak, streak);
  finds.push({
    id: a.id,
    basePoints: hit.basePoints,
    streakBonus: hit.streakBonus,
    pointsEarned: hit.pointsEarned,
  });
}

const victoryBreakdown = computeScoreBreakdown({
  plate,
  finds,
  timeLeftSec: 40,
  missCount: 1,
  hintsUsed: 1,
  maxStreak,
});

const expectedTotal =
  victoryBreakdown.baseFindPoints +
  victoryBreakdown.streakBonusPoints +
  victoryBreakdown.waxTimeBonus -
  victoryBreakdown.missPenaltyPoints -
  victoryBreakdown.hintPenaltyPoints;

assert.equal(victoryBreakdown.totalScore, expectedTotal, 'Victory breakdown must reconcile exactly');
assert.equal(victoryBreakdown.foundCount, 8);
assert.equal(victoryBreakdown.remainingCount, 0);
assert.equal(victoryBreakdown.completed, true);

// Simulate incomplete timeout run
const failBreakdown = computeScoreBreakdown({
  plate,
  finds: finds.slice(0, 3),
  timeLeftSec: 0,
  missCount: 2,
  hintsUsed: 1,
  maxStreak: 2,
});
assert.equal(failBreakdown.completed, false);
assert.equal(failBreakdown.waxTimeBonus, 0);
assert.equal(failBreakdown.stars, 0);

console.log(
  `verify-math PASS: ${scope.plateCount} plates, ${scope.totalAnomalies} anomalies, all geometry & ledger math reconciled (sample S/A/B total=${victoryBreakdown.totalScore}).`
);
