// Verifies scope counts (8 plates, 120 anomalies, 4 sets, 6 types), geometry spacing, Daily Seed, miss forensics, and ledger math.
import assert from 'node:assert/strict';
import { applyBlinkPulse, computeScoreBreakdown, evaluateInspectionClick, selectActiveAnomalies } from '../game/src/engine/diffEngine.js';
import { PLATES, getScopeSummary } from '../game/src/scenes/sceneRegistry.js';
import { PLATE_HEIGHT, PLATE_WIDTH } from '../game/src/config.js';

const scope = getScopeSummary();
assert.equal(scope.plateCount, 8, 'Expected 8 full-bleed plates');
assert.equal(scope.totalAnomalies, 120, 'Expected 120 total handcrafted anomalies');
assert.equal(scope.categories, 6, 'Expected 6 anomaly categories');
assert.equal(scope.sets, 4, 'Expected 4 escalating sets');

for (const plate of PLATES) {
  assert.equal(plate.anomalies.length, 15, `${plate.id} expected 15 anomalies`);
  const dailyA = selectActiveAnomalies(plate, 'daily', '2026-12-15');
  const dailyB = selectActiveAnomalies(plate, 'daily', '2026-12-15');
  assert.equal(dailyA.length, 10, `${plate.id} daily seed should pick 10 clues`);
  assert.deepEqual(dailyA.map((x) => x.id), dailyB.map((x) => x.id), `${plate.id} daily seed must be deterministic`);

  for (let i = 0; i < plate.anomalies.length; i++) {
    const a = plate.anomalies[i];
    assert.ok(a.x >= 44 && a.x <= PLATE_WIDTH - 44, `${plate.id}:${a.id} x out of bounds: ${a.x}`);
    assert.ok(a.y >= 44 && a.y <= PLATE_HEIGHT - 44, `${plate.id}:${a.id} y out of bounds: ${a.y}`);
    assert.ok(a.hitRadius >= 24 && a.hitRadius <= 34, `${plate.id}:${a.id} hitRadius unexpected: ${a.hitRadius}`);
    for (let j = i + 1; j < plate.anomalies.length; j++) {
      const b = plate.anomalies[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      assert.ok(dist >= 54, `${plate.id}: ${a.id} & ${b.id} too close (${dist.toFixed(1)}px)`);
    }
  }
}

const plate = PLATES[0];
const activeAnomalies = selectActiveAnomalies(plate, 'curated');
const foundIds = new Set();
const finds = [];
let streak = 0, maxStreak = 0;

for (let i = 0; i < activeAnomalies.length; i++) {
  if (i === 5) {
    const miss = evaluateInspectionClick(activeAnomalies, foundIds, 296, 300, streak);
    assert.equal(miss.hit, false);
    assert.ok(miss.nearestDistancePx > 0);
    assert.equal(miss.regionDeltaPct, 0);
    streak = 0;
  }
  const a = activeAnomalies[i];
  const hit = evaluateInspectionClick(activeAnomalies, foundIds, a.x, a.y, streak);
  assert.equal(hit.hit, true);
  foundIds.add(a.id);
  streak = hit.nextStreak;
  maxStreak = Math.max(maxStreak, streak);
  finds.push({ id: a.id, basePoints: hit.basePoints, streakBonus: hit.streakBonus, pointsEarned: hit.pointsEarned });
}

const simState = { plate, activeAnomalies, finds, timeLeftSec: 42, missCount: 1, hintsUsed: 1, blinksUsed: 0, maxStreak };
applyBlinkPulse(simState);
assert.equal(simState.timeLeftSec, 40);
assert.equal(simState.blinksUsed, 1);

const victoryBreakdown = computeScoreBreakdown(simState);
const expectedTotal =
  victoryBreakdown.baseFindPoints +
  victoryBreakdown.streakBonusPoints +
  victoryBreakdown.waxTimeBonus -
  victoryBreakdown.missPenaltyPoints -
  victoryBreakdown.hintPenaltyPoints;

assert.equal(victoryBreakdown.totalScore, expectedTotal, 'Victory breakdown must reconcile exactly');
assert.equal(victoryBreakdown.foundCount, 10);
assert.equal(victoryBreakdown.remainingCount, 0);
assert.equal(victoryBreakdown.completed, true);

console.log(
  `verify-math PASS: ${scope.plateCount} plates, ${scope.totalAnomalies} anomalies, ${scope.sets} sets, ${scope.categories} types reconciled (sample total=${victoryBreakdown.totalScore}).`
);
