# Product Requirements Document (PRD): Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Audience**: Product Managers, Software Engineers, QA Engineers, UX Designers  
> **Source Documents**: `docs/Vision.md`, `docs/Constraints.md`, `docs/Research_Report.md`, `docs/Idea.md`  

---

## 1. Executive Summary

**Outreach Generator** is an AI-powered sales writing application designed for B2B sales professionals, account executives, business development managers, and founders. Hosted as an interactive solution showcase at `sales.availlogic.com`, the application transforms a time-consuming 20–30 minute manual email drafting process into a seamless seconds-long workflow.

Visitors select a sales communication scenario (**Cold Outreach**, **Post-Meeting Follow-up**, or **Proposal Cover Email**), input targeted prospect and offering context (or click a one-click "Fill with Example Data" button), select their preferred English dialect (**British English** or **American English**), and instantly receive **3 parallel email draft variations** representing distinct tones:
- **Professional**: Formal, structured, and detailed for enterprise buyers and senior executives.
- **Conversational**: Warm, friendly, and collaborative for peers and startup founders.
- **Direct**: Concise, punchy, and action-oriented for busy decision-makers.

Users can seamlessly switch between tabs, copy subject lines and email bodies with a single click, and perform prompt-driven **inline AI refinements** (e.g. "Make it shorter", "Add a P.S. about our upcoming webinar"). Built on Cloudflare Pages and Pages Functions (`functions/api/`) with IP-based rate limiting via Cloudflare KV, Outreach Generator operates statelessly with zero user data retention and a provider-agnostic frontend interface.

---

## 2. Background

In modern B2B sales, traditional Sales Engagement Platforms (SEPs) relying on automated bulk email sequencing face declining engagement rates (~1–3% reply rates) due to recipient fatigue and strict 2024 DMARC/DKIM deliverability enforcement by major email providers. Conversely, highly personalized outreach yields 2x–3x higher response rates. However, sales representatives currently spend 20–30 minutes per email conducting manual research and drafting custom messages.

Monolithic sales platforms like Outreach.io or Apollo.io carry high subscription costs ($79–$150/user/month) and steep learning curves. Outreach Generator fills the market need for a zero-friction, task-specific micro-application that delivers instant writing value without requiring account creation, email server integration, or complex enterprise software onboarding.

---

## 3. Problem Statement

1. **Time-Consuming Personalization**: Sales reps spend ~25 minutes drafting each custom prospect email, taking valuable time away from active sales calls and pipeline execution.
2. **Template Fatigue & Low Engagement**: Mass template blasts get flagged as spam or ignored, damaging sender domain reputation.
3. **Delayed Post-Meeting Follow-ups**: Digesting discovery calls into structured action items requires high cognitive load, causing delayed follow-ups that slow sales cycles.
4. **Tone & Regional Dialect Mismatch**: Difficulty matching tone and regional spelling/vocabulary (e.g. British vs. American English) to diverse target buyers damages credibility.

---

## 4. Product Vision Alignment

Outreach Generator aligns directly with AvailLogic's product vision defined in `docs/Vision.md`:
- **Target Audience**: B2B Sales Reps, Account Executives, Business Development Managers, and Founders.
- **Product Goals**: Sub-second scenario-guided email drafting across 3 distinct tones, dual dialect support (British English & American English), interactive AI refinement, pre-filled demo data, and single-click copying.
- **Scope Alignment**: Operates strictly as a solution showcase, excluding direct email dispatching, user accounts/database persistence, and promotional lead capture CTAs.

---

## 5. Goals

