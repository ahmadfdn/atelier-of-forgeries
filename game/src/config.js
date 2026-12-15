// Core configuration, scoring constants, optical tools, and 6-category anomaly taxonomy.
export const PLATE_WIDTH = 600;
export const PLATE_HEIGHT = 580;

export const BASE_FIND_POINTS = 150;
export const STREAK_STEP_BONUS = 50;
export const MAX_STREAK_BONUS = 100;
export const WAX_REFILL_STREAK = 3;
export const WAX_REFILL_SECONDS = 5;
export const MISS_PENALTY_SECONDS = 8;
export const MISS_PENALTY_POINTS = 100;
export const HINT_PENALTY_POINTS = 50;
export const BLINK_WAX_COST_SECONDS = 2;
export const BLINK_DURATION_MS = 1400;
export const TIME_BONUS_PER_SEC = 10;
export const MAX_HINTS = 3;
export const HINT_DURATION_MS = 6500;
export const LOUPE_ZOOM = 2.0;
export const LOUPE_RADIUS = 62;

export const SIGNATURE_RULE_BANNER =
  'CANDLELIGHT DECAY: Wax dims frame · Miss -8s · ×3 Streak +5s · [F] Blink -2s';

export const ANOMALY_CATEGORIES = Object.freeze({
  architecture: { id: 'architecture', label: 'Structure & Detail', short: 'ARCH', color: '#d97706', tip: 'Check moldings, finials, frames, brackets, and structural silhouettes.' },
  chromatic: { id: 'chromatic', label: 'Pigment & Glaze', short: 'GLAZE', color: '#0d9488', tip: 'Compare pottery glazes, book covers, textiles, awnings, and floral tints.' },
  count: { id: 'count', label: 'Count & Symmetry', short: 'COUNT', color: '#2563eb', tip: 'Count repeated motifs: candles, birds, bottles, pastries, koi, and pendants.' },
  lighting: { id: 'lighting', label: 'Lantern & Glow', short: 'LIGHT', color: '#f59e0b', tip: 'Check lit vs snuffed flames, glowing lamps, beacons, and hearth embers.' },
  signage: { id: 'signage', label: 'Clocks & Emblems', short: 'SIGN', color: '#be123c', tip: 'Verify clock hands, crest seals, menu icons, compass needles, and posters.' },
  reflection: { id: 'reflection', label: 'Pose & Mirror', short: 'MIRROR', color: '#7c3aed', tip: 'Compare creature poses, boat/vane bearings, water reflections, and moons.' },
});

export function getCategoryMeta(id) {
  return ANOMALY_CATEGORIES[id] ?? ANOMALY_CATEGORIES.architecture;
}
