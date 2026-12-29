// Ye file server memory me email aur IP ke token bucket ko sambhalti hai.
type Bucket = {
  tokens: number;
  lastRefillAt: number;
  lastSeenAt: number;
};

type Reservation = {
  allowed: boolean;
  key: string;
  tokensRemaining: number;
  retryAfterSeconds: number;
};

const CAPACITY = 3;
const REFILL_INTERVAL_MS = 20 * 60 * 1000;
const MAX_IDLE_MS = 24 * 60 * 60 * 1000;
const globalRateLimit = globalThis as typeof globalThis & {
  __portfolioContactBuckets?: Map<string, Bucket>;
};
const buckets = globalRateLimit.__portfolioContactBuckets ?? new Map<string, Bucket>();
globalRateLimit.__portfolioContactBuckets = buckets;

function refill(bucket: Bucket, now: number) {
  const elapsed = Math.max(0, now - bucket.lastRefillAt);
  bucket.tokens = Math.min(CAPACITY, bucket.tokens + elapsed / REFILL_INTERVAL_MS);
  bucket.lastRefillAt = now;
  bucket.lastSeenAt = now;
}

function retrySeconds(bucket: Bucket) {
  if (bucket.tokens >= 1) return 0;
  return Math.max(1, Math.ceil((1 - bucket.tokens) * REFILL_INTERVAL_MS / 1000));
}

export function reserveContactToken(key: string, now = Date.now()): Reservation {
  for (const [bucketKey, bucket] of buckets) {
    if (now - bucket.lastSeenAt > MAX_IDLE_MS) buckets.delete(bucketKey);
  }

  const bucket = buckets.get(key) ?? { tokens: CAPACITY, lastRefillAt: now, lastSeenAt: now };
  refill(bucket, now);
  if (bucket.tokens < 1) {
    buckets.set(key, bucket);
    return { allowed: false, key, tokensRemaining: 0, retryAfterSeconds: retrySeconds(bucket) };
  }

  bucket.tokens -= 1;
  buckets.set(key, bucket);
  return {
    allowed: true,
    key,
    tokensRemaining: Math.floor(bucket.tokens + 1e-9),
    retryAfterSeconds: retrySeconds(bucket),
  };
}

export function refundContactToken(key: string, now = Date.now()) {
  const bucket = buckets.get(key);
  if (!bucket) return;
  refill(bucket, now);
  bucket.tokens = Math.min(CAPACITY, bucket.tokens + 1);
  bucket.lastSeenAt = now;
}
