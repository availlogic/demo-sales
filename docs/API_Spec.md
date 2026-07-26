# API Specification Documentation: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Subdomain**: `sales.availlogic.com`  
> **Target Audience**: Backend Engineers, Frontend Engineers, QA Engineers  
> **Source Documents**: `docs/PRD.md`, `docs/Vision.md`, `docs/Constraints.md`, `docs/Idea.md`

---

## 1. Overview & General Standards

The **Outreach Generator** serverless API consists of lightweight edge functions hosted on Cloudflare Pages Functions (`functions/api/`). All API endpoints are RESTful over HTTPS and process JSON request and response payloads.

### 1.1 Base URL
- Production: `https://sales.availlogic.com/api`
- Development: `http://localhost:8788/api` (via `wrangler pages dev`)

### 1.2 Headers & Content-Type
- Request `Content-Type`: `application/json`
- Response `Content-Type`: `application/json`

### 1.3 Rate Limiting Response Headers
All `/api/*` endpoints include standard rate limiting headers managed by `functions/api/_middleware.ts`:
- `X-RateLimit-Limit`: `15` (Maximum allowed requests per IP per hour)
- `X-RateLimit-Remaining`: Remaining request quota for current window
- `X-RateLimit-Reset`: Unix epoch timestamp (seconds) when current window resets

### 1.4 Error Response Standard
All error responses adhere to a consistent JSON error structure:
```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "You have reached the maximum allowed email generations (15/hour) for this demo session.",
    "resetAt": 1784980800
  }
}
```

---

## 2. API Endpoints Specification

### 2.1 `POST /api/generate`

Generates 3 parallel email draft variations (**Professional**, **Conversational**, and **Direct**) based on chosen sales scenario, prospect context, and selected English dialect.

#### Request Headers
```http
POST /api/generate HTTP/1.1
Host: sales.availlogic.com
Content-Type: application/json
```

#### Request Payload Schema

```json
{
  "scenario": "cold-outreach",
  "dialect": "en-GB",
  "context": {
    "prospectName": "Sarah Chen",
    "prospectTitle": "Head of Operations",
    "companyName": "Meridian Logistics",
    "industry": "Manufacturing",
    "productService": "AI-powered workflow automation that eliminates manual data entry between warehouse management and ERP systems",
    "valueProposition": "Reduce order processing time by 70% and eliminate data entry errors across your supply chain",
    "desiredAction": "Book a meeting",
    "senderName": "Alex Johnson"
  }
}
```

##### Field Specifications

| Field | Type | Required | Allowed Values / Constraints | Description |
|:---|:---|:---|:---|:---|
| `scenario` | `string` | Yes | `"cold-outreach"`, `"meeting-followup"`, `"proposal-cover"` | The selected sales communication scenario. |
| `dialect` | `string` | Yes | `"en-GB"`, `"en-US"` | Regional English dialect directive (`en-GB`: British English, `en-US`: American English). Defaults to `en-GB`. |
| `context` | `object` | Yes | See scenario context schemas below | Scenario-specific input fields. |

##### Context Payload Schemas by Scenario

###### Scenario A: `cold-outreach`
- `prospectName` (`string`, Required, max 100 chars)
- `prospectTitle` (`string`, Optional, max 100 chars)
- `companyName` (`string`, Required, max 100 chars)
- `industry` (`string`, Required, Enum: `"Technology"`, `"Healthcare"`, `"Finance"`, `"Retail"`, `"Manufacturing"`, `"Professional Services"`, `"Other"`)
- `productService` (`string`, Required, max 300 chars)
- `valueProposition` (`string`, Optional, max 200 chars)
- `desiredAction` (`string`, Required, Enum: `"Book a meeting"`, `"Start a free trial"`, `"View a demo"`, `"Request a proposal"`)
- `senderName` (`string`, Required, max 100 chars)

###### Scenario B: `meeting-followup`
- `prospectName` (`string`, Required, max 100 chars)
- `companyName` (`string`, Required, max 100 chars)
- `meetingSummary` (`string`, Required, max 500 chars)
- `actionItems` (`string`, Required, max 300 chars)
- `timeline` (`string`, Optional, max 150 chars)
- `senderName` (`string`, Required, max 100 chars)

###### Scenario C: `proposal-cover`
- `prospectName` (`string`, Required, max 100 chars)
- `companyName` (`string`, Required, max 100 chars)
- `projectSummary` (`string`, Required, max 400 chars)
- `keyBenefits` (`string`, Optional, max 300 chars)
- `budgetRange` (`string`, Optional, max 100 chars)
- `timeline` (`string`, Optional, max 100 chars)
- `senderName` (`string`, Required, max 100 chars)

