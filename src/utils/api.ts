import { GenerateRequest, GenerateResponse, RefineRequest, RefineResponse, RateLimitInfo } from '../types';

export class ApiCustomError extends Error {
  status: number;
  code: string;
  resetAt?: number;

  constructor(message: string, status: number, code: string, resetAt?: number) {
    super(message);
    this.name = 'ApiCustomError';
    this.status = status;
    this.code = code;
    this.resetAt = resetAt;
  }
}

function parseRateLimitHeaders(headers: Headers): RateLimitInfo {
  return {
    limit: parseInt(headers.get('X-RateLimit-Limit') || '15', 10),
    remaining: parseInt(headers.get('X-RateLimit-Remaining') || '15', 10),
    resetAt: parseInt(headers.get('X-RateLimit-Reset') || '0', 10),
  };
}

export async function generateEmails(payload: GenerateRequest): Promise<{ data: GenerateResponse; rateLimit: RateLimitInfo }> {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const rateLimit = parseRateLimitHeaders(response.headers);

  if (!response.ok) {
    let errorData: any = {};
    try {
      errorData = await response.json();
    } catch {
      // ignore json parse error
    }
    const message = errorData.error?.message || 'Failed to generate emails. Please try again.';
    const code = errorData.error?.code || (response.status === 429 ? 'RATE_LIMIT_EXCEEDED' : 'GENERATE_FAILED');
    const resetAt = errorData.error?.resetAt || rateLimit.resetAt;
    throw new ApiCustomError(message, response.status, code, resetAt);
  }

  const data: GenerateResponse = await response.json();
  return { data, rateLimit };
}

export async function refineEmail(payload: RefineRequest): Promise<{ data: RefineResponse; rateLimit: RateLimitInfo }> {
  const response = await fetch('/api/refine', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const rateLimit = parseRateLimitHeaders(response.headers);

  if (!response.ok) {
    let errorData: any = {};
    try {
      errorData = await response.json();
    } catch {
      // ignore json parse error
    }
    const message = errorData.error?.message || 'Failed to refine email. Please try again.';
    const code = errorData.error?.code || (response.status === 429 ? 'RATE_LIMIT_EXCEEDED' : 'REFINE_FAILED');
    const resetAt = errorData.error?.resetAt || rateLimit.resetAt;
    throw new ApiCustomError(message, response.status, code, resetAt);
  }

  const data: RefineResponse = await response.json();
  return { data, rateLimit };
}
