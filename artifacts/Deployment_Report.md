# Deployment Report: Outreach Generator (`sales.availlogic.com`)

## 1. Project Overview

- **Application Name**: Outreach Generator
- **Target Domain**: `sales.availlogic.com`
- **Hosting Environment**: Cloudflare Pages & Cloudflare Pages Functions (`functions/api/`)
- **Rate Limit Storage**: Cloudflare KV Namespace (`RATE_LIMIT_KV`)
- **Vector Search Binding**: Cloudflare Vectorize (`demo-sales-vectors`)

---

## 2. Environment Requirements

- Node.js 20.x runtime environment
- Cloudflare Pages account with Pages Functions enabled
- Cloudflare KV namespace binding (`RATE_LIMIT_KV`)

---

## 3. Environment Variables & Secrets

### Non-Secret Variables (`wrangler.toml`)
- `LLM_BASE_URL`: `https://api.anthropic.com`
- `LLM_MODEL_NAME`: `claude-3-5-sonnet-20241022`
- `RATE_LIMIT_MAX`: `15`

### Secrets (Configured via Cloudflare Dashboard / Wrangler Secrets)
- `LLM_API_KEY`: Anthropic API Key (`sk-ant-api...`)

---

## 4. Local Development & Preview Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Local Vite Dev Server**:
   ```bash
   npm run dev
   ```
   Access at `http://localhost:5173`.

3. **Run Local Cloudflare Pages & Functions Preview**:
   ```bash
   npm run build
   npm run preview
   ```
   Access at `http://localhost:8788`.

---

## 5. Build Instructions

To generate the static bundle and check types:
```bash
npm run typecheck
npm run build
```
Output assets will be placed in `dist/`.

---

## 6. Production Deployment Steps

1. **Deploy to Cloudflare Pages via Wrangler**:
   ```bash
   npx wrangler pages deploy dist --project-name=demo-sales
   ```

2. **Configure Custom Subdomain**:
   In Cloudflare Pages Dashboard -> Custom Domains -> Add `sales.availlogic.com`.

3. **Verify Edge Function Rate Limiting**:
   Verify that headers `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset` are present on `/api/generate` and `/api/refine` requests.

---

## 7. Rollback Procedures

If a deployment failure occurs:
1. Open Cloudflare Dashboard -> Pages -> `demo-sales` -> Deployments.
2. Select the previous green deployment release tag.
3. Click **"Rollback to this deployment"**.

---

## 8. Logging & Observability Recommendations

- Enable Cloudflare Pages Real-Time Logs (`wrangler pages deployment tail`).
- Monitor HTTP 429 rate limit triggers in Cloudflare KV Analytics.
- Monitor Anthropic API latency and token consumption metrics.