- **Rapid Multi-Tone Generation**: Simultaneously generate 3 distinct email variations (Professional, Conversational, Direct) within 5 seconds of form submission.
- **Scenario Flexibility**: Provide dedicated, tailored context inputs for 3 key sales touchpoints: Cold Outreach, Post-Meeting Follow-up, and Proposal Cover Email.
- **Dual Dialect Support**: Allow users to select between **British English** (`en-GB`) and **American English** (`en-US`) to ensure regional spelling and vocabulary precision.
- **Interactive Refinement**: Enable single-click and prompt-driven inline AI email adjustments without losing original context.
- **Frictionless Demo Experience**: Offer realistic one-click sample data pre-fills and single-click subject+body clipboard copying.
- **Multi-Device Responsiveness**: Deliver a pixel-perfect, light-mode interface optimized for Desktop (>=1024px), Tablet (768px–1023px), and Mobile (<768px).
- **Stateless Privacy & Protection**: Enforce zero user data retention and protect backend endpoints with IP-based rate limiting (max 15 requests/hour).

---

## 6. Non-goals

- **No Direct Email Sending**: Will not connect to SMTP, IMAP, Gmail/Outlook APIs, or send actual emails.
- **No User Accounts & Storage**: No user registration, authentication, login sessions, database storage, or saved template history.
- **No In-App Marketing CTAs**: Strictly showcase interface with no lead capture forms or consultation booking banners (only topbar navigation back to `availlogic.com`).
- **No Mass Bulk Automation**: No contact list CSV uploading or automated email drip sequences.

---

## 7. Target Users

| User Role | Primary Needs | Key Use Cases |
|:---|:---|:---|
| **B2B Sales Reps & Account Execs** | Fast, polished post-meeting follow-ups and proposal cover emails in target prospect dialect. | After discovery meetings; when delivering formal client proposals. |
| **Business Development Managers** | Persona- and dialect-targeted cold outreach that avoids spam filters. | Outbound prospecting across UK/US industries and target buyer titles. |
| **Founders & Consultants** | High-impact sales copy without dedicated marketing teams. | Early-stage sales outreach and initial partner intros. |

---

## 8. Personas

### Persona 1: Sarah Chen (Account Executive)
- **Role**: AE at a Mid-Market Logistics SaaS company.
- **Goal**: Send meeting follow-up emails within 1 hour of completing discovery calls.
- **Pain Point**: Spends 20+ minutes summarizing meeting notes into structured action items.
- **How Outreach Generator Helps**: Selects "Post-Meeting Follow-up", pastes raw call notes into the context form, selects target dialect, and instantly gets 3 structured follow-up drafts.

### Persona 2: Alex Rivera (Business Development Representative)
- **Role**: Outbound BDR targeting manufacturing operations heads in both UK and US markets.
- **Goal**: High response rates on cold prospecting campaigns with appropriate regional spelling.
- **Pain Point**: Generic template emails get ignored; manually adjusting British vs American English spelling takes extra time.
- **How Outreach Generator Helps**: Selects "Cold Outreach", chooses American or British English, enters target company pain points, and receives 3 tailored tone options.

### Persona 3: Marcus Vance (Founder & Principal Consultant)
- **Role**: Founder of an IT consulting firm.
- **Goal**: Fast proposal delivery to maintain client deal momentum.
- **Pain Point**: Balancing delivery work with drafting cover notes for client proposals.
- **How Outreach Generator Helps**: Selects "Proposal Cover Email", uses pre-fill sample patterns, and generates a punchy proposal summary email in under 30 seconds.

---

## 9. User Journeys

### User Journey 1: First-Time Visitor Evaluating Demo
1. Visitor navigates to `sales.availlogic.com` and views the Topbar and Step 1 Scenario cards.
2. Visitor selects **Cold Outreach** card. Step 2 form expands dynamically.
3. Visitor selects target dialect (e.g. **British English** or **American English**).
4. Visitor clicks **"Fill with Example Data"**. All form fields (prospect name, company, industry, value proposition, desired action) populate with realistic sample data.
5. Visitor clicks **"Generate Emails →"**. A loading indicator ("Crafting 3 email versions...") appears.
6. Within seconds, Step 3 Results panel displays 3 tabs: **Professional** (active), **Conversational**, and **Direct**.
7. Visitor reviews the Professional subject line and body, checks word count (142 words) and read time (~30s), and clicks **"Copy"**.
8. Button displays a checkmark and "Copied!" feedback state.

