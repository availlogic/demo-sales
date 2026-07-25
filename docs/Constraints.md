# Project Constraints

## 1. Technology Constraints

- **LLM API Standard**: Backend endpoints must interact with the LLM provider using the Anthropic API format (`/v1/messages` request/response structure).
- **LLM-Agnostic UI**: The frontend user interface must remain provider-agnostic, using neutral AI terminology (e.g., "AI", "Generate Emails", "Refine with AI") without vendor-specific branding.
- **Frontend Stack**: Single Page Application with TypeScript and modern UI practices.
- **Styling**: Light mode only design system. Color palette based on white (#FFFFFF), slate panels (#F8FAFC), indigo primary accents (#4F46E5), and monospace font (JetBrains Mono) for email output.

---

## 2. Platform Constraints

- **Multi-Device Responsiveness**: Must render seamlessly across:
  - Desktop (>= 1024px): Multi-column layout with hover states and rich interactive elements.
  - Tablet (768px - 1023px): Adaptive layout with touch-friendly spacing and controls.
  - Mobile (< 768px): Stacked step-by-step layout with full-width touch targets and scrollable horizontal tabs.

---

## 3. Infrastructure Constraints

- **Hosting & Compute**: Cloudflare Pages for static frontend hosting and Cloudflare Pages Functions (`functions/api/`) for serverless API endpoints.
- **Rate Limiting**: Cloudflare KV (`RATE_LIMIT_KV` binding) used to enforce IP-based rate limiting across `/api/generate` and `/api/refine` endpoints (e.g. max 15 requests per hour).
- **AI & Vector Integration**: Cloudflare Workers AI (`AI` binding) for embeddings (`@cf/baai/bge-small-en-v1.5`) and Cloudflare Vectorize (`VECTORIZE_INDEX` binding: `demo-sales-vectors`).

---

## 4. Security Constraints

- **Secret Management**: API keys (such as `LLM_API_KEY`) must strictly be configured as secret environment variables in the Cloudflare Dashboard and **NEVER** committed to repository code or `wrangler.toml`.
- **Non-Secret Configuration**: Non-sensitive settings (`LLM_BASE_URL`, `LLM_MODEL_NAME`, `RATE_LIMIT_MAX`, `EMBEDDING_MODEL_NAME`, KV & Vectorize bindings) declared in `wrangler.toml`.

---

## 5. Performance Constraints

- **Low-Latency Generation**: Email generation and refinement operations must return responsive loading states and fast completion times.
- **Client-Side Optimization**: Clean asset bundling and lightweight component rendering across all target devices.

---

## 6. Deployment Constraints

- **Subdomain**: Target deployment at `sales.availlogic.com`.
- **Build Configuration**:
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Runtime Environment: Node.js 20.x

---

## 7. Coding & Quality Constraints

- **Test-Driven Development (TDD)**: All development must follow mandatory TDD methodology (writing failing unit, integration, and E2E tests before implementation code).
- **End-to-End Testing**: Playwright E2E test suite required for validating scenario selections, form submissions, tab switching, refinement, clipboard copying, rate limit handling, and responsive viewports (Desktop, Tablet, Mobile).
- **Localization & Copywriting**: Generated email copy must follow British English spelling and formatting conventions.

---

## 8. Explicit Non-Goals

- **No Email Sending Capability**: Will not send actual emails or integrate with mail servers.
- **No User Management**: No user registration, authentication, login sessions, or saved data storage.
- **No Call-To-Action Banners**: Strictly showcase interface with no lead capture forms or consultation booking CTA sections, keeping only the standard topbar navigation back to `availlogic.com`.
