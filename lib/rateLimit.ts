import { env } from '@/lib/env';

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RateLimitStore {
  check(key: string, limit: number, windowSeconds: number): Promise<RateLimitResult>;
}

class RedisRateLimitStore implements RateLimitStore {
  private static client: import('ioredis').Redis | null = null;

  private async getClient(): Promise<import('ioredis').Redis | null> {
    if (RedisRateLimitStore.client) return RedisRateLimitStore.client;
    if (!env.REDIS_URL) return null;
    try {
      const { default: Redis } = await import('ioredis');
      const client = new Redis(env.REDIS_URL, {
        maxRetriesPerRequest: 1,
        connectTimeout: 2000,
        lazyConnect: true,
        enableOfflineQueue: false,
      });
      await client.connect();
      client.on('error', () => { RedisRateLimitStore.client = null; });
      RedisRateLimitStore.client = client;
      return client;
    } catch { return null; }
  }

  async check(key: string, limit: number, windowSeconds: number): Promise<RateLimitResult> {
    const client = await this.getClient();
    if (!client) return memoryStore.check(key, limit, windowSeconds);
    try {
      const result = (await client.eval(
        `local count = redis.call('INCR', KEYS[1])
         if count == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]) end
         return {count, redis.call('PTTL', KEYS[1])}`,
        1, `rl:${key}`, String(windowSeconds * 1000),
      )) as [number, number];
      if (result[0] > limit) return { allowed: false, remaining: 0, retryAfterSeconds: Math.ceil(result[1] / 1000) };
      return { allowed: true, remaining: Math.max(0, limit - result[0]), retryAfterSeconds: 0 };
    } catch {
      RedisRateLimitStore.client = null;
      return memoryStore.check(key, limit, windowSeconds);
    }
  }
}

interface MemoryEntry { count: number; windowStart: number; }

class MemoryRateLimitStore implements RateLimitStore {
  private readonly map = new Map<string, MemoryEntry>();

  async check(key: string, limit: number, windowSeconds: number): Promise<RateLimitResult> {
    const now = Date.now();
    const windowMs = windowSeconds * 1000;
    const entry = this.map.get(key);
    if (!entry || now - entry.windowStart > windowMs) {
      this.map.set(key, { count: 1, windowStart: now });
      return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
    }
    if (entry.count >= limit) {
      return { allowed: false, remaining: 0, retryAfterSeconds: Math.ceil((entry.windowStart + windowMs - now) / 1000) };
    }
    entry.count += 1;
    return { allowed: true, remaining: limit - entry.count, retryAfterSeconds: 0 };
  }
}

const memoryStore = new MemoryRateLimitStore();
const redisStore  = new RedisRateLimitStore();

export interface RateLimitOptions { limit: number; windowSeconds: number; store?: RateLimitStore; }

export async function checkRateLimit(key: string, opts: RateLimitOptions): Promise<RateLimitResult> {
  const store = opts.store ?? (env.REDIS_URL ? redisStore : memoryStore);
  return store.check(key, opts.limit, opts.windowSeconds);
}

export function getClientIp(req: Request): string {
  const h = req.headers;
  const cf   = h.get('cf-connecting-ip');  if (cf?.trim()) return cf.trim();
  const real = h.get('x-real-ip');          if (real?.trim()) return real.trim();
  const fwd  = h.get('x-forwarded-for');
  if (fwd) { const first = fwd.split(',')[0]?.trim(); if (first) return first; }
  return 'unknown';
}
