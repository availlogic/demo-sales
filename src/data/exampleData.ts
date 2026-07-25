import { ScenarioType, Dialect, ColdOutreachContext, FollowUpContext, ProposalContext } from '../types';

export const EXAMPLE_COLD_OUTREACH: Record<Dialect, ColdOutreachContext> = {
  'en-GB': {
    prospectName: 'Sarah Chen',
    prospectTitle: 'Head of Operations',
    companyName: 'Meridian Logistics',
    industry: 'Manufacturing',
    productService: 'AI-powered workflow automation that eliminates manual data entry between warehouse management and ERP systems',
    valueProposition: 'Reduce order processing time by 70% and eliminate data entry errors across your supply chain',
    desiredAction: 'Book a meeting',
    senderName: 'Alex Johnson',
  },
  'en-US': {
    prospectName: 'Sarah Chen',
    prospectTitle: 'Head of Operations',
    companyName: 'Meridian Logistics',
    industry: 'Manufacturing',
    productService: 'AI-powered workflow automation that eliminates manual data entry between warehouse management and ERP systems',
    valueProposition: 'Reduce order processing time by 70% and eliminate data entry errors across your supply chain',
    desiredAction: 'Book a meeting',
    senderName: 'Alex Johnson',
  },
};

export const EXAMPLE_FOLLOW_UP: Record<Dialect, FollowUpContext> = {
  'en-GB': {
    prospectName: 'David Miller',
    companyName: 'Apex Financial',
    meetingSummary: 'Discussed Q3 digital transformation goals, current legacy database latency issues, and security compliance requirements.',
    actionItems: 'Send technical architecture deck, schedule 30-minute technical deep dive with engineering team.',
    timeline: 'Follow up by Friday',
    senderName: 'Alex Johnson',
  },
  'en-US': {
    prospectName: 'David Miller',
    companyName: 'Apex Financial',
    meetingSummary: 'Discussed Q3 digital transformation goals, current legacy database latency issues, and security compliance requirements.',
    actionItems: 'Send technical architecture deck, schedule 30-minute technical deep dive with engineering team.',
    timeline: 'Follow up by Friday',
    senderName: 'Alex Johnson',
  },
};

export const EXAMPLE_PROPOSAL: Record<Dialect, ProposalContext> = {
  'en-GB': {
    prospectName: 'Emma Watson',
    companyName: 'Vanguard Tech',
    projectSummary: 'Enterprise cloud migration and zero-trust security architecture implementation for 500+ remote employees.',
    keyBenefits: '99.99% SLA uptime, 40% reduction in infrastructure costs, full SOC2 and GDPR compliance.',
    budgetRange: '£45,000 - £60,000',
    timeline: '3-month implementation starting Q4',
    senderName: 'Alex Johnson',
  },
  'en-US': {
    prospectName: 'Emma Watson',
    companyName: 'Vanguard Tech',
    projectSummary: 'Enterprise cloud migration and zero-trust security architecture implementation for 500+ remote employees.',
    keyBenefits: '99.99% SLA uptime, 40% reduction in infrastructure costs, full SOC2 and GDPR compliance.',
    budgetRange: '$60,000 - $75,000',
    timeline: '3-month implementation starting Q4',
    senderName: 'Alex Johnson',
  },
};

export function getExampleData(scenario: ScenarioType, dialect: Dialect = 'en-GB') {
  switch (scenario) {
    case 'cold-outreach':
      return EXAMPLE_COLD_OUTREACH[dialect];
    case 'meeting-followup':
      return EXAMPLE_FOLLOW_UP[dialect];
    case 'proposal-cover':
      return EXAMPLE_PROPOSAL[dialect];
  }
}