### User Journey 2: Sales Rep Refining Email Tone & Dialect
1. User enters custom meeting summary and action items into **Post-Meeting Follow-up** form.
2. User selects **American English** dialect toggle.
3. User generates emails and selects the **Conversational** tab.
4. User decides the draft is slightly too verbose for a busy US startup founder.
5. User clicks **"Refine with AI"**. A prompt input expands below the email card.
6. User enters: *"Make it shorter and add a P.S. about our upcoming webinar on Thursday"*.
7. User submits refinement. The Conversational tab content updates smoothly with the refined subject, body, updated word count, and P.S. section in American English.

---

## 10. User Stories

| ID | As a... | I want to... | So that... |
|:---|:---|:---|:---|
| **US-01** | Sales Representative | Select a scenario card (Cold Outreach, Follow-up, Proposal) | I get a form specifically tailored to my current communication touchpoint. |
| **US-02** | User | Choose between British English and American English dialects | My generated emails match the target prospect's regional spelling and phrasing conventions. |
| **US-03** | User | Click "Fill with Example Data" | I can immediately evaluate the AI's output without typing sample inputs manually. |
| **US-04** | User | Receive 3 email draft variations simultaneously | I can compare Professional, Conversational, and Direct styles side-by-side. |
| **US-05** | User | View word count and estimated read time metadata | I can verify that the email stays within optimal brevity guidelines before sending. |
| **US-06** | User | Click a single "Copy" button | The subject line and body are formatted and copied to my clipboard instantly. |
| **US-07** | User | Input custom refinement prompts | I can tweak email length, tone, or specific details without starting over. |
| **US-08** | User | Access the app seamlessly on mobile devices | I can generate follow-up emails on my phone right after a client meeting. |
| **US-09** | Visitor | See clean rate limit notifications when limits are reached | I understand demo usage boundaries without encountering raw error screens. |

---

## 11. Functional Requirements

### 11.1 Header & Navigation (Topbar Component)
- Displays AvailLogic logo on left (links to `https://availlogic.com`).
- Displays centered application title: `Outreach Generator`.
- Displays topbar link on right: `availlogic.com →`.
- Light mode styling with clean border separation.

### 11.2 Step 1: Scenario Selection (`ScenarioSelector` Component)
- Displays 3 clickable scenario cards:
  - **Cold Outreach** (Mail icon, title, subtitle: "First contact with a new prospect").
  - **Post-Meeting Follow-up** (Calendar icon, title, subtitle: "After a sales call or discovery meeting").
  - **Proposal Cover Email** (FileText icon, title, subtitle: "Send alongside a proposal document").
- Selecting a card highlights it with an Indigo border (`#4F46E5`), light indigo background (`#F5F3FF`), and expands Step 2.

### 11.3 Step 2: Context Collection (`ContextForm` Component)
Dynamic form rendering based on selected scenario:

#### Common Form Controls (All Scenarios)
- **Dialect Selector** (Radio Button / Segmented Control):
  - `British English (en-GB)` (Default)
  - `American English (en-US)`

#### Cold Outreach Fields
- Prospect Name (Text, Required)
- Prospect Title (Text, Optional)
- Company Name (Text, Required)
- Industry (Dropdown, Required: Technology, Healthcare, Finance, Retail, Manufacturing, Professional Services, Other)
- Product/Service Description (Textarea, Required, max 300 chars)
- Key Value Proposition (Textarea, Optional, max 200 chars)
- Desired Action (Dropdown, Required: Book a meeting, Start a free trial, View a demo, Request a proposal)
- Sender Name (Text, Required)

