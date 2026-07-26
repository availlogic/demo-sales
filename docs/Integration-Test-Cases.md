# Integration Test Cases Specification: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Subdomain**: `sales.availlogic.com`  
> **Target Audience**: QA Engineers, Backend Engineers, DevOps Engineers, TDD Coding Agents  
> **Source Documents**: `docs/PRD.md`, `docs/Architecture.md`, `docs/API_Spec.md`, `docs/Database.md`

---

## 1. Overview & Architectural Boundaries

This specification defines integration test scenarios validating Cloudflare Pages Functions (`functions/api/generate.ts`, `functions/api/refine.ts`), rate limiting middleware (`functions/api/_middleware.ts`), Cloudflare KV key lifecycle (`RATE_LIMIT_KV`), Anthropic `/v1/messages` LLM proxy contract compliance, system error codes, and stateless data isolation.

All endpoints specified in `docs/API_Spec.md` are covered with deterministic request/response verification scenarios.

---

## 2. Rate Limiting Middleware (`functions/api/_middleware.ts`) Integration Tests

### TC-INT-01: KV Rate Limit Key Lifecycle & Sliding Window Timestamp Array
- **Feature Area**: Rate Limiting Middleware (`RATE_LIMIT_KV`)
- **Test Case ID**: `TC-INT-01`
- **Priority**: Critical
- **Preconditions**: Mock Cloudflare KV namespace initialized. Client IP `203.0.113.195` has 0 existing requests for the key `rate:203.0.113.195`.
- **Steps**:
  1. Send `POST /api/generate` with valid payload from IP `203.0.113.195`.
  2. Inspect response headers `X-RateLimit-Limit` and `X-RateLimit-Remaining`.
  3. Query KV key `rate:203.0.113.195`.
  4. Send a second request from the same IP.
- **Expected Result**: 
  - First request headers: `X-RateLimit-Limit: 10`, `X-RateLimit-Remaining: 9`.
  - KV key value updated to a stringified JSON array containing 1 timestamp `"[<timestamp>]"` with TTL `3600` seconds.
  - Second request headers: `X-RateLimit-Remaining: 8`; KV value updated to JSON array with 2 timestamps.

### TC-INT-02: HTTP 429 Rate Limit Exhaustion Threshold & Retry-After Header
- **Feature Area**: Rate Limiting Middleware
- **Test Case ID**: `TC-INT-02`
- **Priority**: Critical
- **Preconditions**: Mock KV key `rate:203.0.113.195` set to a JSON array containing 10 active timestamps within the last 1 hour.
- **Steps**:
  1. Send 11th request `POST /api/generate` from IP `203.0.113.195`.
  2. Inspect HTTP status code, response headers (`Retry-After`), and JSON error body.
  3. Send request `POST /api/refine` from the same IP.
- **Expected Result**:
  - Response HTTP Status: `429 Too Many Requests`.
  - Header: `Retry-After: <seconds_until_oldest_timestamp_expires>`, `X-RateLimit-Remaining: 0`.
  - KV key value remains unchanged (no 11th timestamp appended).
  - JSON Body matches standard error contract:
    ```json
    {
      "error": {
        "code": "RATE_LIMIT_EXCEEDED",
        "message": "You have reached the maximum allowed email generations (15/hour) for this demo session.",
        "resetAt": 1784980800
      }
    }
    ```
  - Subsequent `/api/refine` call from same IP is also blocked with HTTP 429.

---

## 3. Email Generation Endpoint (`POST /api/generate`) Integration Tests

### TC-INT-03: Cold Outreach Scenario Generation & Dialect Contract (`en-GB`)
- **Feature Area**: Generation Endpoint (`functions/api/generate.ts`)
- **Test Case ID**: `TC-INT-03`
- **Priority**: Critical
- **Preconditions**: LLM Provider API mock configured to return valid 3-tone JSON completion.
- **Steps**:
  1. Dispatch `POST /api/generate` with payload:
     ```json
     {
       "scenario": "cold-outreach",
       "dialect": "en-GB",
       "context": {
         "prospectName": "Sarah Chen",
         "companyName": "Meridian Logistics",
         "industry": "Manufacturing",
         "productService": "AI workflow automation eliminating manual data entry",
         "desiredAction": "Book a meeting",
         "senderName": "Alex Johnson"
       }
     }
     ```
  2. Intercept LLM provider API outbound call payload.
  3. Validate Anthropic `/v1/messages` format, system prompt dialect directive (`en-GB` rules), and JSON schema response parsing.
- **Expected Result**:
  - Outbound call uses Anthropic `/v1/messages` request structure.
  - System prompt explicitly includes British English spelling directives (`-ise`, `-our`, `-re`).
  - Edge function returns HTTP 200 OK with `versions` array containing exactly 3 objects (`professional`, `conversational`, `direct`).
  - Metadata `wordCount` and `readTimeSeconds` are correctly computed for all 3 variations.

