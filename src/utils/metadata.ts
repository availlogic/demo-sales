/**
 * Calculates word count for a given text.
 */
export function calculateWordCount(text: string): number {
  if (!text || text.trim().length === 0) {
    return 0;
  }
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Calculates estimated read time in seconds based on an average reading speed of 250 words per minute.
 */
export function calculateReadTimeSeconds(wordCount: number): number {
  if (wordCount <= 0) {
    return 0;
  }
  return Math.round((wordCount / 250) * 60);
}
