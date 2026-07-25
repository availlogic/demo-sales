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

  // Extract client IP
  const clientIp = request.headers.get('CF-Connecting-IP') || request.headers.get('x-forwarded-for') || '127.0.0.1';
  const limitMax = parseInt(env.RATE_LIMIT_MAX || '15', 10);

  // Current UTC hour key: YYYY-MM-DD-HH
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = String(now.getUTCDate()).padStart(2, '0');
  const hour = String(now.getUTCHours()).padStart(2, '0');
  const hourKey = `${year}-${month}-${day}-${hour}`;
  const kvKey = `ratelimit:${clientIp}:${hourKey}`;

  // Next hour reset timestamp (Unix epoch in seconds)
  const nextHour = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), now.getUTCHours() + 1, 0, 0));
  const resetAt = Math.floor(nextHour.getTime() / 1000);

  let count = 0;
  if (env.RATE_LIMIT_KV) {
    try {
      const val = await env.RATE_LIMIT_KV.get(kvKey);
      if (val) {
        count = parseInt(val, 10);
      }
    } catch {
      // fallback if KV fails
    }
  }

  if (count >= limitMax) {
    const errorBody = {
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'You have reached the maximum allowed email generations (15/hour) for this demo session.',
        resetAt,
      },
    };

    return new Response(JSON.stringify(errorBody), {
      status: 429,
      headers: {
        'Content-Type': 'application/json',
        'X-RateLimit-Limit': String(limitMax),
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Reset': String(resetAt),
      },
    });
  }

  // Increment count
  const newCount = count + 1;
  const remaining = Math.max(0, limitMax - newCount);

  if (env.RATE_LIMIT_KV) {
    try {
      await env.RATE_LIMIT_KV.put(kvKey, String(newCount), { expirationTtl: 3600 });
    } catch {
      // ignore KV put error
    }
  }

  const response = await next();

  // Clone response to add headers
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