### TC-INT-04: Dialect Override Verification (`en-US`)
- **Feature Area**: Generation Endpoint
- **Test Case ID**: `TC-INT-04`
- **Priority**: Critical
- **Preconditions**: LLM Provider API mock initialized.
- **Steps**:
  1. Dispatch `POST /api/generate` with `"dialect": "en-US"`.
  2. Inspect outbound LLM system prompt payload.
- **Expected Result**: System prompt explicitly includes American English directives (`-ize`, `-or`, `-er`). Response returned with HTTP 200 OK containing valid `versions` array.

### TC-INT-05: Follow-up & Proposal Scenario Schemas Verification
- **Feature Area**: Scenario Schema Validation
- **Test Case ID**: `TC-INT-05`
- **Priority**: High
- **Preconditions**: LLM Provider API mock initialized.
- **Steps**:
  1. Dispatch `POST /api/generate` for `scenario: "meeting-followup"` with `meetingSummary` and `actionItems`.
  2. Dispatch `POST /api/generate` for `scenario: "proposal-cover"` with `projectSummary` and `budgetRange`.
- **Expected Result**: Both scenario payloads pass edge schema validation and construct valid LLM system prompts. Returns HTTP 200 OK with 3 tone variations.

### TC-INT-06: HTTP 400 Bad Request Payload Validation
- **Feature Area**: Generation Request Validation
- **Test Case ID**: `TC-INT-06`
- **Priority**: High
- **Preconditions**: Edge function active.
- **Steps**:
  1. Send request with invalid scenario `"scenario": "invalid-scenario"`.
  2. Send request with missing required context field (e.g., missing `prospectName`).
  3. Send request with `productService` exceeding character limit (350 chars).
- **Expected Result**: Edge function returns HTTP 400 Bad Request with error code `INVALID_PAYLOAD` and descriptive validation message. Outbound LLM API call is not executed.

---

## 4. Inline AI Refinement Endpoint (`POST /api/refine`) Integration Tests

### TC-INT-07: Refinement Endpoint Payload & Dialect Preservation
- **Feature Area**: Refinement Endpoint (`functions/api/refine.ts`)
- **Test Case ID**: `TC-INT-07`
- **Priority**: Critical
- **Preconditions**: LLM Provider API mock configured for single refined email object response.
- **Steps**:
  1. Dispatch `POST /api/refine` with payload:
     ```json
     {
       "currentEmail": {
         "subject": "Streamlining Operations at Meridian Logistics",
         "body": "Dear Ms. Chen,\n\nOur AI workflow automation..."
       },
       "refinementInstruction": "Make it shorter and add a P.S. about our webinar",
       "style": "professional",
       "dialect": "en-GB",
       "originalContext": {
         "prospectName": "Sarah Chen",
         "companyName": "Meridian Logistics",
         "senderName": "Alex Johnson"
       }
     }
     ```
  2. Intercept outbound LLM API call.
  3. Inspect edge function response payload.
- **Expected Result**:
  - Outbound LLM prompt includes refinement instruction, original context, tone style `professional`, and dialect `en-GB`.
  - Edge function returns HTTP 200 OK matching `RefineResponse` schema: `style`, `subject`, `body`, `wordCount`, `readTimeSeconds`.

---

## 5. Failure Handling, Resilience & Privacy Integration Tests

### TC-INT-08: HTTP 502 Upstream LLM Provider API Outage Failure Handling
- **Feature Area**: Upstream Error Resilience
- **Test Case ID**: `TC-INT-08`
- **Priority**: High
- **Preconditions**: LLM Provider API mock configured to return HTTP 500 or timeout.
- **Steps**:
  1. Send valid `POST /api/generate` request.
- **Expected Result**: Edge function catches upstream failure gracefully and returns HTTP 502 Bad Gateway with standard JSON error:
  ```json
  {
    "error": {
      "code": "LLM_API_ERROR",
      "message": "Generation service is temporarily unavailable. Please try again."
    }
  }
  ```

### TC-INT-09: Stateless Zero Data Retention Verification
- **Feature Area**: Zero Data Retention Compliance (BR-02)
- **Test Case ID**: `TC-INT-09`
- **Priority**: Critical
- **Preconditions**: Active edge environment.
- **Steps**:
  1. Dispatch 10 generation requests containing unique prospect names ("TestProspect_001", etc.).
  2. Query Cloudflare KV keys, system environment logs, and edge storage bindings.
- **Expected Result**: 0% of prompt payload text, prospect names, or email output copy is found in KV keys, logs, or server storage. KV keys store strictly integer request counts and timestamp metadata.