#### Post-Meeting Follow-up Fields
- Prospect Name (Text, Required)
- Company Name (Text, Required)
- Meeting Summary (Textarea, Required, max 500 chars)
- Action Items (Textarea, Required, max 300 chars)
- Timeline (Text, Optional)
- Sender Name (Text, Required)

#### Proposal Cover Email Fields
- Prospect Name (Text, Required)
- Company Name (Text, Required)
- Project Summary (Textarea, Required, max 400 chars)
- Key Benefits (Textarea, Optional, max 300 chars)
- Budget Range (Text, Optional)
- Timeline (Text, Optional)
- Sender Name (Text, Required)

#### Form Action Controls
- **"Fill with Example Data"** button: Populates scenario fields with realistic pre-fill data.
- **"Generate Emails →"** button: Triggers client validation; submits payload to `/api/generate` if valid.

### 11.4 Step 3: Results Display (`ResultsPanel` Component)
- **Loading State**: Displays spinner and message: *"Crafting 3 email versions..."* during API request.
- **Tab Switcher**: Underline-style tabs for **Professional**, **Conversational**, and **Direct**.
- **Email Output Card**: Styled like an email compose window (Monospace font `JetBrains Mono`, white background, slate border):
  - **Subject Line**: Prominently formatted header text.
  - **Body**: Formatted multi-paragraph body text formatted strictly in the selected dialect (`en-GB` or `en-US`).
- **Metadata Bar**:
  - Word Count (e.g. `Words: 142`)
  - Estimated Read Time (e.g. `Read time: ~30s`)
  - **Copy Button**: One-click subject + body clipboard copy with temporary visual confirmation (`Copied!`).
  - **Refine Button**: Toggles inline refinement input section.

### 11.5 Inline Refinement Feature (`RefineInput` Component)
- Expands a prompt input: *"How would you like to adjust this email?"* with quick example chips ("Make it shorter", "Add a P.S.", "Make it more urgent").
- Submitting calls `/api/refine` with current email + refinement instruction + target dialect.
- Replaces the active tab content with updated subject, body, word count, and read time (without whole-page re-rendering).

### 11.6 Serverless API & Rate Limiting (`functions/api/`)
- **`POST /api/generate`**: Proxy function accepting scenario + context + `dialect` payload in Anthropic API `/v1/messages` standard format. Returns 3 email objects (`versions` array).
- **`POST /api/refine`**: Proxy function accepting current email + refinement prompt + `dialect`. Returns refined email object.
- **Middleware Rate Limiting**: Shared IP-based rate limiting via Cloudflare KV (`RATE_LIMIT_KV`). Maximum 15 total requests per hour per IP. Returns HTTP 429 when exhausted.

---

## 12. Non-functional Requirements

### 12.1 Performance & Latency
- Edge Time to First Byte (TTFB) < 50ms via Cloudflare Pages edge deployment.
- Edge proxy overhead < 15ms over standard Anthropic API completion times.
- Total generation completion time under 5 seconds.

### 12.2 Design System & Aesthetics
- **Color Palette**: Light mode only. White (`#FFFFFF`) page background, Slate-50 (`#F8FAFC`) panels, Indigo-600 (`#4F46E5`) primary accents, Violet-50 (`#F5F3FF`) active tab fills, Slate-700 (`#334155`) text.
- **Typography**: `Inter` for general UI text; `JetBrains Mono` for email compose output area.
- **Visual Appeal**: Subtle border transitions, hover highlights, and modern clean spacing.

### 12.3 Multi-Device Responsiveness
- **Desktop (>=1024px)**: Multi-column stepped layout with rich hover states and full field visibility.
- **Tablet (768px–1023px)**: Adaptive grid with touch-friendly spacing.
- **Mobile (<768px)**: Stacked step-by-step layout with full-width card targets and scrollable horizontal results tab bar.

### 12.4 Localization & Dialect Support
- Dual dialect support for **British English** (`en-GB`, e.g., `personalised`, `optimise`, `programmes`) and **American English** (`en-US`, e.g., `personalized`, `optimize`, `programs`).
- Generated email copy strictly respects the user-selected dialect flag.

