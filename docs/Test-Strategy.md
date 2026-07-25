# Test Strategy Specification: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Subdomain**: `sales.availlogic.com`  
> **Target Audience**: QA Engineers, Software Engineers, Product Managers  
> **Source Documents**: `docs/PRD.md`, `docs/User-Flows.md`, `docs/Screen-Specs.md`, `docs/Visual-Guidelines.md`, `docs/UI-Layouts.md`, `docs/Architecture.md`, `docs/API_Spec.md`, `docs/Database.md`

---

## 1. Executive Summary & Objective

This document defines the overarching QA Test Strategy for **Outreach Generator** (`sales.availlogic.com`), an AI-powered sales writing micro-application. The strategy establishes quality standards, test levels, risk-based coverage models, automation frameworks, TDD execution guidance, and release readiness gates.

The primary goal is to ensure deterministic quality, zero regression, dual English dialect precision (`en-GB` and `en-US`), stateless privacy compliance, and sub-5-second performance SLAs across Desktop, Tablet, and Mobile viewports.

---

## 2. Test Levels & Scope Definition

```
┌─────────────────────────────────────────────────────────────────┐
│                    END-TO-END (E2E) TESTS                       │
│    Playwright cross-browser user journeys & viewport matrix     │
├─────────────────────────────────────────────────────────────────┤
│                   INTEGRATION TESTS                             │
│   Pages Functions (/api/*), KV Rate Limiting, LLM Proxy Contracts│
├─────────────────────────────────────────────────────────────────┤
│                     UNIT / COMPONENT TESTS                      │
│   Vitest + RTL component renders, form validations, data pre-fill │
└─────────────────────────────────────────────────────────────────┘
```

### 2.1 Unit & Component Level
- **Scope**: Isolated component rendering, prop changes, local state transitions, form validation rules, character limit counters, example data population, and helper utility calculations.
- **Framework & Tools**: Vitest + React Testing Library (RTL).
- **Execution Rule**: Written before component implementation code strictly following Test-Driven Development (TDD). No live network or edge function calls permitted.

### 2.2 Integration Level
- **Scope**: Cloudflare Pages Functions (`functions/api/generate.ts`, `functions/api/refine.ts`), rate limiting middleware (`functions/api/_middleware.ts`), Cloudflare KV key lifecycle (`RATE_LIMIT_KV`), Anthropic `/v1/messages` prompt construction, metadata generation (word count, read time), and error status handling.
- **Framework & Tools**: Vitest with mocked fetch / KV bindings.
- **Execution Rule**: Validates request/response contracts, header propagation, and failure handling under HTTP 400, 429, 500, and 502 states.

### 2.3 System Level
- **Scope**: Cross-component communication within the Single-Page Application (SPA), state preservation between Step 1, Step 2, and Step 3, active tab switching, inline refinement application, clipboard API invocation, and rate limit banner display.
- **Framework & Tools**: Vitest + React Testing Library system suite.
- **Execution Rule**: Validates end-to-end component state flow without external network dependencies.

### 2.4 End-to-End (E2E) Level
- **Scope**: Full real-browser user journeys across Desktop (1280x800), Tablet (768x1024), and Mobile (375x667) viewports using Playwright.
- **Framework & Tools**: Playwright test suite against local preview build (`wrangler pages dev`).
- **Execution Rule**: Verifies visual layout stability, scenario selection, pre-fill triggering, live API execution, tab navigation, clipboard copy confirmation, inline refinement rendering, and rate limit recovery.

---

## 3. Coverage Model & Risk Prioritisation

### 3.1 Feature Coverage Mapping (PRD Alignment)

| PRD User Story ID | Feature Area | Primary Risk Area | Priority Level |
|:---|:---|:---|:---|
| **US-01** | Scenario Selection | Card activation failure; form expansion failure | High |
| **US-02** | Dialect Selection (`en-GB` / `en-US`) | Regional spelling leakage or prompt override failure | Critical |
| **US-03** | Example Data Pre-fill | Incomplete field populating; invalid payload | High |
| **US-04** | Multi-Tone Generation | Missing tone variations; API formatting errors | Critical |
| **US-05** | Email Metadata | Incorrect word count / read time calculation | Low |
| **US-06** | Single-Click Copy | Clipboard API permission failure; missing subject line | High |
| **US-07** | Inline AI Refinement | Loss of original context; active tab update failure | High |
| **US-08** | Multi-Device Responsiveness | Viewport element overlapping; touch target failure | High |
| **US-09** | Rate Limit Notification | Missing HTTP 429 handler; unhandled raw error | Critical |

