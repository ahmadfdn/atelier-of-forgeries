// Core configuration, scoring constants, and taxonomy metadata for Atelier of Forgeries.

export const PLATE_WIDTH = 520;
export const PLATE_HEIGHT = 560;

export const BASE_FIND_POINTS = 150;
export const STREAK_STEP_BONUS = 50; // streak 1: +0, streak 2: +50, streak 3+: +100
export const MAX_STREAK_BONUS = 100;
export const WAX_REFILL_STREAK = 3;
export const WAX_REFILL_SECONDS = 5;
export const MISS_PENALTY_SECONDS = 8;
export const MISS_PENALTY_POINTS = 100;
export const HINT_PENALTY_POINTS = 50;
export const TIME_BONUS_PER_SEC = 10;
export const MAX_HINTS = 3;
export const HINT_DURATION_MS = 6500;
export const LOUPE_ZOOM = 1.8;
export const LOUPE_RADIUS = 58;

export const SIGNATURE_RULE_BANNER =
  'CANDLELIGHT DECAY: Wax dims frame · Miss -8s · ×3 Streak +5s Wax · [H] Hint';

export const ANOMALY_CATEGORIES = Object.freeze({
  silhouette: {
    id: 'silhouette',
    label: 'Silhouette / Pose',
    short: 'POSE',
    color: '#d97706',
    tip: 'Scan outer contours, limb angles, handles, and mirror orientations.',
  },
  chromatic: {
    id: 'chromatic',
    label: 'Chromatic / Glaze',
    short: 'GLAZE',
    color: '#0d9488',
    tip: 'Compare ceramic glazes, glass tints, book spines, and fabric accents.',
  },
  count: {
    id: 'count',
    label: 'Count / Symmetry',
    short: 'COUNT',
    color: '#2563eb',
    tip: 'Count repeated motifs: birds, flames, rungs, goblets, bells, and fish.',
  },
  detail: {
    id: 'detail',
    label: 'Story / Micro-Detail',
    short: 'DETAIL',
    color: '#be123c',
    tip: 'Inspect numerals, seals, flames, steam wisps, and tiny mechanical parts.',
  },
});

export function getCategoryMeta(categoryId) {
  return ANOMALY_CATEGORIES[categoryId] ?? ANOMALY_CATEGORIES.detail;
}
