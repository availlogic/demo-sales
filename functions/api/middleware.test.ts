import { describe, it, expect, vi } from 'vitest';
import { onRequest } from './_middleware';

describe('_middleware sliding window rate limiting', () => {
  it('allows request when under rate limit, filters expired timestamps, and updates KV with key rate:IP', async () => {
    const now = Date.now();
    // 1 expired timestamp (> 1 hour ago) and 4 valid timestamps
    const oldTimestamps = [
      now - (60 * 60 * 1000 + 10000), // 1 hour 10 sec ago (expired)
      now - 500000,
      now - 400000,
      now - 300000,
      now - 100000,
    ];

    const mockKvGet = vi.fn().mockResolvedValue(JSON.stringify(oldTimestamps));
    const mockKvPut = vi.fn().mockResolvedValue(undefined);
    const mockNext = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    const context: any = {
      request: new Request('http://localhost/api/generate', {
        headers: { 'CF-Connecting-IP': '1.2.3.4' },
      }),
      env: {
        RATE_LIMIT_KV: {
          get: mockKvGet,
          put: mockKvPut,
        },
        RATE_LIMIT_MAX: '15',
      },
      next: mockNext,
    };

    const res = await onRequest(context);
    expect(res.status).toBe(200);
    expect(mockKvGet).toHaveBeenCalledWith('rate:1.2.3.4');
    expect(res.headers.get('X-RateLimit-Limit')).toBe('15');
    // 4 valid existing + 1 new = 5 total consumed, remaining = 10
    expect(res.headers.get('X-RateLimit-Remaining')).toBe('10');

    expect(mockKvPut).toHaveBeenCalledTimes(1);
    const [putKey, putVal, options] = mockKvPut.mock.calls[0];
    expect(putKey).toBe('rate:1.2.3.4');
    expect(options).toEqual({ expirationTtl: 3600 });

    const savedArray = JSON.parse(putVal);
    // Old expired timestamp should be filtered out, leaving 4 old + 1 new = 5 timestamps
    expect(savedArray.length).toBe(5);
    expect(savedArray[0]).toBe(now - 500000);
  });

  it('returns HTTP 429 and Retry-After header when sliding window rate limit is reached without updating KV', async () => {
    const now = Date.now();
    const oldestTimestamp = now - 500000; // ~500 sec ago
    // Create 15 active timestamps within the last hour
    const activeTimestamps = Array.from({ length: 15 }, (_, i) => oldestTimestamp + i * 1000);

    const mockKvGet = vi.fn().mockResolvedValue(JSON.stringify(activeTimestamps));
    const mockKvPut = vi.fn();
    const mockNext = vi.fn();

    const context: any = {
      request: new Request('http://localhost/api/generate', {
        headers: { 'CF-Connecting-IP': '1.2.3.4' },
      }),
      env: {
        RATE_LIMIT_KV: {
          get: mockKvGet,
          put: mockKvPut,
        },
        RATE_LIMIT_MAX: '15',
      },
      next: mockNext,
    };

    const res = await onRequest(context);
    expect(res.status).toBe(429);
    expect(res.headers.get('X-RateLimit-Remaining')).toBe('0');

    // Expected Retry-After = ceil((3600000 - (now - oldestTimestamp)) / 1000) = ~3100s
    const retryAfter = res.headers.get('Retry-After');
    expect(retryAfter).toBeTruthy();
    expect(parseInt(retryAfter!, 10)).toBeGreaterThan(0);

    const body = await res.json();
    expect(body.error.code).toBe('RATE_LIMIT_EXCEEDED');
    expect(mockNext).not.toHaveBeenCalled();
    expect(mockKvPut).not.toHaveBeenCalled();
  });

  it('fails open when KV read throws an error', async () => {
    const mockKvGet = vi.fn().mockRejectedValue(new Error('KV read failed'));
    const mockNext = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    const context: any = {
      request: new Request('http://localhost/api/generate', {
        headers: { 'CF-Connecting-IP': '5.6.7.8' },
      }),
      env: {
        RATE_LIMIT_KV: {
          get: mockKvGet,
        },
        RATE_LIMIT_MAX: '10',
      },
      next: mockNext,
    };

    const res = await onRequest(context);
    expect(res.status).toBe(200);
    expect(mockNext).toHaveBeenCalled();
  });
});

