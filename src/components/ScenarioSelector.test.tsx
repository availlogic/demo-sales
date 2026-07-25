import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ScenarioSelector } from './ScenarioSelector';

describe('ScenarioSelector component', () => {
  it('renders 3 scenario options and triggers onSelect when clicked', () => {
    const handleSelect = vi.fn();
    render(<ScenarioSelector selectedScenario={null} onSelect={handleSelect} />);

    expect(screen.getByText('Cold Outreach')).toBeInTheDocument();
    expect(screen.getByText('Post-Meeting Follow-up')).toBeInTheDocument();
    expect(screen.getByText('Proposal Cover Email')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Cold Outreach'));
    expect(handleSelect).toHaveBeenCalledWith('cold-outreach');
  });
});
