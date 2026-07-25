import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Topbar } from './Topbar';

describe('Topbar component', () => {
  it('renders logo, title, and external return link', () => {
    render(<Topbar />);
    expect(screen.getByText('Outreach Generator')).toBeInTheDocument();
    expect(screen.getByText(/availlogic\.com/i)).toBeInTheDocument();
  });
});
