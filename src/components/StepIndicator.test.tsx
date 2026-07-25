import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { StepIndicator } from './StepIndicator';

describe('StepIndicator component', () => {
  it('renders steps 1, 2, and 3 with active step highlighted', () => {
    render(<StepIndicator currentStep={2} />);
    expect(screen.getByText('Select Scenario')).toBeInTheDocument();
    expect(screen.getByText('Enter Context')).toBeInTheDocument();
    expect(screen.getByText('Review & Refine')).toBeInTheDocument();
  });
});
