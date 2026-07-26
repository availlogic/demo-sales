export interface EventContext {
  request: Request;
  env: {
    RATE_LIMIT_KV?: {
      get(key: string): Promise<string | null>;
      put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
    };
    RATE_LIMIT_MAX?: string;
  };
  next(): Promise<Response>;
}

export async function onRequest(context: EventContext): Promise<Response> {
  const { request, env, next } = context;

  // Extract client IP using CF-Connecting-IP (do NOT use X-Forwarded-For)
  const clientIp = request.headers.get('CF-Connecting-IP') || '127.0.0.1';
  const kvKey = `rate:${clientIp}`;
  const now = Date.now();
  const WINDOW_MS = 60 * 60 * 1000; // 1 hour sliding window
  const limitMax = parseInt(env.RATE_LIMIT_MAX || '10', 10);

  let timestamps: number[] = [];
  if (env.RATE_LIMIT_KV) {
    try {
      const raw = await env.RATE_LIMIT_KV.get(kvKey);
      if (raw) {
        timestamps = JSON.parse(raw);
      }
    } catch {
      // Fail-open strategy: fallback to empty array if KV fails
    }
  }

  // Core cleanup logic: Filter out timestamps older than 1 hour (WINDOW_MS).
  // Executed on every request to purge stale entries from the sliding window log.
  // Note: expirationTtl (3600s) on KV put is a separate mechanism used solely
  // to physically delete inactive keys from KV storage to free memory.
  timestamps = timestamps.filter((ts: number) => now - ts < WINDOW_MS);

  // Tradeoff Notes:
  // 1. Eventual Consistency: KV writes propagate across Cloudflare edge locations asynchronously.
  // 2. Non-atomic concurrency: Parallel requests from the same IP at the same millisecond may read stale arrays.
  if (timestamps.length >= limitMax) {
    const oldestTs = timestamps[0];
    const retryAfter = Math.ceil((WINDOW_MS - (now - oldestTs)) / 1000);
    const resetAt = Math.floor((oldestTs + WINDOW_MS) / 1000);

    const errorBody = {
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: `You have reached the maximum allowed generations (${limitMax}/hour) for this demo session.`,
        resetAt,
      },
    };

    return new Response(JSON.stringify(errorBody), {
      status: 429,
      headers: {
        'Content-Type': 'application/json',
        'Retry-After': String(retryAfter),
        'X-RateLimit-Limit': String(limitMax),
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Reset': String(resetAt),
      },
    });
  }

  // Record current request timestamp
  timestamps.push(now);
  const remaining = Math.max(0, limitMax - timestamps.length);
  const oldestTs = timestamps[0];
  const resetAt = Math.floor((oldestTs + WINDOW_MS) / 1000);

  if (env.RATE_LIMIT_KV) {
    try {
      // expirationTtl: 3600 recycles inactive keys from KV storage when an IP stops making requests.
      await env.RATE_LIMIT_KV.put(kvKey, JSON.stringify(timestamps), { expirationTtl: 3600 });
    } catch {
      // Fail-open: ignore KV put error
    }
  }

  const response = await next();

  // Add rate limit headers to response
  const newHeaders = new Headers(response.headers);
  newHeaders.set('X-RateLimit-Limit', String(limitMax));
  newHeaders.set('X-RateLimit-Remaining', String(remaining));
  newHeaders.set('X-RateLimit-Reset', String(resetAt));

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
}