---

#### Response Payload (200 OK)

```json
{
  "versions": [
    {
      "style": "professional",
      "subject": "Streamlining Operations at Meridian Logistics",
      "body": "Dear Ms. Chen,\n\nI noticed that Meridian Logistics has been expanding its operations within the manufacturing sector. Managing seamless order processing between warehouse systems and ERPs often introduces operational bottlenecks.\n\nOur AI-powered workflow automation eliminates manual data entry, reducing processing times by up to 70% while eliminating costly supply chain errors.\n\nWould you be open to a brief 15-minute introductory call next Tuesday to discuss how we can optimise Meridian's supply chain workflows?\n\nBest regards,\n\nAlex Johnson",
      "wordCount": 78,
      "readTimeSeconds": 19
    },
    {
      "style": "conversational",
      "subject": "Quick thought on Meridian's operations",
      "body": "Hi Sarah,\n\nHope your week is going well!\n\nI was looking into Meridian Logistics recently and wanted to reach out. We've built an AI workflow automation tool specifically designed for manufacturing teams to get rid of manual data entry between warehouse and ERP platforms.\n\nFirms using our platform typically see a 70% reduction in processing times.\n\nDo you have 10 minutes for a quick chat next week?\n\nCheers,\n\nAlex Johnson",
      "wordCount": 71,
      "readTimeSeconds": 17
    },
    {
      "style": "direct",
      "subject": "70% faster order processing for Meridian",
      "body": "Sarah,\n\nManual data entry between warehouse management and ERP systems slows down supply chain execution and introduces errors.\n\nOur AI workflow automation cuts order processing time by 70% and completely eliminates entry mistakes.\n\nAre you available for a 10-minute call this Thursday to see a quick demo?\n\nBest,\n\nAlex Johnson",
      "wordCount": 51,
      "readTimeSeconds": 12
    }
  ]
}
```

---

### 2.2 `POST /api/refine`

Applies inline prompt-driven adjustments to an existing email draft version without losing the original scenario context or dialect settings.

#### Request Headers
```http
POST /api/refine HTTP/1.1
Host: sales.availlogic.com
Content-Type: application/json
```

#### Request Payload Schema

```json
{
  "currentEmail": {
    "subject": "Streamlining Operations at Meridian Logistics",
    "body": "Dear Ms. Chen,\n\nI noticed that Meridian Logistics..."
  },
  "refinementInstruction": "Make it shorter and add a P.S. about our upcoming webinar on Thursday",
  "style": "professional",
  "dialect": "en-GB",
  "originalContext": {
    "prospectName": "Sarah Chen",
    "companyName": "Meridian Logistics",
    "senderName": "Alex Johnson"
  }
}
```

##### Field Specifications

| Field | Type | Required | Description |
|:---|:---|:---|:---|
| `currentEmail` | `object` | Yes | Contains current `subject` (`string`) and `body` (`string`). |
| `refinementInstruction` | `string` | Yes | Custom user prompt instruction (max 300 chars). |
| `style` | `string` | Yes | Target tone style (`"professional"`, `"conversational"`, `"direct"`). |
| `dialect` | `string` | Yes | Regional dialect directive (`"en-GB"` or `"en-US"`). |
| `originalContext` | `object` | Yes | Original scenario context map. |

---

#### Response Payload (200 OK)

```json
{
  "style": "professional",
  "subject": "Streamlining Operations at Meridian Logistics",
  "body": "Dear Ms. Chen,\n\nOur AI-powered workflow automation eliminates manual data entry between warehouse management and ERP systems, reducing order processing time by 70%.\n\nWould you be open to a 15-minute call next week to explore how this applies to Meridian Logistics?\n\nBest regards,\n\nAlex Johnson\n\nP.S. We are hosting a live webinar this Thursday on supply chain automation. Let me know if you would like me to save you a spot.",
  "wordCount": 76,
  "readTimeSeconds": 18
}
```

---

## 3. HTTP Status Codes & Error Definitions

| Status Code | Error Code | Description / Trigger Condition |
|:---|:---|:---|
| **200 OK** | N/A | Successful generation or refinement. Returns requested data payload. |
| **400 Bad Request** | `INVALID_PAYLOAD` | Missing required fields, invalid scenario type, or character limit exceeded. |
| **429 Too Many Requests**| `RATE_LIMIT_EXCEEDED` | Client IP has made > 15 requests within the current 1-hour window. |
| **500 Internal Server Error** | `SERVER_ERROR` | Edge function runtime error or unexpected LLM response parsing failure. |
| **502 Bad Gateway** | `LLM_API_ERROR` | Upstream LLM provider API failure, timeout, or invalid HTTP status response. |

