/**
 * Simple TTL in-memory cache to avoid re-scanning the filesystem on every request.
 * A 30-second TTL is a good balance between freshness and performance for a local dashboard.
 */

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const store = new Map<string, CacheEntry<unknown>>();

export async function withCache<T>(key: string, ttlMs: number, fn: () => Promise<T>): Promise<T> {
  const now = Date.now();
  const entry = store.get(key) as CacheEntry<T> | undefined;
  if (entry && entry.expiresAt > now) {
    return entry.data;
  }
  const data = await fn();
  store.set(key, { data, expiresAt: now + ttlMs });
  return data;
}

/** Invalidate a specific cache key — call after writing new session/finding data. */
export function invalidate(key: string) {
  store.delete(key);
}

/** Invalidate all keys matching a prefix. */
export function invalidatePrefix(prefix: string) {
  for (const key of store.keys()) {
    if (key.startsWith(prefix)) store.delete(key);
  }
}
