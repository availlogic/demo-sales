import { describe, it, expect } from 'vitest';
import { onRequestPost } from './refine';

describe('POST /api/refine edge function', () => {
  it('returns 400 INVALID_PAYLOAD if payload is missing mandatory fields', async () => {
    const request = new Request('http://localhost/api/refine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ invalid: true }),
    });

    const res = await onRequestPost({ request, env: {} } as any);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error.code).toBe('INVALID_PAYLOAD');
  });

  it('refines active email copy according to instruction and returns updated version', async () => {
    const request = new Request('http://localhost/api/refine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        currentEmail: {
          subject: 'Streamlining Operations',
          body: 'Dear Ms. Chen,\n\nOriginal body text here.',
        },
        refinementInstruction: 'Make it shorter and add a P.S. about webinar',
        style: 'professional',
        dialect: 'en-GB',
        originalContext: {
          prospectName: 'Sarah Chen',
          companyName: 'Meridian Logistics',
          senderName: 'Alex Johnson',
        },
      }),
    });

    const res = await onRequestPost({ request, env: {} } as any);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.style).toBe('professional');
    expect(data.subject).toBe('Streamlining Operations');
    expect(data.body).toContain('P.S.');
    expect(data.wordCount).toBeGreaterThan(0);
  });

  it('cleans pre-existing grammar glitches like "Our The" or ". helps" during refinement', async () => {
    const request = new Request('http://localhost/api/refine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        currentEmail: {
          subject: 'Streamlining Operations at Maxithome Ltd',
          body: 'Dear Ellen Mao,\n\nOur The MindFlex is a platform. helps teams optimise workflow performance.\n\nBest,\nVictor Xu',
        },
        refinementInstruction: 'Make it shorter',
        style: 'professional',
        dialect: 'en-GB',
      }),
    });

    const res = await onRequestPost({ request, env: {} } as any);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.body).not.toMatch(/Our\s+The/i);
    expect(data.body).not.toMatch(/\.\s+helps/i);
  });
});

