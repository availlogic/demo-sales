/**
 * Supported regional English dialects.
 */
export type Dialect = 'en-GB' | 'en-US';

/**
 * Supported sales communication scenarios.
 */
export type ScenarioType = 'cold-outreach' | 'meeting-followup' | 'proposal-cover';

/**
 * Supported email draft tone styles.
 */
export type ToneStyle = 'professional' | 'conversational' | 'direct';

/**
 * Industry options for Cold Outreach form.
 */
export type IndustryOption = 
  | 'Technology'
  | 'Healthcare'
  | 'Finance'
  | 'Retail'
  | 'Manufacturing'
  | 'Professional Services'
  | 'Other';

/**
 * Call-to-action options for Cold Outreach form.
 */
export type DesiredActionOption = 
  | 'Book a meeting'
  | 'Start a free trial'
  | 'View a demo'
  | 'Request a proposal';

/**
 * Context form inputs for Cold Outreach scenario.
 */
export interface ColdOutreachContext {
  prospectName: string;
  prospectTitle?: string;
  companyName: string;
  industry: IndustryOption;
  productService: string;
  valueProposition?: string;
  desiredAction: DesiredActionOption;
  senderName: string;
}

/**
 * Context form inputs for Post-Meeting Follow-up scenario.
 */
export interface FollowUpContext {
  prospectName: string;
  companyName: string;
  meetingSummary: string;
  actionItems: string;
  timeline?: string;
  senderName: string;
}

/**
 * Context form inputs for Proposal Cover Email scenario.
 */
export interface ProposalContext {
  prospectName: string;
  companyName: string;
  projectSummary: string;
  keyBenefits?: string;
  budgetRange?: string;
  timeline?: string;
  senderName: string;
}

/**
 * Union type representing context inputs across all scenarios.
 */
export type ScenarioContext = ColdOutreachContext | FollowUpContext | ProposalContext;

/**
 * Individual generated email draft version object.
 */
export interface EmailVersion {
  style: ToneStyle;
  subject: string;
  body: string;
  wordCount: number;
  readTimeSeconds: number;
}

/**
 * Request payload for POST /api/generate endpoint.
 */
export interface GenerateRequest {
  scenario: ScenarioType;
  dialect: Dialect;
  context: ScenarioContext;
}

/**
 * Response payload for POST /api/generate endpoint.
 */
export interface GenerateResponse {
  versions: EmailVersion[];
}

/**
 * Request payload for POST /api/refine endpoint.
 */
export interface RefineRequest {
  currentEmail: {
    subject: string;
    body: string;
  };
  refinementInstruction: string;
  style: ToneStyle;
  dialect: Dialect;
  originalContext: Record<string, unknown>;
}

/**
 * Response payload for POST /api/refine endpoint.
 */
export type RefineResponse = EmailVersion;

/**
 * Rate limit metadata parsed from X-RateLimit-* headers.
 */
export interface RateLimitInfo {
  limit: number;
  remaining: number;
  resetAt: number;
}

/**
 * API error response interface.
 */
export interface ApiError {
  error: {
    code: string;
    message: string;
    resetAt?: number;
  };
}
