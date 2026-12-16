// Atelier of Forgeries v5 - game loop, Curated/Daily Seed modes, 2.0x Brass/UV/Blink loupe & Candlelight Decay.
import { BLINK_DURATION_MS, HINT_DURATION_MS, MAX_HINTS, MISS_PENALTY_SECONDS, PLATE_HEIGHT, PLATE_WIDTH } from './config.js';
import { AudioFoley } from './engine/audioFoley.js';
import { applyBlinkPulse, computeScoreBreakdown, evaluateInspectionClick, selectActiveAnomalies } from './engine/diffEngine.js';
import { renderPlateOverlays } from './engine/loupeRenderer.js';
import { PLATES, getPlateById, getScopeSummary } from './scenes/sceneRegistry.js';
import { createCasebookAtlas } from './ui/casebookAtlas.js';
import { createChronicleLedger } from './ui/chronicleLedger.js';
import { createHudController } from './ui/hudController.js';
import { applyShotIfRequested, registerShotsApi } from './shots.js';

const $ = (id) => document.getElementById(id);

export class AtelierGame {
  constructor() {
    this.canvasOrig = $('canvas-original'); this.canvasForg = $('canvas-forgery');
    this.ctxOrig = this.canvasOrig.getContext('2d'); this.ctxForg = this.canvasForg.getContext('2d');
    this.offOrig = document.createElement('canvas'); this.offForg = document.createElement('canvas');
    this.offOrig.width = this.offForg.width = PLATE_WIDTH;
    this.offOrig.height = this.offForg.height = PLATE_HEIGHT;

    this.audio = new AudioFoley();
    this.scopeSummary = getScopeSummary();
    this.hud = createHudController(document, this.scopeSummary);
    this.recordsByPlate = {};
    this.mode = 'curated';
    this.dailySeedKey = '2026-12-16';

    this.atlas = createCasebookAtlas(document, (id) => this.loadPlate(id, this.mode));
    this.chronicle = createChronicleLedger(document, {
      onOpenAtlas: () => this.atlas.open(this.state.plate.id, this.recordsByPlate),
      onDailySeed: () => this.loadPlate(this.state.plate.id, 'daily'),
      onReplay: () => this.loadPlate(this.state.plate.id, this.mode),
      onNextPlate: () => this.loadPlate(PLATES[this.state.plate.index % PLATES.length].id, this.mode),
    });

    this.keysHeld = new Set();
    this.lastFrameMs = performance.now();
    this.frozenClock = false;
    this.loadPlate(PLATES[0].id, 'curated');
    this._bindEvents();
  }

  loadPlate(plateId, mode = this.mode) {
    this.mode = mode;
    const plate = getPlateById(plateId);
    const activeAnomalies = selectActiveAnomalies(plate, mode, this.dailySeedKey);
    const activeIds = new Set(activeAnomalies.map((a) => a.id));
    this.chronicle.close(); this.atlas.close();

    const cO = this.offOrig.getContext('2d'), cF = this.offForg.getContext('2d');
    cO.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT); cF.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    plate.render(cO, PLATE_WIDTH, PLATE_HEIGHT, 'original', activeIds);
    plate.render(cF, PLATE_WIDTH, PLATE_HEIGHT, 'forgery', activeIds);

