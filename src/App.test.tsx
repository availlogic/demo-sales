import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App component', () => {
  it('renders application header and scenario selector initially', () => {
    render(<App />);

    expect(screen.getByText('Outreach Generator')).toBeInTheDocument();
    expect(screen.getByText('Step 1: Choose Sales Scenario')).toBeInTheDocument();
  });

  it('expands Step 2 context form when a scenario card is selected', () => {
    render(<App />);

    fireEvent.click(screen.getByText('Cold Outreach'));
    expect(screen.getByText('Step 2: Provide Prospect & Offering Context')).toBeInTheDocument();
  });
});
