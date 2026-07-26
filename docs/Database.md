# Database & Storage Specification: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Subdomain**: `sales.availlogic.com`  
> **Target Audience**: Backend Engineers, DevOps Engineers, Data Privacy Officers  
> **Source Documents**: `docs/PRD.md`, `docs/Vision.md`, `docs/Constraints.md`, `docs/Idea.md`

---

## 1. Persistence Model Overview

**Outreach Generator** is designed as a **Stateless Application Architecture**. 

To strictly enforce business rule **BR-02 (Zero Data Retention)** and maintain zero-friction visitor privacy:
- **No Relational Database**: The application does not use PostgreSQL, MySQL, SQLite, or D1 relational databases.
- **Zero Email / Prompt Storage**: No user inputs, prospect details, sales context, or generated email copy are persisted to server disks or database tables. All generation and refinement pipelines execute purely in ephemeral memory.
- **Edge Storage Bindings**: Persistent storage is strictly limited to infrastructure operations via Cloudflare KV (`RATE_LIMIT_KV`) for IP rate limiting and Cloudflare Vectorize (`demo-sales-vectors`) for optional vector embeddings.

---

## 2. Cloudflare KV Schema Specification (`RATE_LIMIT_KV`)

Cloudflare KV provides distributed key-value storage at the edge to enforce IP-based sliding window rate limiting across `/api/generate` and `/api/refine` endpoints.

### 2.1 Binding Configuration
Declared in `wrangler.toml`:
```toml
[[kv_namespaces]]
binding = "RATE_LIMIT_KV"
id = "<YOUR_KV_NAMESPACE_ID>"
```

### 2.2 Key Pattern & Value Schema (Sliding Window Log)

#### Key Format
```
rate:{client_ip}
```
- `{client_ip}`: Client IP address extracted strictly from `CF-Connecting-IP` header (e.g. `203.0.113.195`).

#### Value Schema
- **Type**: `string` (JSON array of millisecond timestamps).
- **Example Value**: `"[1721970000000, 1721971000000]"` (stores timestamps of requests in the trailing 1-hour window).

#### Cleansing Mechanisms & Lifecycle
- **Array Timestamp Filtering**: Performed on every request via `timestamps.filter(ts => now - ts < 3600000)`. Only records within the last 1 hour (3,600,000 ms) are preserved. This is the primary mechanism for purging expired request logs.
- **`expirationTtl` (Key Recycling)**: `3600` seconds (1 hour). Configured on `RATE_LIMIT_KV.put()` solely to physically delete inactive IP keys from KV storage when an IP stops sending requests.
- **Fail-Open Policy**: If KV reads or writes fail due to network turbulence, requests default to open (allowed) to avoid impacting service availability.

#### Architectural Tradeoffs
1. **Eventual Consistency**: KV writes propagate across Cloudflare edge locations asynchronously (typically within seconds).
2. **Non-Atomic Concurrency**: Parallel requests from the same IP at the exact same millisecond may read stale timestamp arrays.


---

## 3. Cloudflare Vectorize Index Specification (`demo-sales-vectors`)

Cloudflare Vectorize provides vector database indexing for AI embedding search capabilities.

### 3.1 Binding Configuration
Declared in `wrangler.toml`:
```toml
[ai]
binding = "AI"

[[vectorize]]
binding = "VECTORIZE_INDEX"
index_name = "demo-sales-vectors"
```

### 3.2 Index Specifications

| Property | Value / Specification |
|:---|:---|
| **Index Name** | `demo-sales-vectors` |
| **Dimensions** | `768` |
| **Distance Metric** | `cosine` |
| **Embedding Model** | `@cf/baai/bge-small-en-v1.5` (Cloudflare Workers AI) |

### 3.3 Vector Document Metadata Schema

When storing reference sales templates or industry-specific tone embeddings in Vectorize:

```json
{
  "id": "tpl_cold_mfg_001",
  "values": [0.0124, -0.0451, 0.0892, "... 768 float values ..."],
  "metadata": {
    "scenario": "cold-outreach",
    "industry": "Manufacturing",
    "style": "professional",
    "dialect": "en-GB"
  }
}
```

---

## 4. In-Memory Data Models & Types (`src/types/index.ts`)

Below are the authoritative TypeScript interfaces defining all frontend component props, API payloads, context forms, and edge function data contracts.

```typescript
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
 * Response payload from POST /api/generate endpoint.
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
  originalContext: ScenarioContext;
}

/**
 * Response payload from POST /api/refine endpoint.
 */
export type RefineResponse = EmailVersion;

/**
 * Rate limit metadata returned when HTTP 429 occurs.
 */
export interface RateLimitInfo {
  limit: number;
  remaining: number;
  resetAt: number; // Unix epoch timestamp
  message: string;
}
```
