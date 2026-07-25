import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ContextForm } from './ContextForm';

describe('ContextForm component', () => {
  it('allows toggling between British English and American English', () => {
    const handleSubmit = vi.fn();
    render(
      <ContextForm
        scenario="cold-outreach"
        onSubmit={handleSubmit}
        isLoading={false}
      />
    );

    const ukRadio = screen.getByLabelText(/British English/i);
    const usRadio = screen.getByLabelText(/American English/i);

    expect(ukRadio).toBeChecked();
    fireEvent.click(usRadio);
    expect(usRadio).toBeChecked();
  });

  it('populates fields when "Fill with Example Data" is clicked', () => {
    const handleSubmit = vi.fn();
    render(
      <ContextForm
        scenario="cold-outreach"
        onSubmit={handleSubmit}
        isLoading={false}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Fill with Example Data/i }));

    const prospectInput = screen.getByLabelText(/Prospect Name/i) as HTMLInputElement;
    expect(prospectInput.value).toBe('Sarah Chen');
  });
});
