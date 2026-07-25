# Outreach Generator (`sales.availlogic.com`)

An AI-powered sales writing micro-application hosted as a showcase at `sales.availlogic.com`. It empowers B2B sales professionals, account executives, BDMs, and founders to instantly generate 3 parallel, high-quality email draft variations (**Professional**, **Conversational**, **Direct**) across 3 sales touchpoints (**Cold Outreach**, **Post-Meeting Follow-up**, **Proposal Cover Email**) in their prospect's regional English dialect (**British English `en-GB`** or **American English `en-US`**).

---

## 1. Project Background

In modern B2B sales, reps spend 20–30 minutes drafting personalized emails. Traditional bulk email sequences suffer from low response rates (~1–3%) due to recipient fatigue and strict DMARC/DKIM enforcement. Outreach Generator provides a zero-friction, task-specific showcase micro-app that delivers instant personalized email writing value without requiring account creation, SMTP integration, or data retention.

---

## 2. Architecture Overview

- **Frontend**: Single-Page Application (SPA) built with React 18, TypeScript 5, Vite, and Tailwind CSS.
- **Serverless Edge Layer**: Cloudflare Pages & Pages Functions (`functions/api/`).
- **Prompt & Quality Engineering**: Synthesizes full-sentence user inputs into grammatically flawless outreach copy; eliminates double articles, sentence splices, and dangling verbs.
- **Rate Limiting**: Shared IP-based rate limiting via Cloudflare KV (`RATE_LIMIT_KV`), capping requests at 15/hour per IP.
- **Stateless Privacy**: Zero user data retention. Inputs and outputs reside purely in ephemeral memory.
- **LLM Proxy**: Integrates with Anthropic API `/v1/messages` format using `LLM_BASE_URL` and `LLM_API_KEY`.

```
┌─────────────────────────────────────────────────────────────┐
│                 Client Browser (React SPA)                  │
│  - Step 1: Scenario selector (Cold, Follow-up, Proposal)    │
│  - Step 2: Dialect toggle (en-GB / en-US) & Context form    │
│  - Step 3: Multi-tone tabs, Copy, and Inline AI Refine      │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTPS POST /api/*
                               ▼
┌─────────────────────────────────────────────────────────────┐
│          Cloudflare Pages Functions Edge Layer              │
│  - _middleware.ts (Cloudflare KV Rate Limiting)             │
│  - generate.ts (Multi-tone generation, Dialects & Quality)  │
│  - refine.ts (Inline AI prompt refinement & Sanitization)   │
└──────────────────────────────┬──────────────────────────────┘
                               │ Anthropic API Format (/v1/messages)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                    LLM Provider API                         │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Design Principles

- **Pristine Light-Mode Aesthetic**: Pure white (`#FFFFFF`) app background, slate surface panels (`#F8FAFC`), and vibrant Indigo (`#4F46E5`) brand accents.
- **Dual-Font System**: `Inter` for interface structure & labels; `JetBrains Mono` for realistic email compose output.
- **Zero-Friction UX**: Instant 1-click sample data pre-filling and single-click clipboard copying.

---

## 4. Setup & Dependency Instructions

### Prerequisites
- Node.js 20.x or higher
- npm 10.x or higher

### Installation
```bash
npm install
```

---

## 5. Build Instructions

### Typecheck & Production Build
```bash
npm run typecheck
npm run build
```

The output bundle will be generated in `dist/`.

---

## 6. Testing Instructions

### Run Unit & Component Tests (Vitest)
```bash
npm run test
```

### Run End-to-End Tests (Playwright)
```bash
# First time setup for Playwright browsers
npx playwright install --with-deps

# Run E2E test suite across Desktop, Tablet, and Mobile viewports
npm run test:e2e
```

---

## 7. Deployment Instructions

1. **Configure Environment Secrets & Variables**:
   In the Cloudflare Pages Dashboard or via `wrangler`:
   - `LLM_API_KEY` (Secret): Anthropic API Key
   - `LLM_BASE_URL` (Variable): `https://api.anthropic.com`
   - `LLM_MODEL_NAME` (Variable): `claude-3-5-sonnet-20241022`

2. **Cloudflare Pages Routing Configuration (`public/_routes.json`)**:
   The project includes a `public/_routes.json` file configured as follows:
   ```json
   {
     "version": 1,
     "include": [
       "/api/*"
     ],
     "exclude": [
       "/assets/*",
       "/*.*"
     ]
   }
   ```
   This ensures that **only** `/api/*` API requests trigger Cloudflare Pages Functions (`functions/` directory), while all static assets (JavaScript, CSS, images) are served directly via Cloudflare CDN without being intercepted by Functions (preventing `text/html` MIME type errors on module scripts).

3. **Iframe Integration & Auto-Height Communication**:
   When embedded as an iframe into `availlogic.com`, the app uses the `useIframeAutoHeight` hook (`src/hooks/useIframeAutoHeight.ts`) to dynamically calculate page height (observing window resize and DOM mutations via `ResizeObserver`) and transmit height updates to the parent frame using `window.parent.postMessage({ type: 'AVAILLOGIC_DEMO_RESIZE', height }, '*')`.

4. **Deploy via Wrangler CLI**:
   ```bash
   npx wrangler pages deploy dist --project-name=demo-sales
   ```

---

## 8. Usage Examples

### UI Walkthrough
1. **Step 1**: Select a sales scenario card (e.g. **Cold Outreach**).
2. **Step 2**: Select target dialect (**British English `en-GB`** or **American English `en-US`**), click **"Fill with Example Data"** (or enter custom context), and click **"Generate Emails →"**.
3. **Step 3**: Switch between **Professional**, **Conversational**, and **Direct** tabs. Click **"Copy"** to copy subject + body to system clipboard, or click **"Refine with AI"** to tweak email length, tone, or specific details.
