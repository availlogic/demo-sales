# Acceptance Criteria Specification: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Subdomain**: `sales.availlogic.com`  
> **Target Audience**: Product Managers, QA Engineers, Software Engineers  
> **Source Documents**: `docs/PRD.md`, `docs/Vision.md`, `docs/Constraints.md`, `docs/Architecture.md`

---

## 1. Overview

This document specifies deterministic Acceptance Criteria and Definitions of Done (DoD) for every feature area in **Outreach Generator**. Downstream development agents and QA test suites must verify 100% compliance with these conditions prior to declaring feature readiness.

---

## 2. Feature Acceptance Criteria Specifications

### 2.1 Header & Site Navigation (`Topbar`)
- **Feature Name**: Topbar Navigation
- **Acceptance Conditions**:
  - Topbar header renders on left: AvailLogic logo linking to `https://availlogic.com`.
  - Topbar header renders center: Application title `Outreach Generator`.
  - Topbar header renders right: Link `availlogic.com →` pointing to `https://availlogic.com`.
  - Header styling adheres to light mode design system with clean slate border separation.
- **Definition of Done (DoD)**:
  - Tested on Desktop, Tablet, and Mobile viewports.
  - Links open external corporate domain `availlogic.com` in new or direct window without broken routing.

---

### 2.2 Step 1: Sales Scenario Selection (`ScenarioSelector`)
- **Feature Name**: Scenario Selector
- **Acceptance Conditions**:
  - Displays 3 clickable scenario cards:
    - **Cold Outreach** (Mail icon, subtitle: "First contact with a new prospect").
    - **Post-Meeting Follow-up** (Calendar icon, subtitle: "After a sales call or discovery meeting").
    - **Proposal Cover Email** (FileText icon, subtitle: "Send alongside a proposal document").
  - Selecting a scenario card applies active Indigo border (`#4F46E5`), light indigo fill (`#F5F3FF`), checkmark indicator, and smoothly expands Step 2.
  - Only 1 scenario can be active at a time.
- **Definition of Done (DoD)**:
  - Scenario state persists correctly during form filling.
  - Scenario selection triggers matching sub-form in Step 2.

---

### 2.3 Step 2: Context Form & Dialect Selection (`ContextForm`)
- **Feature Name**: Context Collection & Dialect Toggle
- **Acceptance Conditions**:
  - Dialect selector control allows switching between **British English (`en-GB`)** (default) and **American English (`en-US`)**.
  - **"Fill with Example Data"** button populates all scenario fields with valid sample data matching `src/data/exampleData.ts`.
  - Enforces field character limits:
    - Cold Outreach: `productService` (max 300 chars), `valueProposition` (max 200 chars).
    - Follow-up: `meetingSummary` (max 500 chars), `actionItems` (max 300 chars).
    - Proposal: `projectSummary` (max 400 chars), `keyBenefits` (max 300 chars).
  - Submitting form without required fields highlights input borders in red (`#EF4444`) with inline error messages.
- **Definition of Done (DoD)**:
  - Client-side validation blocks submission until all required fields are valid.
  - Dialect code (`en-GB` or `en-US`) is attached to `GenerateRequest` payload.

---

### 2.4 Step 3: Multi-Tone Results & Tab Switcher (`ResultsPanel`)
- **Feature Name**: Results Display & Tab Switcher
- **Acceptance Conditions**:
  - Pending generation displays loading spinner and message: *"Crafting 3 email versions..."*.
  - Successful response renders 3 tabs: **Professional**, **Conversational**, and **Direct**.
  - Default active tab is **Professional**.
  - Tab content displays subject line and body text formatted strictly in monospace font (`JetBrains Mono`).
  - Generated body text strictly adheres to chosen dialect conventions (`en-GB` vs `en-US`).
  - Metadata bar displays `Words: [count]` and estimated `Read time: ~[sec]s`.
- **Definition of Done (DoD)**:
  - 3 parallel variations generated in under 5.0 seconds.
  - Tab switching executes instantly without whole-page re-rendering.

---

### 2.5 Single-Click Clipboard Copying (`CopyButton`)
- **Feature Name**: Single-Click Clipboard Copying
- **Acceptance Conditions**:
  - Clicking **"Copy"** copies payload formatted as: `Subject: [subject]\n\n[body]` to system clipboard.
  - Button state changes instantly to green styling (`#10B981`), checkmark icon, and label **"Copied!"**.
  - After 2.0 seconds, button automatically reverts to initial state (**"Copy"**).
- **Definition of Done (DoD)**:
  - Verified across Chrome, Firefox, Safari, and mobile browsers.

---

### 2.6 Inline AI Email Refinement (`RefineInput`)
- **Feature Name**: Inline AI Email Refinement
- **Acceptance Conditions**:
  - Clicking **"Refine with AI"** expands prompt input bar below email compose box.
  - Quick suggestion chips render: `"Make it shorter"`, `"Add a P.S. about our webinar"`, `"Make it more urgent"`.
  - Clicking a suggestion chip populates input field text immediately.
  - Submitting refinement sends `POST /api/refine` with current email, instruction, style, dialect, and `originalContext`.
  - Active tab updates subject, body, word count, and read time upon completion while maintaining dialect rules.
- **Definition of Done (DoD)**:
  - Active tab content updates smoothly in-place without page reload.

---

### 2.7 Business Rules Enforcement (BR-01 to BR-04)
- **Feature Name**: Business Rules Compliance
- **Acceptance Conditions**:
  - **BR-01: Shared Credit Metering**: `/api/generate` and `/api/refine` consume 1 credit from shared 15 request/hour IP quota. Exceeding limit returns HTTP 429 and displays `RateLimitBanner`.
  - **BR-02: Zero Data Retention**: 0% user prompt data, prospect details, or email outputs are stored in server files or database tables.
  - **BR-03: Provider-Agnostic UI**: UI uses neutral terms ("AI", "Generate Emails", "Refine with AI") with zero LLM vendor branding (Anthropic/Claude).
  - **BR-04: Strict Showcase Boundaries**: No email sending, SMTP configuration, or lead booking forms are exposed.
- **Definition of Done (DoD)**:
  - Verified by integration tests and privacy audit.

---

## 3. Universal Definition of Done (DoD) Checklist

For any pull request or deployment release to be marked complete:

- [ ] All 5 QA specification documents (`Test-Strategy.md`, `Functional-Test-Cases.md`, `Integration-Test-Cases.md`, `E2E-Test-Scenarios.md`, `Acceptance-Criteria.md`) are present under `docs/`.
- [ ] 100% pass rate on Vitest component and integration test suites.
- [ ] 100% pass rate on Playwright E2E browser test suite across Desktop (`1280x800`), Tablet (`768x1024`), and Mobile (`375x667`) viewports.
- [ ] TypeScript compilation (`tsc --noEmit`) passes with 0 errors.
- [ ] `README.md` includes background, architecture, build, test, and run instructions using `uv` (if applicable) or `npm`.
- [ ] Total generation roundtrip time < 5 seconds.
