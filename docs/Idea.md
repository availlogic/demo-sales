# Demo 5: Outreach Generator

> **Project**: AI Sales Email & Follow-up Sequence Generator
> **Subdomain**: `sales.availlogic.com`
> **Service**: Sales AI
> **Target Industry**: B2B Sales / Professional Services / Consulting / IT Services

---

## 1. Overview

This demo is an AI-powered sales writing tool. Visitors select a scenario (cold outreach, post-meeting follow-up, or proposal cover email), fill in context about the target company and their offering, and instantly receive 3 professionally written email drafts in different tones (Professional, Conversational, Direct). They can edit, refine, and copy the results.

The core value proposition: sales professionals can **generate personalised, high-quality outreach emails in seconds** instead of spending 20-30 minutes crafting each one manually.

---

## 2. Target Audience & Pain Point

**Audience**: B2B sales representatives, account executives, business development managers, and founders doing their own sales outreach.

**Pain Point**: Crafting personalised emails for each prospect is time-consuming. Sales reps often resort to generic templates that get ignored, or spend too long writing each email. Post-meeting follow-ups often get delayed because writing them is tedious. The result: slower sales cycles, lower response rates, and wasted selling time.

---

## 3. UI/UX Design

### 3.1 Overall Layout

Light mode only. Color palette inspired by modern sales/CRM tools - clean whites with a vibrant indigo/violet as primary accent (energetic, modern, results-oriented).

```
┌──────────────────────────────────────────────────────────────────────┐
│  [AvailLogic Logo -> availlogic.com]   Outreach Generator      [?] │  <- Topbar
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌─ Intro Banner ──────────────────────────────────────────────────┐ │
│  │  Generate personalised sales emails in seconds.                  │ │
│  │  Choose your scenario, add context, get 3 draft versions.        │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  ┌─ Step 1: Choose Scenario ───────────────────────────────────────┐ │
│  │                                                                  │ │
│  │  [  Cold Outreach  ]  [  Meeting Follow-up  ]  [  Proposal  ]   │ │
│  │   First contact with     After a sales call     Send along with  │ │
│  │   a new prospect         or discovery meeting   a proposal doc   │ │
│  │                                                                  │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  ┌─ Step 2: Add Context ───────────────────────────────────────────┐ │
│  │                                                                  │ │
│  │  [Dynamic form fields based on scenario selection]               │ │
│  │                                                                  │ │
│  │  [Fill with Example Data]              [Generate Emails →]       │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  ┌─ Step 3: Results ───────────────────────────────────────────────┐ │
│  │                                                                  │ │
│  │  [Professional]  [Conversational]  [Direct]    <- Tab switcher   │ │
│  │  ┌──────────────────────────────────────────────────────────┐    │ │
│  │  │  Subject: Helping [Company] streamline operations        │    │ │
│  │  │                                                          │    │ │
│  │  │  Hi [Name],                                              │    │ │
│  │  │                                                          │    │ │
│  │  │  I noticed that [Company] has been expanding into...     │    │ │
│  │  │  ...                                                     │    │ │
│  │  │                                                          │    │ │
│  │  │  Best regards,                                           │    │ │
│  │  │  [Your Name]                                             │    │ │
│  │  └──────────────────────────────────────────────────────────┘    │ │
│  │                                                                  │ │
│  │  Words: 142  |  Read time: ~30s  |  [Copy] [Refine with AI]     │ │
│  └─────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
```

### 3.2 Responsive & Multi-Device Browser Compatibility

The web application must be designed and implemented to ensure seamless interactions across desktop, tablet, and mobile browsers:

- **Desktop (>= 1024px)**: Full multi-column stepped layout with rich hover states, full form field visibility, and interactive tab switches.
- **Tablet (768px - 1023px)**: Adaptive grid layout with adjusted padding and touch-friendly controls.
- **Mobile (< 768px)**: Stacked step-by-step layout. Scenario cards become full-width touch targets. Results tab switcher becomes a scrollable horizontal bar. Form controls and action buttons scale appropriately for touch interaction.

