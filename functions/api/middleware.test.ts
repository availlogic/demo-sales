import { describe, it, expect, vi } from 'vitest';
import { onRequest } from './_middleware';

describe('_middleware rate limiting', () => {
  it('allows request when under rate limit and increments counter', async () => {
    const mockKvGet = vi.fn().mockResolvedValue('5');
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
    expect(res.headers.get('X-RateLimit-Limit')).toBe('15');
    expect(res.headers.get('X-RateLimit-Remaining')).toBe('9');
    expect(mockKvPut).toHaveBeenCalled();
  });

  it('returns HTTP 429 when rate limit is reached', async () => {
    const mockKvGet = vi.fn().mockResolvedValue('15');
    const mockNext = vi.fn();

    const context: any = {
      request: new Request('http://localhost/api/generate', {
        headers: { 'CF-Connecting-IP': '1.2.3.4' },
      }),
      env: {
        RATE_LIMIT_KV: {
          get: mockKvGet,
        },
        RATE_LIMIT_MAX: '15',
      },
      next: mockNext,
    };

    const res = await onRequest(context);
    expect(res.status).toBe(429);
    expect(res.headers.get('X-RateLimit-Remaining')).toBe('0');
    const body = await res.json();
    expect(body.error.code).toBe('RATE_LIMIT_EXCEEDED');
    expect(mockNext).not.toHaveBeenCalled();
  });
});
