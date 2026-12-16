import prisma from "@/lib/prisma";

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const memoryBuckets = new Map<string, MemoryBucket>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfter: number;
}

export async function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 15 * 60 * 1000
): Promise<RateLimitResult> {
  const now = Date.now();
  const resetDate = new Date(now + windowMs);

  // Try Neon PostgreSQL persistent bucket first; gracefully fall back to in-memory
  try {
    const existing = await prisma.rateLimitBucket.findUnique({ where: { key } });
    if (!existing || existing.resetAt.getTime() <= now) {
      await prisma.rateLimitBucket.upsert({
        where: { key },
        create: { key, count: 1, resetAt: resetDate },
        update: { count: 1, resetAt: resetDate },
      });
      return { allowed: true, remaining: Math.max(0, limit - 1), retryAfter: 0 };
    }

    if (existing.count >= limit) {
      const retryAfter = Math.max(1, Math.ceil((existing.resetAt.getTime() - now) / 1000));
      return { allowed: false, remaining: 0, retryAfter };
    }

    const updated = await prisma.rateLimitBucket.update({
      where: { key },
      data: { count: { increment: 1 } },
    });
    return {
      allowed: true,
      remaining: Math.max(0, limit - updated.count),
      retryAfter: 0,
    };
  } catch {
    // Fallback to in-memory sliding bucket if DB table isn't pushed yet
    const bucket = memoryBuckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      memoryBuckets.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, remaining: Math.max(0, limit - 1), retryAfter: 0 };
    }
    if (bucket.count >= limit) {
      const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
      return { allowed: false, remaining: 0, retryAfter };
    }
    bucket.count += 1;
    return { allowed: true, remaining: Math.max(0, limit - bucket.count), retryAfter: 0 };
  }
}
