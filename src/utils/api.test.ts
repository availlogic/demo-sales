import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateEmails } from './api';
import { GenerateRequest } from '../types';

describe('client API utilities', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('generateEmails fetches /api/generate and returns parsed response', async () => {
    const mockVersions = [
      { style: 'professional', subject: 'Subject Pro', body: 'Body Pro', wordCount: 10, readTimeSeconds: 2 },
      { style: 'conversational', subject: 'Subject Conv', body: 'Body Conv', wordCount: 10, readTimeSeconds: 2 },
      { style: 'direct', subject: 'Subject Dir', body: 'Body Dir', wordCount: 10, readTimeSeconds: 2 },
    ];

    const mockResponse = {
      ok: true,
      headers: new Headers({
        'X-RateLimit-Limit': '15',
        'X-RateLimit-Remaining': '14',
        'X-RateLimit-Reset': '1784980800',
      }),
      json: async () => ({ versions: mockVersions }),
    };

    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const payload: GenerateRequest = {
      scenario: 'cold-outreach',
      dialect: 'en-GB',
      context: {
        prospectName: 'Sarah',
        companyName: 'Meridian',
        industry: 'Manufacturing',
        productService: 'Automation',
        desiredAction: 'Book a meeting',
        senderName: 'Alex',
      },
    };

    const result = await generateEmails(payload);
    expect(result.data.versions).toHaveLength(3);
    expect(result.rateLimit.remaining).toBe(14);
  });

  it('handles HTTP 429 rate limit error', async () => {
    const mockResponse = {
      ok: false,
      status: 429,
      headers: new Headers({
        'X-RateLimit-Limit': '15',
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Reset': '1784980800',
      }),
      json: async () => ({
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message: 'Rate limit exceeded',
          resetAt: 1784980800,
        },
      }),
    };

    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const payload: GenerateRequest = {
      scenario: 'cold-outreach',
      dialect: 'en-GB',
      context: {
        prospectName: 'Sarah',
        companyName: 'Meridian',
        industry: 'Manufacturing',
        productService: 'Automation',
        desiredAction: 'Book a meeting',
        senderName: 'Alex',
      },
    };

    await expect(generateEmails(payload)).rejects.toMatchObject({
      status: 429,
      code: 'RATE_LIMIT_EXCEEDED',
    });
  });
});
