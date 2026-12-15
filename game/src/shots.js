// Deterministic screenshot scenario driver for verifying all 4 pairwise "Wow Moment" views.

import { PLATE_HEIGHT, PLATE_WIDTH } from './config.js';
import { PLATES } from './scenes/sceneRegistry.js';

function simulateFind(game, anomalyIndex, splitSec, nowMs) {
  const a = game.state.plate.anomalies[anomalyIndex];
  game.state.elapsedSec += splitSec;
  game.state.timeLeftSec = Math.max(1, game.state.timeLeftSec - splitSec);
  game.stampAt(a.x, a.y, nowMs);
}

export function applyShotScenario(game, shotName) {
  game.frozenClock = true;
  const nowMs = performance.now();

  if (shotName === '1-glasshouse-hunt') {
    game.loadPlate('glasshouse');
    game.state.timeLeftSec = 105;
    simulateFind(game, 0, 6.2, nowMs - 8000);
    simulateFind(game, 2, 7.5, nowMs - 6000);
    simulateFind(game, 3, 6.8, nowMs - 4000);
    simulateFind(game, 6, 6.5, nowMs - 200);
    // Position synced 1.8x brass loupe directly over unfound butterfly cloche anomaly
    game.state.loupeEnabled = true;
    game.state.uvEnabled = false;
    game.state.cursor = { x: 398, y: 262, active: true };
    game.renderFrame(nowMs);
    return true;
  }

  if (shotName === '2-clockmaker-forensics') {
    game.loadPlate('clockmaker');
    game.state.timeLeftSec = 68;
    simulateFind(game, 0, 8.2, nowMs - 9000);
    simulateFind(game, 1, 7.1, nowMs - 7000);
    simulateFind(game, 2, 9.4, nowMs - 5500);
    simulateFind(game, 5, 6.6, nowMs - 4000);
    simulateFind(game, 7, 8.8, nowMs - 2600);
    // Trigger Brass Hint Sonar on an unfound anomaly (window owl) first
    game.triggerHint(nowMs - 500);
    // Then trigger a deliberate real misclick to populate Miss Forensics Audit + Ink Blot while Hint Sonar stays active
    game.stampAt(260, 290, nowMs - 250);
    // Drop candle wax into critical red threshold (< 25%) to demonstrate in-frame urgency
    game.state.timeLeftSec = 22;
    game.state.loupeEnabled = true;
    game.state.uvEnabled = true;
    game.state.cursor = { x: 322, y: 410, active: true };
    game.renderFrame(nowMs);
    return true;
  }

  if (shotName === '3-casebook-atlas') {
    game.loadPlate('bookshop');
    game.recordsByPlate.glasshouse = { completed: true, stars: 3, bestScore: 2290, grade: 'S' };
    game.recordsByPlate.clockmaker = { completed: true, stars: 2, bestScore: 2040, grade: 'A' };
    game.renderFrame(nowMs);
    game.atlas.open('bookshop', game.recordsByPlate);
    return true;
  }

  if (shotName === '4-chronicle-ledger') {
    game.loadPlate('glasshouse');
    game.state.timeLeftSec = 105;
    const splits = [6.4, 8.1, 7.3, 9.5, 6.8, 11.2, 7.9, 8.4];
    splits.forEach((sec, idx) => {
      if (idx === 4) {
        // Record 1 authentic miss mid-run so audit table & accuracy reflect real gameplay
        game.stampAt(180, 180, nowMs - 5000);
      }
      simulateFind(game, idx, sec, nowMs - (splits.length - idx) * 900);
    });
    game.renderFrame(nowMs);
    return true;
  }

  return false;
}

export function applyShotIfRequested(game) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return false;
  return applyShotScenario(game, shot);
}

export function auditAllPlatesPixelDiff() {
  const cA = document.createElement('canvas');
  const cB = document.createElement('canvas');
  cA.width = PLATE_WIDTH;
  cA.height = PLATE_HEIGHT;
  cB.width = PLATE_WIDTH;
  cB.height = PLATE_HEIGHT;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });
  const ctxB = cB.getContext('2d', { willReadFrequently: true });

  const report = [];
  for (const plate of PLATES) {
    ctxA.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    ctxB.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    plate.render(ctxA, PLATE_WIDTH, PLATE_HEIGHT, 'original');
    plate.render(ctxB, PLATE_WIDTH, PLATE_HEIGHT, 'forgery');

    const imgA = ctxA.getImageData(0, 0, PLATE_WIDTH, PLATE_HEIGHT).data;
    const imgB = ctxB.getImageData(0, 0, PLATE_WIDTH, PLATE_HEIGHT).data;

    const perAnomaly = plate.anomalies.map((a) => ({ id: a.id, changedPixels: 0 }));
    let outsidePixels = 0;

    const outsideSamples = [];
    for (let y = 0; y < PLATE_HEIGHT; y++) {
      for (let x = 0; x < PLATE_WIDTH; x++) {
        const idx = (y * PLATE_WIDTH + x) * 4;
        const delta =
          Math.abs(imgA[idx] - imgB[idx]) +
          Math.abs(imgA[idx + 1] - imgB[idx + 1]) +
          Math.abs(imgA[idx + 2] - imgB[idx + 2]);
        if (delta > 18) {
          let matched = false;
          for (let i = 0; i < plate.anomalies.length; i++) {
            const a = plate.anomalies[i];
            if (Math.hypot(x - a.x, y - a.y) <= a.hitRadius + 10) {
              perAnomaly[i].changedPixels += 1;
              matched = true;
              break;
            }
          }
          if (!matched) {
            outsidePixels += 1;
            if (outsideSamples.length < 3000 && (x + y) % 11 === 0) {
              outsideSamples.push([x, y]);
            }
          }
        }
      }
    }
    report.push({ id: plate.id, perAnomaly, outsidePixels, outsideSamples });
  }
  return report;
}

export function registerShotsApi(game) {
  window.__GAME_SHOTS__ = {
    apply: (shotName) => applyShotScenario(game, shotName),
    auditPlates: () => auditAllPlatesPixelDiff(),
  };
}
