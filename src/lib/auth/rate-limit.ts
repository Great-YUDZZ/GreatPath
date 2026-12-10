/**
 * Rate limiter in-memory sederhana (sliding window).
 *
 * Cocok untuk deployment satu instance. Kalau nanti di-scale ke banyak
 * instance, ganti dengan Redis atau tabel di database. Kuncinya biasanya
 * kombinasi IP + email supaya satu akun tidak bisa di-brute force dari
 * banyak koneksi sekaligus, dan satu IP tidak bisa menyerang banyak akun.
 */

interface Bucket {
  timestamps: number[];
}

const buckets = new Map<string, Bucket>();
const MAX_KEYS = 10_000;

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function rateLimit(
  key: string,
  { limit, windowSeconds }: { limit: number; windowSeconds: number },
): RateLimitResult {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  const bucket = buckets.get(key) ?? { timestamps: [] };

  bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);

  if (bucket.timestamps.length >= limit) {
    const oldest = bucket.timestamps[0];
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
    };
  }

  bucket.timestamps.push(now);

  // Batasi memori: buang bucket kosong/terlama bila map terlalu besar.
  if (!buckets.has(key) && buckets.size >= MAX_KEYS) {
    const firstKey = buckets.keys().next().value;
    if (firstKey !== undefined) buckets.delete(firstKey);
  }
  buckets.set(key, bucket);

  return {
    allowed: true,
    remaining: limit - bucket.timestamps.length,
    retryAfterSeconds: 0,
  };
}

/** Untuk test dan pembersihan berkala. */
export function resetRateLimits() {
  buckets.clear();
}
