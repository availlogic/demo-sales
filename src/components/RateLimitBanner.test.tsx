import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { RateLimitBanner } from './RateLimitBanner';

describe('RateLimitBanner component', () => {
  it('renders HTTP 429 rate limit exceeded notification with reset info', () => {
    render(<RateLimitBanner resetAt={1784980800} message="Rate limit reached" />);

    expect(screen.getByText('Demo Rate Limit Reached')).toBeInTheDocument();
    expect(screen.getByText(/Rate limit reached/)).toBeInTheDocument();
  });
});
