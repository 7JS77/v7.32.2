/**
 * lib/cache.ts — v7.32.1
 * FIX: Removed @typescript-eslint/no-explicit-any eslint-disable comments.
 * Those comments require @typescript-eslint/eslint-plugin to be explicitly
 * configured — without it ESLint errors with "Definition for rule not found".
 */

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

export class TTLCache<T> {
  private store = new Map<string, CacheEntry<T>>();
  private readonly maxSize: number;

  constructor(maxSize = 100) {
    this.maxSize = maxSize;
  }

  get(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }
    return entry.data;
  }

  set(key: string, data: T, ttlSeconds: number): void {
    if (this.store.size >= this.maxSize) {
      const firstKey = this.store.keys().next().value;
      if (firstKey) this.store.delete(firstKey);
    }
    this.store.set(key, {
      data,
      expiresAt: Date.now() + ttlSeconds * 1000,
    });
  }

  has(key: string): boolean  { return this.get(key) !== null; }
  delete(key: string): void  { this.store.delete(key); }
  clear(): void              { this.store.clear(); }
  size(): number             { return this.store.size; }
}

// Typed as unknown and cast at call sites to avoid the eslint-plugin dependency.
export const marketCache = new TTLCache<unknown>(50);
export const newsCache   = new TTLCache<unknown>(20);