### 3.2 Business-Critical Paths

The following core paths represent zero-tolerance business risk and must achieve 100% test automation pass rate:

1. **Path 1: Primary Cold Outreach Generation Flow**  
   Scenario selection → `en-GB`/`en-US` toggle → Example pre-fill → Generation → 3 Tone Tabs rendered → Clipboard copy.
2. **Path 2: Inline Refinement & Context Preservation Flow**  
   Active email tab → Refine prompt submission → Edge function proxy → Active tab updated while preserving dialect and context.
3. **Path 3: Rate Limiting & Graceful Recovery Flow**  
   15 requests consumed → 16th request returns HTTP 429 → `RateLimitBanner` rendered → Navigation back to `availlogic.com`.

---

## 4. Automation Strategy & TDD Guidance

### 4.1 Automated vs. Manual Scope

```
Total Test Suite: 100% Automated Execution
├── Component / Unit Tests (Automated - Vitest)
├── Edge Function Integration Tests (Automated - Vitest)
├── E2E Browser Journey Tests (Automated - Playwright)
└── Exploratory Touch Testing (Manual Gate - Multi-device touch check)
```

- **Automated Scope (100% of functional requirements)**: Form validations, state transitions, edge API contracts, rate limiting counters, clipboard copy fallback, responsive layout breakpoints.
- **Manual Scope (Spot-check only)**: Visual polish evaluation against `docs/Visual-Guidelines.md` across physical iOS/Android mobile devices prior to final release tag.

### 4.2 TDD Workflow Guidance for Coding Agents

All coding agents implementing features for Outreach Generator MUST follow the mandatory TDD cycle:

```
RED PHASE ──► Create failing test case covering specification contract
  │
GREEN PHASE ──► Write minimal implementation code to pass test
  │
REFACTOR PHASE ──► Clean code structure without altering external behavior
```

1. **Step 1 (Red)**: Write unit/component test in `*.test.tsx` verifying expected props, initial states, validation errors, or user events. Run test and verify failure.
2. **Step 2 (Green)**: Implement minimal component logic or utility code required to make the test pass.
3. **Step 4 (Refactor)**: Optimize code, enforce explicit TypeScript types, remove duplication, re-verify passing tests.

### 4.3 Regression Strategy

- **Pull Request Gate**: Running `npm run test` (Vitest) and `npm run test:e2e` (Playwright) automatically on every branch push.
- **Pre-Deploy Validation**: Full E2E suite execution across Desktop, Tablet, and Mobile viewports prior to deployment to Cloudflare Pages edge.

---

## 5. Quality Gates & Release Readiness

### 5.1 Entry Criteria for Testing
- Upstream specification documents (`PRD.md`, `Architecture.md`, `API_Spec.md`, `Database.md`, `UI-Layouts.md`) are approved.
- Code builds without TypeScript errors (`tsc --noEmit`).
- Local dev environment running via `wrangler pages dev`.

### 5.2 Exit Criteria for Testing Phase
- 100% pass rate across all Vitest unit/component and integration test cases.
- 100% pass rate across Playwright E2E test suite across Desktop (1280x800), Tablet (768x1024), and Mobile (375x667).
- Zero open Critical or High severity defect tickets.
- 0% data persistence verified (no server logs storing user prompt payloads).

### 5.3 Release Readiness Conditions
- Edge function TTFB < 50ms verified.
- API generation latency < 5.0 seconds for 95th percentile requests.
- Cloudflare KV rate limit enforcement verified (HTTP 429 on 16th request).
- README build, test, and run instructions verified.

---

## 6. Upstream Issue Log Summary

During cross-domain verification, the following items were identified and mapped into the verification suite:

| Issue ID | Severity | Source Documents | Description | Resolution in QA Suite |
|:---|:---|:---|:---|:---|
| **ISSUE-01** | LOW | `Architecture.md` vs `API_Spec.md` | `RefineInput` prop list in Architecture omits `originalContext`, required by `RefineRequest`. | Integration and component tests explicitly enforce `originalContext` payload passing in `RefineInput`. |
| **ISSUE-02** | LOW | `User-Flows.md` vs `API_Spec.md` | User flows mention string *"Meeting summary is required"*, whereas API spec references `INVALID_PAYLOAD` code. | Functional test suite tests both inline UI error text and API 400 `INVALID_PAYLOAD` code handling. |
