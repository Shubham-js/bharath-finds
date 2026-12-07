import "server-only";

import { createHash } from "node:crypto";

import { logger } from "@/lib/logger";

type Env = Readonly<Record<string, string | undefined>>;

type RateLimitOptions = {
  limit: number;
  windowMs: number;
  now?: () => number;
};

type MemoryRateLimitOptions = RateLimitOptions & {
  /** Upper bound on tracked keys so memory cannot grow without limit. */
  maxKeys?: number;
};

type UpstashRateLimitOptions = RateLimitOptions & {
  /** The database's REST endpoint and token (Upstash console → REST API). */
  url: string;
  token: string;
  /** Namespaces the counters in a shared database. */
  prefix?: string;
  fetch?: typeof fetch;
  /** How long to wait for the store before letting the request through. */
  timeoutMs?: number;
};

export type RateLimitResult = {
  allowed: boolean;
  retryAfterMs: number;
};

export type RateLimiter = {
  check: (key: string) => Promise<RateLimitResult>;
};

const DEFAULT_MAX_KEYS = 5000;
const DEFAULT_PREFIX = "bharath-finds:enquiry";
const DEFAULT_TIMEOUT_MS = 2000;

const ALLOWED: RateLimitResult = { allowed: true, retryAfterMs: 0 };

/**
 * Sliding-window limiter held in memory. It protects a single server instance; behind
 * several instances or serverless functions, use the shared Upstash limiter instead (see resolveRateLimiter).
 */
export function createRateLimiter({
  limit,
  windowMs,
  now = Date.now,
  maxKeys = DEFAULT_MAX_KEYS,
}: MemoryRateLimitOptions): RateLimiter {
  const hits = new Map<string, number[]>();

  const prune = (time: number) => {
    for (const [key, stamps] of hits) {
      if (stamps.every((stamp) => time - stamp >= windowMs)) hits.delete(key);
    }
  };

  return {
    async check(key) {
      const time = now();
      const recent = (hits.get(key) ?? []).filter((stamp) => time - stamp < windowMs);

      if (recent.length >= limit) {
        hits.set(key, recent);
        return { allowed: false, retryAfterMs: windowMs - (time - recent[0]) };
      }

      recent.push(time);
      hits.set(key, recent);
      if (hits.size > maxKeys) prune(time);
      return ALLOWED;
    },
  };
}

/** Client addresses never leave the server as they are: the store only sees a one-way hash. */
const hashKey = (key: string) => createHash("sha256").update(key).digest("hex").slice(0, 32);

type PipelineReply = Array<{ result?: unknown; error?: string }>;

/**
 * Limiter shared by every server instance, kept in Upstash Redis over its REST API. It approximates a sliding
 * window from two fixed ones: the previous window's count, weighted by how much of it still overlaps, plus the
 * current one's. If the store can't be reached it lets the request through (and logs it): a lost enquiry costs
 * more than a missed limit.
 */
export function createUpstashRateLimiter({
  url,
  token,
  limit,
  windowMs,
  now = Date.now,
  prefix = DEFAULT_PREFIX,
  fetch: fetchImpl = fetch,
  timeoutMs = DEFAULT_TIMEOUT_MS,
}: UpstashRateLimitOptions): RateLimiter {
  const endpoint = `${url.replace(/\/+$/, "")}/pipeline`;

  return {
    async check(key) {
      const time = now();
      const window = Math.floor(time / windowMs);
      const elapsed = time - window * windowMs;
      const base = `${prefix}:${hashKey(key)}`;
      const current = `${base}:${window}`;

      try {
        const response = await fetchImpl(endpoint, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          // Count this request, keep the counter for two windows (it is the "previous" one next time), read the last window's.
          body: JSON.stringify([
            ["INCR", current],
            ["PEXPIRE", current, String(windowMs * 2)],
            ["GET", `${base}:${window - 1}`],
          ]),
          signal: AbortSignal.timeout(timeoutMs),
          cache: "no-store",
        });
        if (!response.ok) throw new Error(`Upstash responded ${response.status}`);

        const [incremented, , last] = (await response.json()) as PipelineReply;
        const error = incremented?.error ?? last?.error;
        if (error) throw new Error(error);
        const count = Number(incremented?.result);
        if (!Number.isFinite(count)) throw new Error("Unexpected reply from Upstash");

        // GET answers with the count as a string, or null when the last window saw no requests.
        const weighted = Number(last?.result ?? 0) * ((windowMs - elapsed) / windowMs) + count;
        return weighted > limit ? { allowed: false, retryAfterMs: windowMs - elapsed } : ALLOWED;
      } catch (error) {
        logger.warn("enquiry.rate_limit_unavailable", { reason: error instanceof Error ? error.message : String(error) });
        return ALLOWED;
      }
    },
  };
}

/**
 * Picks the limiter from the environment: Upstash Redis when its REST credentials are set
 * (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN, or the KV_REST_API_URL + KV_REST_API_TOKEN pair that
 * Vercel's Upstash integration sets), so every instance shares one count; otherwise one held in this process's memory.
 */
export function resolveRateLimiter(env: Env, options: RateLimitOptions): RateLimiter {
  const url = env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN;
  return url && token ? createUpstashRateLimiter({ ...options, url, token }) : createRateLimiter(options);
}
