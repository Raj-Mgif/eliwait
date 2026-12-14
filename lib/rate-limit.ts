// shortcut: counts live in one server's memory, so on Vercel each instance keeps its own count and a
// cold start resets it. Fine for a small site with a honeypot; if spam gets through, add a Vercel
// Firewall rate-limit rule on /api/contact (no code) or move the count into Supabase.
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(ip: string, now = Date.now()) {
  if (hits.size > 10_000) for (const [key, hit] of hits) if (hit.resetAt <= now) hits.delete(key);
  const hit = hits.get(ip);
  if (!hit || hit.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  return ++hit.count > LIMIT;
}
