import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createRateLimiter, createUpstashRateLimiter, resolveRateLimiter } from "./rateLimit";

function clock(start = 0) {
  let time = start;
  return {
    now: () => time,
    advance: (ms: number) => {
      time += ms;
    },
  };
}

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("createRateLimiter", () => {
  it("allows requests up to the limit, then blocks with a retry hint", async () => {
    const time = clock();
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000, now: time.now });

    await expect(limiter.check("ip")).resolves.toEqual({ allowed: true, retryAfterMs: 0 });
    time.advance(200);
    await expect(limiter.check("ip")).resolves.toEqual({ allowed: true, retryAfterMs: 0 });
    time.advance(100);
    await expect(limiter.check("ip")).resolves.toEqual({ allowed: false, retryAfterMs: 700 });
  });

  it("lets requests through again once the window has passed", async () => {
    const time = clock();
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000, now: time.now });

    await limiter.check("ip");
    time.advance(1000);
    expect((await limiter.check("ip")).allowed).toBe(true);
  });

  it("tracks each key separately", async () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000, now: () => 0 });

    expect((await limiter.check("a")).allowed).toBe(true);
    expect((await limiter.check("b")).allowed).toBe(true);
    expect((await limiter.check("a")).allowed).toBe(false);
  });

  it("prunes expired keys once the key cap is exceeded", async () => {
    const time = clock();
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000, now: time.now, maxKeys: 1 });

    await limiter.check("old");
    time.advance(1500);
    await limiter.check("new");
    // "old" expired and was pruned, so it starts afresh rather than being blocked.
    expect((await limiter.check("old")).allowed).toBe(true);
  });

  it("uses the real clock by default", async () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 60_000 });
    expect((await limiter.check("ip")).allowed).toBe(true);
    expect((await limiter.check("ip")).allowed).toBe(false);
  });
});

const UPSTASH = { url: "https://eu1-example.upstash.io/", token: "secret-token" };

/** A stand-in for Upstash's REST API: answers each pipeline with the given replies, and records what it was sent. */
function upstash(...replies: Array<Response | Error>) {
  const fetch = vi.fn<typeof globalThis.fetch>();
  replies.forEach((reply) =>
    reply instanceof Error ? fetch.mockRejectedValueOnce(reply) : fetch.mockResolvedValueOnce(reply),
  );
  const sent = () =>
    fetch.mock.calls.map(([url, init]) => ({
      url,
      headers: init?.headers,
      commands: JSON.parse(String(init?.body)) as string[][],
    }));
  return { fetch, sent };
}

/** Upstash's pipeline answer: INCR's new count, PEXPIRE's flag, GET's last-window count (a string, or null). */
const pipelineReply = (count: number, last: string | null) =>
  Response.json([{ result: count }, { result: 1 }, { result: last }]);

describe("createUpstashRateLimiter", () => {
  it("counts each request in a shared store, keyed by a hash of the client, never the address itself", async () => {
    const store = upstash(pipelineReply(1, null));
    const limiter = createUpstashRateLimiter({ ...UPSTASH, limit: 5, windowMs: 1000, now: () => 12_250, fetch: store.fetch });

    await expect(limiter.check("203.0.113.7")).resolves.toEqual({ allowed: true, retryAfterMs: 0 });

    const [request] = store.sent();
    expect(request.url).toBe("https://eu1-example.upstash.io/pipeline");
    expect(request.headers).toMatchObject({ Authorization: "Bearer secret-token" });
    const [[incr, current], [expire, expiring, ttl], [get, previous]] = request.commands;
    expect([incr, expire, get]).toEqual(["INCR", "PEXPIRE", "GET"]);
    expect(current).toMatch(/^bharath-finds:enquiry:[0-9a-f]{32}:12$/);
    expect(expiring).toBe(current);
    expect(ttl).toBe("2000");
    expect(previous).toBe(current.replace(/:12$/, ":11"));
    expect(JSON.stringify(request.commands)).not.toContain("203.0.113.7");
  });

  it("blocks once this window's count, plus what overlaps of the last one, passes the limit", async () => {
    // A quarter into the window: three quarters of the last window's 4 requests still count.
    const store = upstash(pipelineReply(2, "4"), pipelineReply(3, "4"));
    const limiter = createUpstashRateLimiter({ ...UPSTASH, limit: 5, windowMs: 1000, now: () => 7_250, fetch: store.fetch });

    await expect(limiter.check("ip")).resolves.toEqual({ allowed: true, retryAfterMs: 0 });
    await expect(limiter.check("ip")).resolves.toEqual({ allowed: false, retryAfterMs: 750 });
  });

  it("lets the request through, and logs it, when the store can't be reached or answers in error", async () => {
    const store = upstash(
      new Error("network down"),
      new Response("nope", { status: 500 }),
      Response.json([{ error: "WRONGPASS" }, { result: 1 }, { result: null }]),
      Response.json([{}, {}, {}]),
    );
    const limiter = createUpstashRateLimiter({ ...UPSTASH, limit: 1, windowMs: 1000, fetch: store.fetch });

    for (let attempt = 0; attempt < 4; attempt++) {
      await expect(limiter.check("ip")).resolves.toEqual({ allowed: true, retryAfterMs: 0 });
    }
    const reasons = vi.mocked(console.warn).mock.calls.map(([line]) => JSON.parse(String(line)).reason);
    expect(reasons).toEqual(["network down", "Upstash responded 500", "WRONGPASS", "Unexpected reply from Upstash"]);
  });
});

describe("resolveRateLimiter", () => {
  const OPTIONS = { limit: 1, windowMs: 1000, now: () => 0 };

  it("keeps the count in memory when no shared store is configured", async () => {
    const fetch = vi.spyOn(globalThis, "fetch");
    const limiter = resolveRateLimiter({}, OPTIONS);

    expect((await limiter.check("ip")).allowed).toBe(true);
    expect((await limiter.check("ip")).allowed).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each([
    ["Upstash's own variables", { UPSTASH_REDIS_REST_URL: UPSTASH.url, UPSTASH_REDIS_REST_TOKEN: UPSTASH.token }],
    ["Vercel's KV variables", { KV_REST_API_URL: UPSTASH.url, KV_REST_API_TOKEN: UPSTASH.token }],
  ])("shares the count through Upstash when %s are set", async (_, env) => {
    const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(pipelineReply(1, null));
    const limiter = resolveRateLimiter(env, OPTIONS);

    expect((await limiter.check("ip")).allowed).toBe(true);
    expect(fetch).toHaveBeenCalledWith("https://eu1-example.upstash.io/pipeline", expect.anything());
  });
});
