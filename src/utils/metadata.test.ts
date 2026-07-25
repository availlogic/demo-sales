import { describe, it, expect } from 'vitest';
import { calculateWordCount, calculateReadTimeSeconds } from './metadata';

describe('metadata utility', () => {
  it('correctly calculates word count for empty and non-empty strings', () => {
    expect(calculateWordCount('')).toBe(0);
    expect(calculateWordCount('   ')).toBe(0);
    expect(calculateWordCount('Hello world')).toBe(2);
    expect(calculateWordCount('Dear Ms. Chen,\n\nI noticed that Meridian Logistics...')).toBe(8);
  });

  it('correctly calculates read time in seconds assuming 250 words per minute', () => {
    expect(calculateReadTimeSeconds(0)).toBe(0);
    expect(calculateReadTimeSeconds(50)).toBe(12); // (50 / 250) * 60 = 12s
    expect(calculateReadTimeSeconds(125)).toBe(30); // (125 / 250) * 60 = 30s
  });
});
