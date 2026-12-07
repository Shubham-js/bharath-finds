const UNKNOWN_CLIENT = "unknown";

/**
 * Best-effort client IP for rate limiting. Trusts the first hop of x-forwarded-for, which
 * is what hosting platforms (Vercel, most load balancers) set. Never use it for auth.
 */
export function getClientIp(headers: Pick<Headers, "get">): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || UNKNOWN_CLIENT;
}
