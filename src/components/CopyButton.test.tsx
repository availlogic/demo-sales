import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CopyButton } from './CopyButton';

describe('CopyButton component', () => {
  it('copies subject and body to clipboard and shows temporary Copied feedback', async () => {
    render(<CopyButton subject="Subject Line" body="Body content" />);
    const button = screen.getByRole('button', { name: /copy/i });

    fireEvent.click(button);
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('Subject: Subject Line\n\nBody content');
    expect(await screen.findByText('Copied!')).toBeInTheDocument();
  });
});