    this.state = {
      plate, mode, activeAnomalies, timeLeftSec: plate.timeLimitSec, elapsedSec: 0, lastFindElapsedSec: 0,
      finds: [], foundIds: new Set(), missCount: 0, hintsUsed: 0, blinksUsed: 0, blinkUntilMs: 0,
      streak: 0, maxStreak: 0, hintState: null, loupeEnabled: true, uvEnabled: false,
      muted: this.audio.muted, paused: false, ended: false,
      cursor: { x: 300, y: 290, active: true }, reticleActive: false, inkBlots: [], sparkles: [],
      forensics: {
        kind: 'ready', title: 'INSPECTION BRIEF', badge: `${activeAnomalies.length} CLUES`,
        body: `Compare ${plate.title} (${mode === 'daily' ? `Daily Seed ${this.dailySeedKey}` : plate.difficulty}). Spot ${activeAnomalies.length} differences across pose, glaze, light, and detail.`,
      },
    };
    this.hud.announce(`Loaded Plate ${plate.index}: ${plate.title}`);
    this.renderFrame(performance.now());
  }

  triggerBlink(nowMs = performance.now()) {
    if (this.state.ended || this.state.paused) return false;
    const spent = applyBlinkPulse(this.state);
    this.state.loupeEnabled = true; this.state.blinkUntilMs = nowMs + BLINK_DURATION_MS;
    this.state.forensics = { kind: 'hint', title: 'CHRONO-FLICKER BLINK', badge: `-${Math.round(spent)}s WAX`, body: 'Optical blink comparator alternating Original ↔ Forgery inside the 2.0× brass loupe.' };
    this.audio.playHint(); this.renderFrame(nowMs); return true;
  }

  stampAt(x, y, nowMs = performance.now()) {
    if (this.state.ended || this.state.paused) return null;
    const res = evaluateInspectionClick(this.state.activeAnomalies, this.state.foundIds, x, y, this.state.streak);
    if (res.hit) {
      const splitSec = Math.max(0.2, this.state.elapsedSec - this.state.lastFindElapsedSec);
      this.state.lastFindElapsedSec = this.state.elapsedSec;
      this.state.foundIds.add(res.anomaly.id);
      this.state.streak = res.nextStreak;
      this.state.maxStreak = Math.max(this.state.maxStreak, res.nextStreak);
      if (res.waxRefillSec > 0) this.state.timeLeftSec = Math.min(this.state.plate.timeLimitSec, this.state.timeLeftSec + res.waxRefillSec);
      this.state.finds.push({ id: res.anomaly.id, label: res.anomaly.label, category: res.anomaly.category, basePoints: res.basePoints, streakBonus: res.streakBonus, pointsEarned: res.pointsEarned, splitSec, timestampMs: nowMs });
      this.state.sparkles.push({ x: res.anomaly.x, y: res.anomaly.y, createdAtMs: nowMs });
      if (this.state.hintState?.anomalyId === res.anomaly.id) this.state.hintState = null;
      const bonusMsg = res.waxRefillSec > 0 ? ` · +${res.waxRefillSec}s WAX REFILL!` : '';
      this.state.forensics = { kind: 'hit', title: 'FORGERY VERIFIED', badge: `+${res.pointsEarned} PTS`, body: `${res.anomaly.label}: ${res.anomaly.clue}${bonusMsg}` };
      this.audio.playFind(this.state.streak);
      this.hud.announce(`Found ${res.anomaly.label}. ${this.state.activeAnomalies.length - this.state.finds.length} remaining.`);
      if (this.state.finds.length >= this.state.activeAnomalies.length) this._finishPlate(true);
    } else {
      this.state.missCount += 1; this.state.streak = 0;
      this.state.timeLeftSec = Math.max(0, this.state.timeLeftSec - MISS_PENALTY_SECONDS);
      this.state.inkBlots.push({ x, y, createdAtMs: nowMs });
      this.state.forensics = { kind: 'miss', title: 'MISS FORENSICS AUDIT', badge: '-8s · -100 PTS', body: res.counterplayTip };
      this.audio.playMiss();
      this.hud.announce(`Miss ink blot (-8s). Nearest clue ${res.nearestDistancePx}px ${res.bearing}.`);
      if (this.state.timeLeftSec <= 0) this._finishPlate(false);
    }
    this.renderFrame(nowMs); return res;
  }

  triggerHint(nowMs = performance.now()) {
    if (this.state.ended || this.state.paused || this.state.hintsUsed >= MAX_HINTS) return null;
    const target = this.state.activeAnomalies.find((a) => !this.state.foundIds.has(a.id));
    if (!target) return null;
    this.state.hintsUsed += 1; this.state.hintState = { anomalyId: target.id, startedAtMs: nowMs };
    this.state.forensics = { kind: 'hint', title: 'BRASS SONAR ACTIVE', badge: `HINT ${this.state.hintsUsed}/${MAX_HINTS}`, body: `Radar locked near ${target.label} (-50 pts). ${target.clue}` };
    this.audio.playHint(); this.hud.announce(`Hint activated for ${target.label}`); this.renderFrame(nowMs);
    return target;
  }

  _finishPlate(victory) {
    this.state.ended = true;
    const b = computeScoreBreakdown(this.state), prev = this.recordsByPlate[this.state.plate.id];
    if (!prev || b.totalScore >= prev.bestScore) this.recordsByPlate[this.state.plate.id] = { completed: victory, stars: b.stars, bestScore: b.totalScore, grade: b.grade };
    this.audio.playComplete(victory);
    this.chronicle.open(this.state, PLATES[this.state.plate.index < PLATES.length ? this.state.plate.index : 0], this.offForg);
  }

  _toPlateCoords(canvas, cx, cy) {
    const r = canvas.getBoundingClientRect();
    return { x: Math.max(0, Math.min(PLATE_WIDTH, ((cx - r.left) / r.width) * PLATE_WIDTH)), y: Math.max(0, Math.min(PLATE_HEIGHT, ((cy - r.top) / r.height) * PLATE_HEIGHT)) };
  }

  _bindEvents() {
    for (const c of [this.canvasOrig, this.canvasForg]) {
      c.addEventListener('pointermove', (e) => { const pt = this._toPlateCoords(c, e.clientX, e.clientY); this.state.cursor = { ...pt, active: true }; this.state.reticleActive = false; });
      c.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; this.audio.unlock(); const pt = this._toPlateCoords(c, e.clientX, e.clientY); this.state.cursor = { ...pt, active: true }; this.stampAt(pt.x, pt.y); });
    }
    $('btn-hint').addEventListener('click', () => this.triggerHint());
    $('btn-loupe').addEventListener('click', () => { this.state.loupeEnabled = !this.state.loupeEnabled; this.renderFrame(performance.now()); });
    $('btn-uv').addEventListener('click', () => { this.state.uvEnabled = !this.state.uvEnabled; this.renderFrame(performance.now()); });
    $('btn-blink').addEventListener('click', () => this.triggerBlink());
    $('btn-mode').addEventListener('click', () => this.loadPlate(this.state.plate.id, this.mode === 'daily' ? 'curated' : 'daily'));
    $('btn-atlas').addEventListener('click', () => this.atlas.open(this.state.plate.id, this.recordsByPlate));
    $('btn-reset').addEventListener('click', () => this.loadPlate(this.state.plate.id, this.mode));
    $('btn-mute').addEventListener('click', () => { this.state.muted = this.audio.toggleMute(); this.renderFrame(performance.now()); });

    window.addEventListener('keydown', (e) => {
      if (this.atlas.isOpen() || this.chronicle.isOpen()) return;
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
      this.keysHeld.add(k);
      if (k === 'enter') this.stampAt(this.state.cursor.x, this.state.cursor.y);
      else if (k === 'f') this.triggerBlink();
      else if (k === 'h') this.triggerHint();
      else if (k === 'z') this.state.loupeEnabled = !this.state.loupeEnabled;
      else if (k === 'l') this.state.uvEnabled = !this.state.uvEnabled;
      else if (k === 's') this.loadPlate(this.state.plate.id, this.mode === 'daily' ? 'curated' : 'daily');
      else if (k === 'a') this.atlas.open(this.state.plate.id, this.recordsByPlate);
      else if (k === 'r') this.loadPlate(this.state.plate.id, this.mode);
      else if (k === 'm') this.state.muted = this.audio.toggleMute();
      else if (k === ' ') this.state.paused = !this.state.paused;
    });
    window.addEventListener('keyup', (e) => this.keysHeld.delete(e.key.toLowerCase()));
  }

  step(dtSec, nowMs) {
    if (!this.frozenClock && !this.state.paused && !this.state.ended && !this.atlas.isOpen()) {
      this.state.elapsedSec += dtSec; this.state.timeLeftSec = Math.max(0, this.state.timeLeftSec - dtSec);
      if (this.state.timeLeftSec <= 0) this._finishPlate(false);
    }
    const vx = (this.keysHeld.has('arrowright') ? 1 : 0) - (this.keysHeld.has('arrowleft') ? 1 : 0);
    const vy = (this.keysHeld.has('arrowdown') ? 1 : 0) - (this.keysHeld.has('arrowup') ? 1 : 0);
    if (vx || vy) {
      this.state.reticleActive = true; this.state.cursor.active = true;
      this.state.cursor.x = Math.max(20, Math.min(PLATE_WIDTH - 20, this.state.cursor.x + vx * 280 * dtSec));
      this.state.cursor.y = Math.max(20, Math.min(PLATE_HEIGHT - 20, this.state.cursor.y + vy * 280 * dtSec));
    }
    if (this.state.hintState && nowMs - this.state.hintState.startedAtMs > HINT_DURATION_MS) this.state.hintState = null;
  }

  renderFrame(nowMs) {
    this.ctxOrig.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT); this.ctxForg.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    this.ctxOrig.drawImage(this.offOrig, 0, 0); this.ctxForg.drawImage(this.offForg, 0, 0);
    const blinkActive = nowMs < (this.state.blinkUntilMs ?? 0);
    const waxPct = this.state.ended ? 100 : Math.max(0, Math.min(100, (this.state.timeLeftSec / this.state.plate.timeLimitSec) * 100));
    const shared = { activeAnomalies: this.state.activeAnomalies, finds: this.state.finds, hintState: this.state.hintState, cursor: this.state.cursor, loupeEnabled: this.state.loupeEnabled, uvEnabled: this.state.uvEnabled, blinkActive, waxPct, reticleActive: this.state.reticleActive, inkBlots: this.state.inkBlots, sparkles: this.state.sparkles, nowMs };
    renderPlateOverlays({ ctx: this.ctxOrig, sourceCanvas: this.offOrig, alternateCanvas: this.offForg, ...shared });
    renderPlateOverlays({ ctx: this.ctxForg, sourceCanvas: this.offForg, alternateCanvas: this.offOrig, ...shared });
    this.hud.render(this.state, blinkActive);
  }

  startLoop() {
    const tick = (nowMs) => {
      const dt = Math.min(0.1, Math.max(0, (nowMs - this.lastFrameMs) / 1000)); this.lastFrameMs = nowMs;
      this.step(dt, nowMs); this.renderFrame(nowMs); requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

const game = new AtelierGame();
registerShotsApi(game);
if (!applyShotIfRequested(game)) game.startLoop();
else game.renderFrame(performance.now());
