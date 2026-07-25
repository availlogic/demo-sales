import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { RefineInput } from './RefineInput';

describe('RefineInput component', () => {
  it('renders prompt input and submits refinement instruction', () => {
    const handleSubmit = vi.fn();
    render(<RefineInput onSubmit={handleSubmit} isSubmitting={false} />);

    const input = screen.getByPlaceholderText(/e\.g\. Make it shorter/i);
    fireEvent.change(input, { target: { value: 'Make it shorter and punchy' } });
    fireEvent.click(screen.getByRole('button', { name: /apply/i }));

    expect(handleSubmit).toHaveBeenCalledWith('Make it shorter and punchy');
  });

  it('submits instruction when quick chip is clicked', () => {
    const handleSubmit = vi.fn();
    render(<RefineInput onSubmit={handleSubmit} isSubmitting={false} />);

    fireEvent.click(screen.getByText('Make it shorter'));
    expect(handleSubmit).toHaveBeenCalledWith('Make it shorter');
  });
});
