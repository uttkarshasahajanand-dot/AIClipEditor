/**
 * A small in-memory limiter for login attempts. It resets when the server
 * restarts and is per server instance, so behind several instances use a
 * shared store (for example Redis) instead.
 */
const hits = new Map<string, { count: number; reset: number }>();
const WINDOW = 15 * 60 * 1000;
const MAX = 8;

export function checkLimit(key: string, now = Date.now()): { ok: true } | { ok: false; retryAfter: number } {
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
  const h = hits.get(key);
  if (!h || h.reset <= now) {
    hits.set(key, { count: 1, reset: now + WINDOW });
    return { ok: true };
  }
  h.count += 1;
  return h.count > MAX ? { ok: false, retryAfter: Math.ceil((h.reset - now) / 1000) } : { ok: true };
}

/** A successful login clears the counter for that key. */
export const clearLimit = (key: string) => void hits.delete(key);
