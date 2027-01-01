/**
 * Bounded in-memory LRU cache keyed by normalized query string.
 * Prevents repeated Gemini API calls for identical archive queries.
 */
export class LruCache<T> {
  private readonly maxEntries: number;
  private readonly map = new Map<string, T>();

  constructor(maxEntries = 100) {
    this.maxEntries = maxEntries;
  }

  get(key: string): T | undefined {
    const value = this.map.get(key);
    if (value === undefined) {
      return undefined;
    }
    // Refresh recency
    this.map.delete(key);
    this.map.set(key, value);
    return value;
  }

  set(key: string, value: T): void {
    if (this.map.has(key)) {
      this.map.delete(key);
    } else if (this.map.size >= this.maxEntries) {
      const oldestKey = this.map.keys().next().value;
      if (oldestKey !== undefined) {
        this.map.delete(oldestKey);
      }
    }
    this.map.set(key, value);
  }

  get size(): number {
    return this.map.size;
  }

  clear(): void {
    this.map.clear();
  }
}

export function normalizeQueryKey(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, ' ');
}
