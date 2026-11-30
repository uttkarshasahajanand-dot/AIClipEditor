/**
 * Deterministic pseudo-random integers in [min, max]. Rounded to whole numbers
 * so server and client render identical markup (no hydration mismatches).
 */
export function noise(count: number, seed: number, min: number, max: number): number[] {
  return Array.from({ length: count }, (_, i) => {
    const n = Math.abs(Math.sin((i + 1) * 12.9898 * seed) * 43758.5453) % 1;
    return Math.round(min + n * (max - min));
  });
}