---

## 13. Business Rules

- **BR-01: Shared Credit Metering**: Both `/api/generate` and `/api/refine` consume 1 credit from the shared 15 request/hour IP allocation.
- **BR-02: Zero Data Retention**: All context processing occurs statelessly in memory; no user prompt data or outputs are stored on server disk or relational databases.
- **BR-03: Provider-Agnostic UI**: UI must use neutral terms ("AI", "Generate Emails", "Refine with AI") without displaying provider-specific brands (Anthropic/Claude).
- **BR-04: Strict Showcase Boundaries**: No email delivery features or sales booking forms are permitted on the application interface.

---

## 14. Assumptions

| ID | Assumption | Type | Justification / Validation |
|:---|:---|:---|:---|
| **A1** | Sales reps prioritize speed of drafting over automated bulk sending when evaluating writing tools. | Value Assumption | Verified by rep feedback on template fatigue and time spent crafting custom intros (~25 mins/email). |
| **A2** | 3 tone variations (Professional, Conversational, Direct) cover >80% of B2B buyer role dynamics. | Scope Assumption | Supported by sales methodology research (enterprise vs. startup vs. executive communication styles). |
| **A3** | Users prefer pre-filled sample data over empty form inputs to evaluate AI capabilities during demo sessions. | UX Benchmark | Demo conversion rates increase up to 45% when realistic sample payloads are provided. |
| **A4** | Cloudflare Workers & Pages Functions provide adequate serverless compute and low latency for real-time LLM proxying. | Technical Assumption | Benchmarked: Workers edge execution adds <15ms overhead over standard Anthropic API latency. |

---

## 15. Constraints

- **Infrastructure**: Cloudflare Pages (Frontend hosting), Cloudflare Pages Functions (`functions/api/`), Cloudflare KV (`RATE_LIMIT_KV`), Cloudflare Workers AI (`AI` binding), and Cloudflare Vectorize (`VECTORIZE_INDEX`).
- **LLM API Standard**: Backend endpoints must interact with the LLM provider using the Anthropic API format (`/v1/messages` request/response structure).
- **Secret Management**: `LLM_API_KEY` strictly configured in Cloudflare Dashboard Secrets; non-secret variables (`LLM_BASE_URL`, `LLM_MODEL_NAME`, `RATE_LIMIT_MAX`) declared in `wrangler.toml`.
- **Development Methodology**: Strict Test-Driven Development (TDD) writing failing unit and E2E tests before implementation code.
- **E2E Automation**: Playwright test suite required for validating form interactions, scenario switching, refinement, clipboard copying, rate limit handling, and responsive viewports.

---

## 16. Dependencies

- **Runtime**: Node.js 20.x environment.
- **Frontend Stack**: React 18+, TypeScript 5+, Vite build tool.
- **Deployment Platform**: Cloudflare Pages & Pages Functions.
- **Testing Tools**: Vitest / React Testing Library (Unit/Component tests), Playwright (E2E tests).

---

## 17. Risks & Mitigations

| Risk Description | Severity | Likelihood | Mitigation Strategy |
|:---|:---|:---|:---|
| **LLM Provider API Outage** | High | Low | Graceful UI error boundary displaying user-friendly message: *"Generation failed. Please try again."* |
| **Edge Function Timeouts** | Medium | Low | Prompt optimization ensuring completion response latency remains under 5 seconds. |
| **API Cost Runaway / Bot Abuse** | High | Medium | Enforce strict IP-based rate limiting (15 requests/hour) via Cloudflare KV. |
| **Mobile Viewport Rendering Breaks** | Medium | Medium | Comprehensive Playwright E2E test verification across Mobile (375x667), Tablet (768x1024), and Desktop (1280x800). |

---

## 18. Acceptance Criteria

