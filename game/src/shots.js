// Deterministic screenshot scenario driver & 120-anomaly pixel-diff fairness auditor.
import { PLATE_HEIGHT, PLATE_WIDTH } from './config.js';
import { PLATES } from './scenes/sceneRegistry.js';

function simulateFind(game, idx, splitSec, nowMs) {
  const a = game.state.activeAnomalies[idx];
  game.state.elapsedSec += splitSec;
  game.state.timeLeftSec = Math.max(1, game.state.timeLeftSec - splitSec);
  game.stampAt(a.x, a.y, nowMs);
}

export function applyShotScenario(game, shotName) {
  game.frozenClock = true;
  const nowMs = performance.now();

  if (shotName === '1-conservatory-hall') {
    game.loadPlate('conservatory', 'curated');
    game.state.timeLeftSec = 115;
    simulateFind(game, 0, 6.2, nowMs - 8000);
    simulateFind(game, 1, 7.1, nowMs - 6000);
    simulateFind(game, 2, 6.8, nowMs - 4000);
    simulateFind(game, 8, 6.9, nowMs - 300);
    // Magnify unfound marble koi fountain with synced 2.0x brass loupe
    const target = game.state.activeAnomalies[6];
    game.state.loupeEnabled = true;
    game.state.uvEnabled = false;
    game.state.cursor = { x: target.x, y: target.y, active: true };
    game.renderFrame(nowMs);
    return true;
  }

  if (shotName === '2-clockshop-forensics') {
    game.loadPlate('clockshop', 'curated');
    game.state.timeLeftSec = 70;
    simulateFind(game, 0, 7.4, nowMs - 9000);
    simulateFind(game, 1, 6.8, nowMs - 7000);
    simulateFind(game, 2, 8.2, nowMs - 5500);
    simulateFind(game, 6, 7.1, nowMs - 4000);
    simulateFind(game, 9, 8.5, nowMs - 2600);
    // Brass Hint Sonar on unfound Watchman Cornice Owl (index 3)
    game.triggerHint(nowMs - 500);
    // Clean misclick on open dark canal water well clear of Hint Zone, stamps, and UV loupe
    game.stampAt(288, 502, nowMs - 250);
    // Drop candle wax into critical red chiaroscuro threshold (< 25%)
    game.state.timeLeftSec = 22;
    const skiff = game.state.activeAnomalies[7];
    game.state.loupeEnabled = true;
    game.state.uvEnabled = true;
    game.state.cursor = { x: skiff.x, y: skiff.y, active: true };
    game.renderFrame(nowMs);
    return true;
  }

  if (shotName === '3-casebook-atlas') {
    game.loadPlate('venetiancafe', 'curated');
    game.recordsByPlate.conservatory = { completed: true, stars: 3, bestScore: 2680, grade: 'S' };
    game.recordsByPlate.clockshop = { completed: true, stars: 2, bestScore: 2340, grade: 'A' };
    game.recordsByPlate.harborbookshop = { completed: true, stars: 3, bestScore: 2890, grade: 'S' };
    game.renderFrame(nowMs);
    game.atlas.open('venetiancafe', game.recordsByPlate);
    return true;
  }

  if (shotName === '4-chronicle-ledger') {
    game.loadPlate('conservatory', 'curated');
    game.state.timeLeftSec = 115;
    const splits = [5.8, 7.2, 6.4, 8.1, 6.9, 9.6, 7.3, 6.5, 8.4, 6.8];
    splits.forEach((sec, idx) => {
      if (idx === 5) game.stampAt(296, 300, nowMs - 5000);
      simulateFind(game, idx, sec, nowMs - (splits.length - idx) * 900);
    });
    game.renderFrame(nowMs);
    return true;
  }

  return false;
}

export function applyShotIfRequested(game) {
  const shot = new URLSearchParams(window.location.search).get('shot');
  return shot ? applyShotScenario(game, shot) : false;
}

export function auditAllPlatesPixelDiff() {
  const cA = document.createElement('canvas'), cB = document.createElement('canvas');
  cA.width = PLATE_WIDTH; cA.height = PLATE_HEIGHT;
  cB.width = PLATE_WIDTH; cB.height = PLATE_HEIGHT;
  const ctxA = cA.getContext('2d', { willReadFrequently: true });
  const ctxB = cB.getContext('2d', { willReadFrequently: true });

  const report = [];
  for (const plate of PLATES) {
    ctxA.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    ctxB.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    // Render ALL 15 pool anomalies so every single one of the 120 clues is pixel-diff audited
    plate.render(ctxA, PLATE_WIDTH, PLATE_HEIGHT, 'original', null);
    plate.render(ctxB, PLATE_WIDTH, PLATE_HEIGHT, 'forgery', null);

    const imgA = ctxA.getImageData(0, 0, PLATE_WIDTH, PLATE_HEIGHT).data;
    const imgB = ctxB.getImageData(0, 0, PLATE_WIDTH, PLATE_HEIGHT).data;

    const perAnomaly = plate.anomalies.map((a) => ({ id: a.id, changedPixels: 0 }));
    let outsidePixels = 0;
    const outsideSamples = [];

    for (let y = 0; y < PLATE_HEIGHT; y++) {
      for (let x = 0; x < PLATE_WIDTH; x++) {
        const idx = (y * PLATE_WIDTH + x) * 4;
        const delta = Math.abs(imgA[idx] - imgB[idx]) + Math.abs(imgA[idx + 1] - imgB[idx + 1]) + Math.abs(imgA[idx + 2] - imgB[idx + 2]);
        if (delta > 18) {
          let matched = false;
          for (let i = 0; i < plate.anomalies.length; i++) {
            const a = plate.anomalies[i];
            if (Math.hypot(x - a.x, y - a.y) <= a.hitRadius + 12) {
              perAnomaly[i].changedPixels += 1;
              matched = true;
              break;
            }
          }
          if (!matched) {
            outsidePixels += 1;
            if (outsideSamples.length < 3000 && (x + y) % 11 === 0) outsideSamples.push([x, y]);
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
