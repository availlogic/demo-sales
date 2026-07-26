# System Architecture Documentation: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Subdomain**: `sales.availlogic.com`  
> **Target Audience**: Software Engineers, Technical Lead, QA Engineers, DevOps Engineers  
> **Source Documents**: `docs/PRD.md`, `docs/Vision.md`, `docs/Constraints.md`, `docs/Idea.md`

---

## 1. System Overview

**Outreach Generator** is an AI-powered B2B sales email drafting application hosted at `sales.availlogic.com`. The application empowers sales professionals, account executives, business development managers, and founders to instantly generate 3 parallel, high-quality email draft variations (**Professional**, **Conversational**, and **Direct**) tailored to 3 key sales touchpoints (**Cold Outreach**, **Post-Meeting Follow-up**, **Proposal Cover Email**) in their target prospect's regional dialect (**British English `en-GB`** or **American English `en-US`**).

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│                                CLIENT BROWSER (SPA)                                      │
│                                                                                          │
│  ┌──────────────┐   ┌───────────────────────────┐   ┌────────────────────────────────┐  │
│  │ Topbar /     │   │ ContextForm (Dialect,     │   │ ResultsPanel (3 Tabs,          │  │
│  │ IntroBanner  │   │ Scenario Forms, Pre-fill) │   │ JetBrains Mono, Copy, Refine)  │  │
│  └──────────────┘   └─────────────┬─────────────┘   └───────────────▲────────────────┘  │
└───────────────────────────────────┼─────────────────────────────────┼────────────────────┘
                                    │ HTTPS POST Payload              │ JSON Response
                                    ▼                                 │
