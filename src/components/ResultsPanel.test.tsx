import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ResultsPanel } from './ResultsPanel';
import { EmailVersion } from '../types';

describe('ResultsPanel component', () => {
  const versions: EmailVersion[] = [
    { style: 'professional', subject: 'Subject Pro', body: 'Body Pro', wordCount: 10, readTimeSeconds: 2 },
    { style: 'conversational', subject: 'Subject Conv', body: 'Body Conv', wordCount: 10, readTimeSeconds: 2 },
    { style: 'direct', subject: 'Subject Dir', body: 'Body Dir', wordCount: 10, readTimeSeconds: 2 },
  ];

  it('renders Professional, Conversational, and Direct tabs and allows tab switching', () => {
    render(<ResultsPanel versions={versions} onRefine={vi.fn()} isRefining={false} />);

    expect(screen.getByRole('tab', { name: /Professional/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Conversational/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Direct/i })).toBeInTheDocument();

    expect(screen.getByText('Subject Pro')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Conversational/i }));
    expect(screen.getByText('Subject Conv')).toBeInTheDocument();
  });
});
