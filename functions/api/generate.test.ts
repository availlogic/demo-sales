import { describe, it, expect } from 'vitest';
import { onRequestPost } from './generate';

describe('POST /api/generate edge function', () => {
  it('returns 400 INVALID_PAYLOAD if request body is invalid', async () => {
    const request = new Request('http://localhost/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ invalid: true }),
    });

    const res = await onRequestPost({ request, env: {} } as any);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error.code).toBe('INVALID_PAYLOAD');
  });

  it('generates 3 email versions for valid cold-outreach payload', async () => {
    const request = new Request('http://localhost/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scenario: 'cold-outreach',
        dialect: 'en-GB',
        context: {
          prospectName: 'Sarah Chen',
          companyName: 'Meridian Logistics',
          industry: 'Manufacturing',
          productService: 'Workflow automation',
          desiredAction: 'Book a meeting',
          senderName: 'Alex Johnson',
        },
      }),
    });

    const res = await onRequestPost({ request, env: {} } as any);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.versions).toHaveLength(3);
    expect(data.versions.map((v: any) => v.style)).toEqual(['professional', 'conversational', 'direct']);
  });

  it('handles full-sentence product descriptions without grammar errors like "Our The" or ". helps"', async () => {
    const request = new Request('http://localhost/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scenario: 'cold-outreach',
        dialect: 'en-GB',
        context: {
          prospectName: 'Ellen Mao',
          companyName: 'Maxithome Ltd',
          productService: 'The MindFlex is a platform where users can increase their mind strength by a curated list of playing games.',
          valueProposition: 'improve efficiency across your operations',
          desiredAction: 'Start a free trial',
          senderName: 'Victor Xu',
        },
      }),
    });

    const res = await onRequestPost({ request, env: {} } as any);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.versions).toHaveLength(3);

    for (const version of data.versions) {
      expect(version.body).not.toMatch(/Our\s+The/i);
      expect(version.body).not.toMatch(/\.\s+helps/i);
    }
  });
});