---

## 4. Internal Edge-to-LLM Proxy Contract (Anthropic `/v1/messages` API)

Cloudflare Pages Functions proxy requests to the configured LLM API endpoint (`LLM_BASE_URL`) using the standard Anthropic `/v1/messages` format.

### 4.1 Generation System Prompt (`functions/api/generate.ts`)

```
You are an expert B2B sales copywriter. Your task is to generate 3 distinct sales email variations based on the provided scenario and context.

DIALECT INSTRUCTION:
You MUST write all email subjects and bodies using strict {DIALECT_NAME} ({DIALECT_CODE}) spelling, vocabulary, and grammar conventions.
- For en-GB (British English): Use -ise endings (e.g. personalised, optimise, organise), -re endings (e.g. centre), -our endings (e.g. behaviour), and British phrasing.
- For en-US (American English): Use -ize endings (e.g. personalized, optimize, organize), -er endings (e.g. center), -or endings (e.g. behavior), and American phrasing.

REQUIRED VARIATIONS:
Generate exactly 3 versions:
1. "professional": Formal, structured, detailed. Uses formal salutations and clear calls-to-action.
2. "conversational": Warm, friendly, collaborative tone. Uses first names and relatable phrasing.
3. "direct": Concise, punchy, action-oriented. No filler words, 3-4 short paragraphs.

RULES:
- Cold Outreach < 150 words; Follow-up < 120 words; Proposal Cover < 180 words.
- Never use spam trigger words (guaranteed, act now, free money, 100%).
- Output strictly valid JSON matching this structure:
{
  "versions": [
    { "style": "professional", "subject": "...", "body": "..." },
    { "style": "conversational", "subject": "...", "body": "..." },
    { "style": "direct", "subject": "...", "body": "..." }
  ]
}
```

### 4.2 Refinement System Prompt (`functions/api/refine.ts`)

```
You are an expert B2B sales copywriter refining an existing sales email.

DIALECT INSTRUCTION:
Strictly adhere to {DIALECT_NAME} ({DIALECT_CODE}) spelling and vocabulary.

USER REFINEMENT INSTRUCTION:
{refinementInstruction}

Apply the refinement instruction to the provided subject line and body while maintaining the core context and tone style ({style}).

Output strictly valid JSON matching this structure:
{
  "style": "{style}",
  "subject": "...",
  "body": "..."
}
```

---

## 5. Rate Limiting Middleware Specification (`functions/api/_middleware.ts`)

- **KV Namespace**: `RATE_LIMIT_KV`
- **Key Schema**: `rate:{client_ip}`
- **Window**: 1-hour sliding window log (3,600,000 ms)
- **Limit**: Configured via `RATE_LIMIT_MAX` (default 10, combined `/api/generate` and `/api/refine`)

```typescript
// Pseudocode for _middleware.ts logic (Sliding Window Log)
export async function onRequest(context) {
  const { request, env, next } = context;
  const ip = request.headers.get('CF-Connecting-IP') || '127.0.0.1';
  const key = `rate:${ip}`;
  const now = Date.now();
  const WINDOW_MS = 60 * 60 * 1000;
  const limitMax = parseInt(env.RATE_LIMIT_MAX || '10', 10);

  const raw = await env.RATE_LIMIT_KV.get(key);
  let timestamps = raw ? JSON.parse(raw) : [];

  // Core cleanup: Filter out timestamps older than 1 hour (WINDOW_MS)
  timestamps = timestamps.filter(ts => now - ts < WINDOW_MS);

  if (timestamps.length >= limitMax) {
    const oldestTs = timestamps[0];
    const retryAfter = Math.ceil((WINDOW_MS - (now - oldestTs)) / 1000);
    const resetAt = Math.floor((oldestTs + WINDOW_MS) / 1000);

    return new Response(
      JSON.stringify({
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message: `You have reached the maximum allowed generations (${limitMax}/hour) for this demo session.`,
          resetAt,
        }
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(retryAfter),
          'X-RateLimit-Limit': String(limitMax),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(resetAt),
        }
      }
    );
  }

  timestamps.push(now);
  await env.RATE_LIMIT_KV.put(key, JSON.stringify(timestamps), { expirationTtl: 3600 });

  const response = await next();
  response.headers.set('X-RateLimit-Limit', String(limitMax));
  response.headers.set('X-RateLimit-Remaining', String(limitMax - timestamps.length));
  return response;
}
```

