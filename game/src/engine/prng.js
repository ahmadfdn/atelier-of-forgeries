// Deterministic per-prop seeded PRNG so Variant A and Variant B never drift.

export function hashSeed(baseSeed, propKey) {
  let h = (baseSeed ^ 0x811c9dc5) >>> 0;
  const text = String(propKey);
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export function createRng(seed) {
  let state = (seed >>> 0) || 0x9e3779b9;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rangeRng(rng, min, max) {
  return min + (max - min) * rng();
}