### 3.3 Design Details

- **Color Palette**: White (#FFFFFF) background, Slate-50 (#F8FAFC) panels, Indigo-600 (#4F46E5) primary accent, Violet-50 (#F5F3FF) active tab background, Indigo-100 (#E0E7FF) scenario card hover, Slate-700 (#334155) text.
- **Typography**: Inter for UI. Monospace (JetBrains Mono) for the email output area to feel like a composing window.
- **Scenario cards**: Large, clickable cards with icon, title, and subtitle. Selected card has indigo left border and light indigo background.
- **Step indicators**: Numbered circles (1, 2, 3) with connecting lines. Active step is indigo, completed steps have checkmarks, future steps are gray.
- **Email output area**: Styled like an email compose window with a subtle border, white background, comfortable line height.
- **Tab switcher**: Underline-style tabs. Active tab has indigo underline and text.

---

## 4. Interaction Flow

### 4.1 Initial State

- Step 1 is active. Three scenario cards are displayed.
- Steps 2 and 3 are dimmed/collapsed.
- No scenario is selected.

### 4.2 Step 1: Choose Scenario

Visitor clicks one of three scenario cards:

**Option A: Cold Outreach**
- Icon: Mail icon
- Title: "Cold Outreach"
- Subtitle: "First contact with a new prospect"

**Option B: Meeting Follow-up**
- Icon: Calendar icon
- Title: "Post-Meeting Follow-up"
- Subtitle: "After a sales call or discovery meeting"

**Option C: Proposal Cover Email**
- Icon: FileText icon
- Title: "Proposal Cover Email"
- Subtitle: "Send alongside a proposal document"

On selection, Step 2 expands with scenario-specific form fields.

### 4.3 Step 2: Add Context

Each scenario shows different form fields:

**Cold Outreach Form**:
| Field | Type | Required | Placeholder |
|-------|------|----------|-------------|
| Prospect's Name | Text | Yes | "e.g. Sarah Chen" |
| Prospect's Title | Text | No | "e.g. Head of Operations" |
| Company Name | Text | Yes | "e.g. Meridian Logistics" |
| Industry | Dropdown | Yes | Options: Technology, Healthcare, Finance, Retail, Manufacturing, Professional Services, Other |
| Your Product/Service | Textarea | Yes | "Briefly describe what you offer..." (max 300 chars) |
| Key Value Proposition | Textarea | No | "What specific problem do you solve for them?" (max 200 chars) |
| Desired Action | Dropdown | Yes | Options: Book a meeting, Start a free trial, View a demo, Request a proposal |
| Your Name | Text | Yes | "e.g. Alex Johnson" |

**Meeting Follow-up Form**:
| Field | Type | Required | Placeholder |
|-------|------|----------|-------------|
| Prospect's Name | Text | Yes | "e.g. Sarah Chen" |
| Company Name | Text | Yes | "e.g. Meridian Logistics" |
| Meeting Summary | Textarea | Yes | "Key points discussed in the meeting..." (max 500 chars) |
| Action Items | Textarea | Yes | "What was agreed as next steps?" (max 300 chars) |
| Timeline | Text | No | "e.g. Proposal by end of week" |
| Your Name | Text | Yes | "e.g. Alex Johnson" |

**Proposal Cover Email Form**:
| Field | Type | Required | Placeholder |
|-------|------|----------|-------------|
| Prospect's Name | Text | Yes | "e.g. Sarah Chen" |
| Company Name | Text | Yes | "e.g. Meridian Logistics" |
| Project Summary | Textarea | Yes | "Brief description of the proposed project..." (max 400 chars) |
| Key Benefits | Textarea | No | "Top 2-3 benefits for the client" (max 300 chars) |
| Budget Range | Text | No | "e.g. GBP 15,000 - 25,000" |
| Timeline | Text | No | "e.g. 8-12 weeks" |
| Your Name | Text | Yes | "e.g. Alex Johnson" |

**"Fill with Example Data" button**: Pre-fills all fields with realistic sample data so visitors can quickly see the output without typing.

Example data for Cold Outreach:
```
Prospect's Name: Sarah Chen
Prospect's Title: Head of Operations
Company Name: Meridian Logistics
Industry: Manufacturing
Your Product/Service: AI-powered workflow automation that eliminates manual data entry between warehouse management and ERP systems
Key Value Proposition: Reduce order processing time by 70% and eliminate data entry errors
Desired Action: Book a meeting
Your Name: Alex Johnson
```

**"Generate Emails" button**: Submits the form. Requires all required fields.

### 4.4 Step 3: Results (Real AI)

1. After clicking "Generate Emails", a loading state appears: "Crafting 3 email versions..."
2. Cloudflare Function calls the LLM with all context, requesting 3 versions.
3. Results appear in a tabbed interface:
   - **Tab 1: Professional** - Formal tone, structured, detailed.
   - **Tab 2: Conversational** - Friendly, warm, more casual.
   - **Tab 3: Direct** - Concise, action-oriented, no fluff.

4. Each email version includes:
   - **Subject Line**: Suggested email subject.
   - **Body**: The full email text.
   - **Metadata bar**: Word count | Estimated read time | Copy button.

5. **Copy to Clipboard**: Copies the subject line + body. Shows brief "Copied!" confirmation.

### 4.5 Refine Feature

1. Visitor can click "Refine with AI" on any tab.
2. A small text input appears: "How would you like to adjust this email?"
3. Examples: "Make it shorter", "Add a PS about our upcoming webinar", "Make it more urgent", "Translate to French".
4. Cloudflare Function sends the current email + refinement instruction to LLM.
5. The refined version replaces the current tab content with a subtle diff indicator (optional: show what changed).

### 4.6 Start Over

A "Start Over" link/button at any point resets to Step 1.

### 4.7 Error States

- **Rate limit**: "You've generated the maximum number of emails for this demo session. Contact us to see how we can build this for your sales team."
- **API error**: "Generation failed. Please try again."
- **Validation**: Required fields highlighted in red with message if empty on submit.

---

## 5. Technical Architecture

### 5.1 Project Structure

```
sales-demo/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── components/
│   │   ├── Topbar.tsx
│   │   ├── IntroBanner.tsx
│   │   ├── StepIndicator.tsx       # Step 1-2-3 progress indicator
│   │   ├── ScenarioSelector.tsx    # Three scenario cards
│   │   ├── ScenarioCard.tsx        # Individual card
│   │   ├── ContextForm.tsx         # Dynamic form based on scenario
│   │   ├── ColdOutreachForm.tsx    # Specific form fields
│   │   ├── FollowUpForm.tsx
│   │   ├── ProposalForm.tsx
│   │   ├── ResultsPanel.tsx        # Tabbed output container
│   │   ├── EmailTab.tsx            # Individual email version display
│   │   ├── RefineInput.tsx         # Refinement text input
│   │   ├── CopyButton.tsx         # Copy to clipboard with feedback
│   │   └── RateLimitBanner.tsx
│   ├── data/
│   │   └── exampleData.ts          # Pre-fill data for each scenario
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       └── api.ts
├── functions/
│   └── api/
│       ├── generate.ts             # LLM email generation endpoint
│       ├── refine.ts               # LLM refinement endpoint
│       └── _middleware.ts          # KV rate limiting
├── e2e/
│   └── app.spec.ts                 # Playwright E2E test suite
├── playwright.config.ts
├── public/
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── vite.config.ts
└── wrangler.toml
```

### 5.2 Cloudflare Pages Function: `/api/generate`

**Endpoint**: `POST /api/generate`

**Request Body**:
```json
{
  "scenario": "cold-outreach",
  "context": {
    "prospectName": "Sarah Chen",
    "prospectTitle": "Head of Operations",
    "companyName": "Meridian Logistics",
    "industry": "Manufacturing",
    "productService": "AI-powered workflow automation...",
    "valueProposition": "Reduce order processing time by 70%...",
    "desiredAction": "Book a meeting",
    "senderName": "Alex Johnson"
  }
}
```

**Response Body**:
```json
{
  "versions": [
    {
      "style": "professional",
      "subject": "Streamlining Operations at Meridian Logistics",
      "body": "Dear Ms. Chen,\n\nI hope this message finds you well...",
      "wordCount": 142,
      "readTimeSeconds": 34
    },
    {
      "style": "conversational",
      "subject": "Quick thought on Meridian's operations",
      "body": "Hi Sarah,\n\nI came across Meridian Logistics...",
      "wordCount": 118,
      "readTimeSeconds": 28
    },
    {
      "style": "direct",
      "subject": "70% faster order processing for Meridian",
      "body": "Sarah,\n\nMeridian Logistics processes...",
      "wordCount": 89,
      "readTimeSeconds": 21
    }
  ]
}
```

**LLM System Prompt**:
```
You are an expert B2B sales copywriter. Generate personalised sales emails that are concise, specific, and action-oriented.

You will receive a scenario type and context about the prospect and sender. Generate exactly 3 email versions:

1. "professional": Formal, structured, detailed. Uses proper salutations (Dear/Ms./Mr.), complete sentences, and a clear call-to-action. Good for enterprise prospects and senior executives.

2. "conversational": Warm, friendly, slightly casual. Uses first names, shorter sentences, and a collaborative tone. Good for startup founders and peers in similar roles.

3. "direct": Very concise, no fluff, action-focused. Gets to the point in 3-4 short paragraphs. Good for busy executives and follow-ups.

Rules for ALL versions:
- Subject lines must be compelling and specific (no generic "Following up" or "Quick question")
- Mention the prospect's company by name
- Reference their specific industry or challenges
- Include a clear, single call-to-action
- Keep cold outreach under 150 words, follow-ups under 120 words, proposal emails under 180 words
- Never use spam trigger words (act now, limited time, guaranteed, etc.)
- Sound human, not like a template
- Use British English spelling

Return JSON with a "versions" array containing objects with: style, subject, body, wordCount, readTimeSeconds.
```

### 5.3 Cloudflare Pages Function: `/api/refine`

**Endpoint**: `POST /api/refine`

**Request Body**:
```json
{
  "currentEmail": {
    "subject": "Streamlining Operations at Meridian Logistics",
    "body": "Dear Ms. Chen,\n\n..."
  },
  "refinementInstruction": "Make it shorter and add a PS about our upcoming webinar on July 30th",
  "style": "professional",
  "originalContext": { ... }
}
```

**Response Body**:
```json
{
  "subject": "Streamlining Operations at Meridian Logistics",
  "body": "Dear Ms. Chen,\n\n[refined shorter version]...\n\nPS: We're hosting a free webinar on July 30th...",
  "wordCount": 98,
  "readTimeSeconds": 23
}
```

**LLM System Prompt for Refinement**:
```
You are refining a sales email based on user feedback. You will receive the current email, the refinement instruction, and the original context.

Apply the requested changes while maintaining the overall quality and professionalism of the email. Keep the same general structure unless the instruction specifically asks to change it.

Return JSON with: subject, body, wordCount, readTimeSeconds.
```

---

## 6. Environment & Cloudflare Configuration (`wrangler.toml`)

### 6.1 Non-Secret Variables & Bindings in `wrangler.toml`

All non-secret environment variables and Cloudflare resource bindings must be declared in `wrangler.toml`:

| Variable / Binding | Type | Description | Default / Example Value |
|--------------------|------|-------------|-------------------------|
| `LLM_BASE_URL` | Non-secret env var | Endpoint URL for the LLM API | `https://api.anthropic.com/v1/messages` (Optional) |
| `LLM_MODEL_NAME` | Non-secret env var | Model identifier | `claude-3-5-sonnet-20241022` (Optional) |
| `RATE_LIMIT_MAX` | Non-secret env var | Max generation/refine requests allowed per hour per IP | `15` (Optional) |
| `EMBEDDING_MODEL_NAME` | Non-secret env var | Cloudflare Workers AI embedding model | `@cf/baai/bge-small-en-v1.5` (Optional) |
| `RATE_LIMIT_KV` | KV Binding | Cloudflare KV namespace for IP rate limiting | KV Namespace ID |
| `AI` | Workers AI Binding | Cloudflare Workers AI binding for vector embeddings | `[ai] binding = "AI"` |
| `VECTORIZE_INDEX` | Vectorize Binding | Cloudflare Vectorize index binding for vector database | Index Name: `demo-sales-vectors` |

### 6.2 Secret Configuration (Cloudflare Dashboard)

| Variable | Description | Location |
|----------|-------------|----------|
| `LLM_API_KEY` | Secret API key for the configured LLM provider | Configured manually in Cloudflare Dashboard (Secrets), **NEVER** in `wrangler.toml` |

### 6.3 LLM API Standard & LLM-Agnostic UI

- **API standard in Codebase**: Codebase must use the Anthropic API format (`/v1/messages` request/response structure) when calling the LLM backend endpoint.
- **LLM-Agnostic UI**: The frontend user interface must remain provider-agnostic. Use neutral terms like "AI", "Generate Emails", and "Refine with AI" rather than provider-specific brands (such as Anthropic or Claude).

### 6.4 Example `wrangler.toml`

```toml
name = "demo-sales"
pages_build_output_dir = "dist"

[vars]
LLM_BASE_URL = "https://api.anthropic.com/v1/messages"
LLM_MODEL_NAME = "claude-3-5-sonnet-20241022"
RATE_LIMIT_MAX = "15"
EMBEDDING_MODEL_NAME = "@cf/baai/bge-small-en-v1.5"

[[kv_namespaces]]
binding = "RATE_LIMIT_KV"
id = "<YOUR_KV_NAMESPACE_ID>"

[ai]
binding = "AI"

[[vectorize]]
binding = "VECTORIZE_INDEX"
index_name = "demo-sales-vectors"
```

Note: Both `/api/generate` and `/api/refine` share the same KV rate limit counter (`RATE_LIMIT_KV`). Each generate request costs 1 credit, each refine request costs 1 credit.

---

## 7. Example Pre-fill Data

### Cold Outreach Example
```typescript
export const coldOutreachExample = {
  prospectName: 'Sarah Chen',
  prospectTitle: 'Head of Operations',
  companyName: 'Meridian Logistics',
  industry: 'Manufacturing',
  productService: 'AI-powered workflow automation that eliminates manual data entry between warehouse management and ERP systems',
  valueProposition: 'Reduce order processing time by 70% and eliminate data entry errors across your supply chain',
  desiredAction: 'Book a meeting',
  senderName: 'Alex Johnson'
};
```

### Meeting Follow-up Example
```typescript
export const followUpExample = {
  prospectName: 'David Park',
  companyName: 'Greenfield Consulting',
  meetingSummary: 'Discussed their current challenges with manual client reporting. They spend 15 hours per week compiling reports from multiple data sources. Interested in our automated dashboard solution. CEO is the final decision maker.',
  actionItems: 'Send a tailored proposal by Friday. Include case study from similar consulting firm. Schedule a demo with their analytics team next Tuesday.',
  timeline: 'Decision expected by end of August',
  senderName: 'Alex Johnson'
};
```

### Proposal Cover Email Example
```typescript
export const proposalExample = {
  prospectName: 'Emma Thompson',
  companyName: 'BrightPath Education',
  projectSummary: 'Custom AI-powered student support chatbot integrated with their existing LMS. The chatbot will answer student questions about courses, deadlines, and administrative processes 24/7.',
  keyBenefits: 'Reduce admin support tickets by 60%. Provide instant answers outside office hours. Improve student satisfaction scores.',
  budgetRange: 'GBP 18,000 - 25,000',
  timeline: '10-14 weeks from kickoff',
  senderName: 'Alex Johnson'
};
```

---

## 8. Topbar Component

```
┌──────────────────────────────────────────────────────────────┐
│  [AvailLogic Logo]  Outreach Generator      [availlogic.com →] │
└──────────────────────────────────────────────────────────────┘
```

- Same structure as all demos.
- AvailLogic logo on the left, demo title centered, link to main site on right.

---

## 9. Call-To-Action (CTA) Policy

This demo serves strictly as an interactive solution showcase for clients. Consequently:

- No Call-To-Action (CTA) sections (e.g. consultation booking forms, lead capture banners, or promotional links) are included on the page.
- The interface solely maintains the standard Topbar entry link returning visitors to the main `availlogic.com` website.

---

## 10. Testing Requirements (TDD & Playwright E2E)

Development must strictly adhere to Test-Driven Development (TDD) methodology: writing failing unit/integration/E2E test cases before writing feature implementation code.

### 10.1 Unit & Component Tests
- `exampleData.ts`: Verify all pre-fill example data objects contain complete required fields.
- `ScenarioCard`: Verify active, hover, and selected styles across scenario options.
- `ContextForm`: Verify dynamic field rendering for Cold Outreach, Follow-up, and Proposal scenarios.
- `EmailTab`: Verify correct formatting of subject line, email body, word count, and read time.
- `CopyButton`: Test clipboard copy feedback and fallback behaviors.

### 10.2 Backend Integration Tests
- `/api/generate`: Validate that requests matching the Anthropic API format yield 3 styled versions (Professional, Conversational, Direct).
- `/api/refine`: Validate refinement logic and output updates.
- Rate Limiting: Test KV counter enforcement using `RATE_LIMIT_KV`.

### 10.3 E2E Tests (Playwright Browser Automation)
All E2E scenarios must use Playwright (or browser simulator) to simulate user actions and verify expected site behavior across Desktop, Tablet, and Mobile viewports:

1. **Scenario Selection & Form Interaction**:
   - User selects a scenario card, verifies Step 2 form expands dynamically.
   - User clicks "Fill with Example Data", verifies fields populate accurately.
2. **Email Generation & Tab Switching**:
   - User clicks "Generate Emails", verifies loading state and API response display.
   - User switches between "Professional", "Conversational", and "Direct" tabs, verifying content updates.
3. **Refinement & Copying**:
   - User inputs refinement prompt ("Make it shorter") and submits, verifying refined output replaces active tab.
   - User clicks "Copy", verifying clipboard payload and visual confirmation ("Copied!").
4. **Multi-Viewport & Responsive Interaction Verification**:
   - Execute test suite across simulated Desktop (1280x800), Tablet (768x1024), and Mobile (375x667) viewports.
   - Verify layout responsiveness, touch button usability, and horizontal tab scrolling on mobile.
5. **Rate Limiting & Reset**:
   - Simulate rate limit exhaustion, verifying `RateLimitBanner` displays correctly.
   - User clicks "Start Over", verifying clean state reset back to Step 1.

---

## 11. Deployment

1. Create Cloudflare Pages project.
2. Set custom domain: `sales.availlogic.com`.
3. Add DNS CNAME record.
4. Set environment variables.
5. Bind KV namespace for rate limiting.
6. Deploy via `git push`.

**Build Command**: `npm run build`
**Build Output Directory**: `dist`
**Node.js Version**: 20.x