┌─────────────────────────────────────────────────────────────────────┴────────────────────┐
│                             CLOUDFLARE PAGES EDGE LAYER                                  │
│                                                                                          │
│  ┌────────────────────────────────────────────────────────────────────────────────────┐  │
│  │ functions/api/_middleware.ts                                                       │  │
│  │  - Extracts Client IP (CF-Connecting-IP)                                           │  │
│  │  - Intercepts /api/* requests & queries RATE_LIMIT_KV                              │  │
│  │  - Enforces max 15 requests/hour -> Returns HTTP 429 RateLimitBanner if exhausted  │  │
│  └──────────────────────────────────┬─────────────────────────────────────────────────┘  │
│                                     │                                                    │
│               ┌─────────────────────┴─────────────────────┐                              │
│               ▼                                           ▼                              │
│  ┌───────────────────────────┐               ┌───────────────────────────┐               │
│  │ functions/api/generate.ts │               │ functions/api/refine.ts   │               │
│  │  - Validates context      │               │  - Validates current email│               │
│  │  - Formats 3-tone prompt  │               │  - Formats refine prompt  │               │
│  │  - Applies en-GB / en-US  │               │  - Preserves dialect flag │               │
│  └────────────┬──────────────┘               └────────────┬──────────────┘               │
└───────────────┼───────────────────────────────────────────┼──────────────────────────────┘
                │                                           │
                │ Anthropic API Standard (/v1/messages)     │
                ▼                                           ▼
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│                        LLM PROVIDER BACKEND (API / EDGE SERVICES)                        │
│                                                                                          │
│  - LLM API Endpoint (Configured via LLM_BASE_URL & LLM_API_KEY)                           │
│  - Cloudflare Workers AI (`AI` binding: @cf/baai/bge-small-en-v1.5)                       │
│  - Cloudflare Vectorize Index (`VECTORIZE_INDEX` binding: demo-sales-vectors)             │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

### Key Architectural Principles
1. **Stateless Edge Computing**: All client interactions execute directly on Cloudflare Pages and Pages Functions (`functions/api/`). User prompts, inputs, and generated copy reside strictly in client/edge ephemeral memory during generation and are never written to disk or relational databases.
2. **Provider-Agnostic UI**: The frontend presents vendor-neutral AI terminology ("AI", "Generate Emails", "Refine with AI") while the serverless edge proxies requests using the standard Anthropic `/v1/messages` JSON payload structure.
3. **Dual Dialect Support**: Built-in toggle for **British English** (`en-GB`, default) and **American English** (`en-US`) propagates through all frontend states and LLM system prompts.
4. **Resilient Rate Limiting**: Shared IP-based rate limiting via Cloudflare KV namespace (`RATE_LIMIT_KV`), capping requests to 15 generations/refinements per hour per IP.

---

## 2. Module Decomposition & Responsibilities

The application is structured cleanly into independent modular layers with explicit responsibilities and low coupling.

```
src/
├── components/
│   ├── Topbar.tsx              # Application header, logo, and site link
│   ├── IntroBanner.tsx         # Showcase introduction banner
│   ├── StepIndicator.tsx       # 1-2-3 visual progress stepper
│   ├── ScenarioSelector.tsx    # Step 1: Scenario selection container
│   ├── ScenarioCard.tsx        # Individual scenario card UI button
│   ├── ContextForm.tsx         # Step 2: Main form controller & dialect selector
│   ├── ColdOutreachForm.tsx    # Sub-form: Cold outreach context fields
│   ├── FollowUpForm.tsx        # Sub-form: Post-meeting follow-up fields
│   ├── ProposalForm.tsx        # Sub-form: Proposal cover email fields
│   ├── ResultsPanel.tsx        # Step 3: Tabbed results container & active view
│   ├── EmailTab.tsx            # Formatted email output card (JetBrains Mono)
│   ├── RefineInput.tsx         # Inline AI prompt input & quick chips
│   ├── CopyButton.tsx          # Single-click clipboard copy with feedback
│   └── RateLimitBanner.tsx     # HTTP 429 rate limit error state display
├── data/
│   └── exampleData.ts          # Realistic sample data pre-fills
├── types/
│   └── index.ts                # Application TypeScript type definitions
└── utils/
    └── api.ts                  # Client fetch wrapper & error handler

functions/api/
├── _middleware.ts              # IP extraction & Cloudflare KV rate limiting
├── generate.ts                 # Multi-tone email generation function
└── refine.ts                   # Prompt-driven inline refinement function
```

### 2.1 Frontend Components (`src/components/`)

| Component | Responsibility | Inputs / Props | Outputs / Events |
|:---|:---|:---|:---|
| **`Topbar`** | Renders AvailLogic branding, app title, and external return link. | None | Link navigation to `availlogic.com` |
| **`IntroBanner`** | Displays introductory headline and value proposition. | None | Static visual display |
| **`StepIndicator`** | Renders 1-2-3 progress bar with active/completed/dimmed states. | `currentStep: 1 \| 2 \| 3` | Visual step update |
| **`ScenarioSelector`** | Step 1 container rendering 3 scenario option cards. | `selectedScenario: ScenarioType \| null`, `onSelect: (scenario: ScenarioType) => void` | Triggers scenario change event |
| **`ScenarioCard`** | Clickable scenario card button with icon, title, and subtitle. | `id: ScenarioType`, `icon`, `title`, `subtitle`, `isSelected`, `onClick` | Triggers `onClick` |
| **`ContextForm`** | Step 2 container managing dialect toggle, sample pre-fill, validation, and submission. | `scenario: ScenarioType`, `onSubmit: (data: GenerateRequest) => void`, `isLoading: boolean` | Dispatches validated `GenerateRequest` payload |
| **`ColdOutreachForm`** | Renders specific input fields for cold outreach. | `data`, `onChange`, `errors` | Emits field updates |
| **`FollowUpForm`** | Renders specific input fields for post-meeting follow-up. | `data`, `onChange`, `errors` | Emits field updates |
| **`ProposalForm`** | Renders specific input fields for proposal cover email. | `data`, `onChange`, `errors` | Emits field updates |
| **`ResultsPanel`** | Step 3 container holding Professional, Conversational, and Direct tabs. | `versions: EmailVersion[] \| null`, `activeStyle: ToneStyle`, `onStyleChange`, `onRefine`, `isLoading` | Handles tab switches & refinement dispatches |
| **`EmailTab`** | Displays subject, body (in JetBrains Mono), word count, and read time metadata. | `version: EmailVersion` | Rendered email draft UI |
| **`RefineInput`** | Displays expandable prompt input with quick example instruction chips. | `onSubmit: (instruction: string) => void`, `isSubmitting: boolean` | Submits refinement prompt string |
| **`CopyButton`** | Single-click clipboard copy button with 2-second visual confirmation ("Copied!"). | `textToCopy: string` | Copies subject + body to system clipboard |
| **`RateLimitBanner`** | Renders user-friendly HTTP 429 rate limit notice. | `rateLimitInfo: RateLimitInfo` | Displays reset time & support notice |

### 2.2 Serverless Edge Functions (`functions/api/`)

| Edge Module | Responsibility | Key Interactions |
|:---|:---|:---|
| **`_middleware.ts`** | Intercepts requests to `/api/*`. Extracts `CF-Connecting-IP`, reads `RATE_LIMIT_KV`, enforces 1-hour sliding window log rate limit, updates timestamp array, returns HTTP 429 & `Retry-After` on limit exhaustion. | Cloudflare KV (`RATE_LIMIT_KV`) |
| **`generate.ts`** | Validates scenario payload, constructs multi-tone Anthropic `/v1/messages` system prompt with `dialect` directives, proxies to LLM provider API, parses & calculates metadata. | `LLM_BASE_URL`, `LLM_API_KEY` |
| **`refine.ts`** | Receives active email draft, refinement instruction, style, and `dialect`. Constructs refinement prompt, calls LLM, updates email tab contents. | `LLM_BASE_URL`, `LLM_API_KEY` |

---

## 3. Data Flow Architecture

### 3.1 Email Generation Sequence (`POST /api/generate`)

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as React Client SPA
    participant MW as _middleware.ts
    participant KV as Cloudflare KV (RATE_LIMIT_KV)
    participant Edge as functions/api/generate.ts
    participant LLM as LLM Provider API

    User->>UI: Select Scenario & Dialect (e.g. en-GB)
    User->>UI: Click "Fill with Example Data" or Enter Details
    User->>UI: Click "Generate Emails →"
    UI->>UI: Set isLoading = true, Display Loading Spinner
    UI->>MW: POST /api/generate { scenario, dialect, context }
    MW->>KV: GET rate:{client_ip}
    MW->>MW: Filter timestamps (now - ts < 1h)
    alt Limit Exhausted (valid timestamps >= RATE_LIMIT_MAX)
        MW-->>UI: Return HTTP 429 { error: "Rate limit exceeded", resetAt } + Retry-After
        UI->>UI: Display RateLimitBanner component
    else Limit Available (valid timestamps < RATE_LIMIT_MAX)
        MW->>KV: PUT rate:{client_ip} [timestamps + now] (TTL 3600s)
        MW->>Edge: Forward Request Payload
        Edge->>Edge: Construct System Prompt with en-GB/en-US Rules
        Edge->>LLM: POST /v1/messages { system, messages, max_tokens }
        LLM-->>Edge: Return 200 OK { content: [JSON text] }
        Edge->>Edge: Parse JSON, calculate wordCount & readTimeSeconds
        Edge-->>UI: Return 200 OK { versions: [Professional, Conversational, Direct] }
        UI->>UI: Render Step 3 ResultsPanel with Active Professional Tab
    end
```

### 3.2 Inline Email Refinement Sequence (`POST /api/refine`)

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as React Client SPA
    participant MW as _middleware.ts
    participant KV as Cloudflare KV (RATE_LIMIT_KV)
    participant Edge as functions/api/refine.ts
    participant LLM as LLM Provider API

    User->>UI: Click "Refine with AI" on Active Tab
    User->>UI: Type instruction (e.g., "Make it shorter") or click quick chip
    User->>UI: Click "Apply Refinement"
    UI->>UI: Set isRefining = true
    UI->>MW: POST /api/refine { currentEmail, refinementInstruction, style, dialect, originalContext }
    MW->>KV: GET rate:{client_ip}
    MW->>MW: Filter timestamps (now - ts < 1h)
    alt Limit Available (valid timestamps < RATE_LIMIT_MAX)
        MW->>KV: PUT rate:{client_ip} [timestamps + now]
        MW->>Edge: Forward Refinement Payload
        Edge->>Edge: Format Refinement Prompt maintaining Dialect
        Edge->>LLM: POST /v1/messages { system, messages }
        LLM-->>Edge: Return 200 OK { refined JSON }
        Edge-->>UI: Return 200 OK { style, subject, body, wordCount, readTimeSeconds }
        UI->>UI: Update Active Tab Content with Refined Copy
    end
```

---

## 4. Authentication, Authorization & Security

### 4.1 Stateless Privacy & Zero Retention
- **No User Accounts / Sessions**: The application operates without authentication middleware, JWT tokens, cookies, or user sessions.
- **Zero Data Retention**: No prospect names, company details, meeting notes, or generated email copy are persisted on disk or in database tables. All processing occurs statelessly in Cloudflare edge memory.

### 4.2 Secret Management & Non-Secret Configuration
- **Secrets**: `LLM_API_KEY` is strictly managed as a Cloudflare Dashboard Secret. It is injected into Pages Functions environment bindings at runtime and is **NEVER** stored in repository code or `wrangler.toml`.
- **Non-Secrets**: Declared transparently in `wrangler.toml`:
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

### 4.3 Input Validation & Defense-in-Depth
- **Field Character Limits**:
  - Cold Outreach: `productService` (max 300 chars), `valueProposition` (max 200 chars).
  - Follow-up: `meetingSummary` (max 500 chars), `actionItems` (max 300 chars).
  - Proposal: `projectSummary` (max 400 chars), `keyBenefits` (max 300 chars).
- **CORS & Origin Control**: `/api/*` endpoints restrict allowed origins to `sales.availlogic.com` and local development origins (`http://localhost:*`).
- **Prompt Injection Defense**: Input text is sanitized by stripping explicit system directive tokens prior to embedding into LLM message templates.

---

## 5. Scalability, Reliability & Performance

### 5.1 Performance Targets
- **Edge TTFB**: < 50ms for initial static asset serving via Cloudflare Pages global CDN.
- **Generation Completion**: Total request roundtrip < 5 seconds for 95% of generation calls.
- **Client Bundle Size**: Total initial JS bundle < 120KB gzipped.

### 5.2 Fault Tolerance & Graceful Error Handling
- **Rate Limit Handling**: HTTP 429 returns structured error metadata (`rateLimitInfo`) rendering a clean `RateLimitBanner` instead of generic browser crashes.
- **LLM Outage / Network Failures**: Catch-all try/catch blocks return HTTP 502/500 JSON responses displaying a user-friendly toast error: *"Generation failed. Please try again."*

---

## 6. Testing Architecture (TDD & E2E)

### 6.1 Unit & Component Testing (Vitest & React Testing Library)
Strict TDD requires writing failing unit tests before implementing feature code.

- `src/data/exampleData.test.ts`: Validates pre-fill sample payloads for Cold Outreach, Follow-up, and Proposal scenarios.
- `src/components/ContextForm.test.tsx`: Tests scenario switching, required field validation errors, and `en-GB`/`en-US` dialect toggle updates.
- `src/components/CopyButton.test.tsx`: Verifies clipboard copy API execution and 2-second visual feedback label toggle.
- `functions/api/generate.test.ts`: Mocks LLM responses to verify parsing of Professional, Conversational, and Direct versions.
- `functions/api/_middleware.test.ts`: Mocks Cloudflare KV bindings to verify rate limit counter increments and HTTP 429 triggering.

### 6.2 E2E Browser Testing Matrix (Playwright)
Playwright tests simulate real user workflows across 3 distinct viewport profiles:

| Viewport Category | Resolution | Test Coverage |
|:---|:---|:---|
| **Desktop** | `1280 x 800` | Full stepped flow, scenario card hovering, multi-column form, horizontal tab navigation, copy button feedback. |
| **Tablet** | `768 x 1024` | Touch controls, dynamic padding adjustments, form input readability. |
| **Mobile** | `375 x 667` | Stacked card touch targets, scrollable horizontal tab bar, full-width copy/refine action buttons. |
