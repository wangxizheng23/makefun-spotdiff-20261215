/**
 * Deterministic Mulberry32 PRNG for decorative scene variation and shot stability.
 */
export function createRng(seed = 1) {
  let state = (Number(seed) >>> 0) || 1;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randRange(rng, min, max) {
  return min + rng() * (max - min);
}

export function randInt(rng, min, max) {
  return Math.floor(randRange(rng, min, max + 1));
}

export function parseUrlParams(search = '') {
  const params = new URLSearchParams(search);
  const rawSeed = params.get('seed');
  const parsedSeed = rawSeed !== null ? Number.parseInt(rawSeed, 10) : 1;
  const seed = Number.isFinite(parsedSeed) && parsedSeed > 0 ? parsedSeed : 1;
  const shot = params.get('shot');
  return { seed, shot };
}