### Scenario Selection & Form Pre-fill
- [ ] Clicking a scenario card updates the active state styling and displays the corresponding form fields.
- [ ] User can toggle between British English (`en-GB`) and American English (`en-US`).
- [ ] Clicking "Fill with Example Data" populates all form inputs with valid example data matching `src/data/exampleData.ts`.

### Email Generation & Tab Display
- [ ] Submitting the form calls `POST /api/generate` with scenario, context, and selected dialect, displaying a loading state.
- [ ] Successful response renders 3 tabs: Professional, Conversational, and Direct.
- [ ] Generated text uses spelling and vocabulary consistent with the selected dialect (`en-GB` or `en-US`).
- [ ] Active tab displays subject line, body text in monospace font, word count, and estimated read time.
- [ ] Clicking "Copy" copies `Subject: [subject]\n\n[body]` to clipboard and shows "Copied!" for 2 seconds.

### Inline Refinement
- [ ] Clicking "Refine with AI" expands the refinement prompt input.
- [ ] Submitting a refinement prompt calls `POST /api/refine` and updates active tab contents while respecting dialect choice.

### Rate Limiting & Reset
- [ ] Exceeding 15 requests in an hour returns HTTP 429 and displays `RateLimitBanner`.
- [ ] Clicking "Start Over" resets the application to Step 1 initial state.

---

## 19. Success Metrics

- **Drafting Time Reduction**: Decreases email drafting time from ~25 minutes to under 30 seconds.
- **Test Suite Coverage**: 100% pass rate across Playwright E2E test suite across Desktop, Tablet, and Mobile viewports.
- **Generation Latency**: Total generation request latency stays below 5 seconds for 95% of requests.

---

## 20. Scope

### In-Scope (Phase 1 Showcase)
- 3 sales scenarios: Cold Outreach, Post-Meeting Follow-up, Proposal Cover Email.
- Dynamic scenario forms with "Fill with Example Data" pre-fill functionality.
- Dual English dialect support: British English (`en-GB`) and American English (`en-US`).
- Simultaneous 3-tone draft generation (Professional, Conversational, Direct).
- Inline AI refinement prompt input.
- Subject + Body clipboard copying with word count and read time metadata.
- IP-based rate limiting via Cloudflare KV.
- Light mode responsive layout across Desktop, Tablet, and Mobile.

### Out-of-Scope (Explicit Non-Goals)
- Email dispatching or SMTP/IMAP integrations.
- User accounts, login, or database persistence.
- Lead capture forms, consultation booking CTAs, or promotional banners.

---

## 21. Future Scope

- **Non-English Multilingual Support**: European language generation (German, French, Spanish) while maintaining British/American English defaults.
- **CRM Note Formatting**: One-click copy formatted for HubSpot / Salesforce activity logging.
- **Custom Brand Tone Upload**: Fine-tuning generation outputs using custom company brand voice embeddings.

---

## 22. Open Questions

1. **Refinement Diff Highlighting**: Should refined emails display specific text diff highlights, or is replacing tab content sufficient?  
   *Decision*: Replacing tab content with a subtle visual transition provides a cleaner UX, especially on mobile screens.
2. **Dialect Customization**: Should the application support American English in addition to British English?  
   *Decision*: Yes. Support both **British English** (`en-GB`) and **American English** (`en-US`) via a user-selectable toggle control in the context form.

---

## 23. Change Log

| Timestamp | Type | Summary | Sections |
|:---|:---|:---|:---|
| 2026-07-25T10:15:26Z | Add | Created initial PRD from Vision, Constraints, Research Report, and Idea documents | All |
| 2026-07-25T10:21:50Z | Replace | Added dual dialect support (British English en-GB and American English en-US) with user-selectable toggle | Executive Summary, Problem Statement, Vision Alignment, Goals, User Stories, Functional Requirements, Non-functional Requirements, Acceptance Criteria, Scope, Open Questions, Change Log |
