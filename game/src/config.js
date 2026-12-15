// Core configuration, scoring constants, and 6-category anomaly taxonomy.

export const PLATE_WIDTH = 520;
export const PLATE_HEIGHT = 560;

export const BASE_FIND_POINTS = 150;
export const STREAK_STEP_BONUS = 50;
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
export const LOUPE_RADIUS = 56;

export const SIGNATURE_RULE_BANNER =
  'CANDLELIGHT DECAY: Wax dims frame · Miss -8s · ×3 Streak +5s Wax · [H] Hint';

export const ANOMALY_CATEGORIES = Object.freeze({
  architecture: {
    id: 'architecture',
    label: 'Structure & Silhouette',
    short: 'ARCH',
    color: '#d97706',
    tip: 'Inspect roof gables, spires, awnings, bridges, and structural silhouettes.',
  },
  chromatic: {
    id: 'chromatic',
    label: 'Pigment & Glaze',
    short: 'GLAZE',
    color: '#0d9488',
    tip: 'Compare roof tiles, awnings, ceramic glazes, sails, and foliage tints.',
  },
  count: {
    id: 'count',
    label: 'Count & Symmetry',
    short: 'COUNT',
    color: '#2563eb',
    tip: 'Count repeated motifs: birds, windows, bollards, sails, lanterns, and koi.',
  },
  lighting: {
    id: 'lighting',
    label: 'Lantern & Glow',
    short: 'LIGHT',
    color: '#f59e0b',
    tip: 'Check lit vs snuffed lanterns, glowing windows, beacons, and crystal luminescence.',
  },
  signage: {
    id: 'signage',
    label: 'Clocks & Emblems',
    short: 'SIGN',
    color: '#be123c',
    tip: 'Verify clock hands, Roman numerals, weathervanes, and emblem seals.',
  },
  reflection: {
    id: 'reflection',
    label: 'Water & Pose',
    short: 'MIRROR',
    color: '#7c3aed',
    tip: 'Compare water reflections, boat directions, pennants, and creature poses.',
  },
});

export function getCategoryMeta(categoryId) {
  return ANOMALY_CATEGORIES[categoryId] ?? ANOMALY_CATEGORIES.architecture;
}
