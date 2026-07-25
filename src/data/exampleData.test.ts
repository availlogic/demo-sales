import { describe, it, expect } from 'vitest';
import { getExampleData } from './exampleData';

describe('exampleData helper', () => {
  it('returns valid example data for cold-outreach', () => {
    const data = getExampleData('cold-outreach', 'en-GB');
    expect(data.prospectName).toBe('Sarah Chen');
    expect(data.companyName).toBe('Meridian Logistics');
    expect(data.senderName).toBe('Alex Johnson');
  });

  it('returns valid example data for meeting-followup', () => {
    const data = getExampleData('meeting-followup', 'en-US');
    expect(data.prospectName).toBe('David Miller');
    expect(data.companyName).toBe('Apex Financial');
  });

  it('returns valid example data for proposal-cover', () => {
    const data = getExampleData('proposal-cover', 'en-GB');
    expect(data.prospectName).toBe('Emma Watson');
    expect(data.companyName).toBe('Vanguard Tech');
  });
});
