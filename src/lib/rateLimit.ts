type Result = { ok: boolean; retryAfter: number };

const MAX = Number(process.env.RATE_LIMIT_MAX) || 5;
const WINDOW = Number(process.env.RATE_LIMIT_WINDOW_SECONDS) || 600;

// --- In-memory sliding window (per server instance) ---
const hits = new Map<string, number[]>();

function memoryLimit(key: string): Result {
  const now = Date.now();
  const windowMs = WINDOW * 1000;
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= MAX) {
    hits.set(key, recent);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - recent[0])) / 1000) };
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return { ok: true, retryAfter: 0 };
}

// --- Upstash Redis (shared across serverless instances) ---
async function upstashLimit(key: string): Promise<Result | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const redisKey = `nanis-rasoi:inquiry:${key}`;
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCR", redisKey],
        ["EXPIRE", redisKey, WINDOW, "NX"],
        ["TTL", redisKey],
      ]),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result: number }[];
    const count = data[0]?.result ?? 0;
    const ttl = data[2]?.result ?? WINDOW;
    return count > MAX ? { ok: false, retryAfter: Math.max(ttl, 1) } : { ok: true, retryAfter: 0 };
  } catch {
    return null; // fall back to memory
  }
}

export async function rateLimit(key: string): Promise<Result> {
  return (await upstashLimit(key)) ?? memoryLimit(key);
}
