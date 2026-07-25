# Functional Test Cases Specification: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Subdomain**: `sales.availlogic.com`  
> **Target Audience**: QA Engineers, Frontend Engineers, TDD Coding Agents  
> **Source Documents**: `docs/PRD.md`, `docs/Screen-Specs.md`, `docs/UI-Layouts.md`, `docs/Visual-Guidelines.md`, `docs/User-Flows.md`

---

## 1. Overview & Traceability

This specification contains all deterministic functional test cases covering UI components, client-side validation rules, interactive states, dialect toggling, example pre-fills, clipboard copying, and inline refinement prompt controls.

Every UI element and interaction defined in `docs/Screen-Specs.md` and `docs/UI-Layouts.md` maps directly to at least one test case in this document.

---

## 2. Header & Navigation (`Topbar`) Functional Tests

### TC-FUNC-01: Header Logo & Corporate Link Navigation
- **Feature Name**: Header Navigation (`Topbar`)
- **Test Case ID**: `TC-FUNC-01`
- **Priority**: Medium
- **Preconditions**: User opens application at `sales.availlogic.com`.
- **Steps**:
  1. Observe header branding elements.
  2. Click the AvailLogic logo on the left.
  3. Verify navigation target.
  4. Click the topbar link `availlogic.com →` on the right.
- **Expected Result**: Logo links to `https://availlogic.com`. Topbar link displays `availlogic.com →` and opens `https://availlogic.com`. Header displays application title `Outreach Generator`.

---

## 3. Step 1: Scenario Selection (`ScenarioSelector`) Functional Tests

### TC-FUNC-02: Scenario Card Selection & Visual Highlighting
- **Feature Name**: Step 1 Scenario Selection
- **Test Case ID**: `TC-FUNC-02`
- **Priority**: High
- **Preconditions**: Application loaded in Step 1 initial state. Step 2 and Step 3 are collapsed.
- **Steps**:
  1. Observe 3 scenario cards: **Cold Outreach**, **Post-Meeting Follow-up**, **Proposal Cover Email**.
  2. Click the **Cold Outreach** card.
  3. Verify card border and background styling.
  4. Click the **Post-Meeting Follow-up** card.
  5. Click the **Proposal Cover Email** card.
- **Expected Result**: Clicking a card applies an active Indigo border (`#4F46E5`), light indigo fill (`#F5F3FF`), and smooth checkmark icon indicator. Only one card can be active at a time. Selecting any card smoothly expands Step 2 Context Form below.

---

## 4. Step 2: Context Collection & Validation (`ContextForm`) Functional Tests

### TC-FUNC-03: Dialect Toggle Selection (`en-GB` / `en-US`)
- **Feature Name**: Dialect Selector
- **Test Case ID**: `TC-FUNC-03`
- **Priority**: Critical
- **Preconditions**: Step 1 scenario selected; Step 2 form expanded.
- **Steps**:
  1. Locate Dialect Selector radio / segmented control in Step 2.
  2. Verify default selected option.
  3. Select `American English (en-US)`.
  4. Select `British English (en-GB)`.
- **Expected Result**: Default active selection is `British English (en-GB)`. Toggling updates local component state to `en-US` or `en-GB`. The selected dialect code is correctly attached to outgoing `POST /api/generate` payloads.

### TC-FUNC-04: "Fill with Example Data" Pre-fill Triggering
- **Feature Name**: Example Pre-fill Button
- **Test Case ID**: `TC-FUNC-04`
- **Priority**: High
- **Preconditions**: Step 2 form expanded for any selected scenario (Cold Outreach, Follow-up, or Proposal). Form fields are currently blank.
- **Steps**:
  1. Click **"Fill with Example Data"** button.
  2. Inspect form input field values across all controls.
- **Expected Result**: All required and optional fields for the active scenario populate instantly with realistic sample data matching `src/data/exampleData.ts`. Any previous field validation error messages are cleared.

### TC-FUNC-05: Cold Outreach Form Input & Required Field Validation
- **Feature Name**: Cold Outreach Form Validation
- **Test Case ID**: `TC-FUNC-05`
- **Priority**: High
- **Preconditions**: Step 1 scenario set to **Cold Outreach**. Form fields are blank.
- **Steps**:
  1. Leave required fields blank (Prospect Name, Company Name, Industry, Product/Service Description, Desired Action, Sender Name).
  2. Click **"Generate Emails →"**.
  3. Verify input borders and error message displays.
  4. Enter valid text into Prospect Name, Company Name, Industry ("Manufacturing"), Product/Service Description, Desired Action ("Book a meeting"), and Sender Name.
  5. Click **"Generate Emails →"**.
- **Expected Result**: Blank required fields highlight with red border (`#EF4444`) and inline error text (e.g. *"Prospect name is required"*). Submitting valid data clears error states and dispatches `GenerateRequest`.

### TC-FUNC-06: Character Limit Counter Enforcement
- **Feature Name**: Field Character Limit Enforcement
- **Test Case ID**: `TC-FUNC-06`
- **Priority**: High
- **Preconditions**: Step 2 form active for **Cold Outreach** scenario.
- **Steps**:
  1. Type 295 characters into `productService` textarea (max 300). Observe character counter.
  2. Type 10 additional characters (total 305 chars).
  3. Type 195 characters into `valueProposition` textarea (max 200). Observe character counter.
  4. Type 10 additional characters (total 205 chars).
- **Expected Result**: Character counter updates dynamically (e.g. `295/300`). Input text is truncated at exact max limit (300 for `productService`, 200 for `valueProposition`). Counter turns warning color when approaching limit.

### TC-FUNC-07: Post-Meeting Follow-up Form Fields & Validation
- **Feature Name**: Follow-up Form Validation
- **Test Case ID**: `TC-FUNC-07`
- **Priority**: High
- **Preconditions**: Step 1 scenario set to **Post-Meeting Follow-up**.
- **Steps**:
  1. Verify fields displayed: Prospect Name, Company Name, Meeting Summary, Action Items, Timeline (optional), Sender Name.
  2. Attempt to submit with empty `meetingSummary` and `actionItems`.
  3. Verify red error highlights and message: *"Meeting summary is required"*.
  4. Populate valid inputs and submit.
- **Expected Result**: Required follow-up fields enforce validation before dispatching `POST /api/generate`.

### TC-FUNC-08: Proposal Cover Email Form Fields & Validation
- **Feature Name**: Proposal Form Validation
- **Test Case ID**: `TC-FUNC-08`
- **Priority**: High
- **Preconditions**: Step 1 scenario set to **Proposal Cover Email**.
- **Steps**:
  1. Verify fields displayed: Prospect Name, Company Name, Project Summary, Key Benefits (optional), Budget Range (optional), Timeline (optional), Sender Name.
  2. Attempt submission with empty `projectSummary`.
  3. Populate valid inputs and submit.
- **Expected Result**: Required proposal fields enforce validation before dispatching `POST /api/generate`.

---

## 5. Step 3: Results Panel (`ResultsPanel`) Functional Tests

### TC-FUNC-09: Generation Loading State & Spinner
- **Feature Name**: Generation Loading State
- **Test Case ID**: `TC-FUNC-09`
- **Priority**: High
- **Preconditions**: Step 2 form completed with valid data.
- **Steps**:
  1. Click **"Generate Emails →"**.
  2. Observe Step 3 container state while API request is pending.
- **Expected Result**: Step 3 displays loading spinner and animated status message: *"Crafting 3 email versions..."*. Generate button displays loading state and is disabled to prevent duplicate submissions.

### TC-FUNC-10: Results Tab Navigation & JetBrains Mono Output
- **Feature Name**: Results Tab Switcher
- **Test Case ID**: `TC-FUNC-10`
- **Priority**: High
- **Preconditions**: Generation completed successfully. 3 tabs rendered (**Professional**, **Conversational**, **Direct**).
- **Steps**:
  1. Verify default active tab on response arrival.
  2. Click **Conversational** tab.
  3. Click **Direct** tab.
  4. Click **Professional** tab.
  5. Inspect font family styling of email subject line and body.
- **Expected Result**: Default active tab is **Professional**. Clicking tabs updates active underline border and tab content instantly without page reload. Email subject and body render strictly in monospace font `JetBrains Mono`.

### TC-FUNC-11: Email Metadata Calculation (Word Count & Read Time)
- **Feature Name**: Email Metadata Display
- **Test Case ID**: `TC-FUNC-11`
- **Priority**: Low
- **Preconditions**: Email tab rendered with body content.
- **Steps**:
  1. Count total words in active email body text (e.g., 140 words).
  2. Inspect metadata bar labels.
- **Expected Result**: Metadata bar accurately displays `Words: [count]` and estimated `Read time: ~[seconds]s` (calculated at ~250 words/minute).

### TC-FUNC-12: Single-Click Clipboard Copying (`CopyButton`)
- **Feature Name**: Single-Click Copy Button
- **Test Case ID**: `TC-FUNC-12`
- **Priority**: High
- **Preconditions**: Email draft displayed on active tab.
- **Steps**:
  1. Click **"Copy"** button on metadata bar.
  2. Check system clipboard contents.
  3. Observe Copy button visual feedback label.
  4. Wait 2.5 seconds without clicking.
- **Expected Result**: System clipboard contains formatted text: `Subject: [subject]\n\n[body]`. Button transforms to green accent (`#10B981`), checkmark icon, and label **"Copied!"**. After 2.0 seconds, button automatically reverts to initial state (**"Copy"**).

### TC-FUNC-13: Inline Refinement Prompt Expansion & Quick Chips (`RefineInput`)
- **Feature Name**: Inline AI Refinement Controls
- **Test Case ID**: `TC-FUNC-13`
- **Priority**: High
- **Preconditions**: Email draft displayed on active tab.
- **Steps**:
  1. Click **"Refine with AI"** button on metadata bar.
  2. Observe prompt input container expansion.
  3. Verify presence of quick suggestion chips: `"Make it shorter"`, `"Add a P.S. about our webinar"`, `"Make it more urgent"`.
  4. Click quick chip `"Make it shorter"`.
  5. Submit refinement.
- **Expected Result**: Prompt input expands smoothly below email compose box. Clicking quick chip populates input field text instantly. Submitting dispatches `POST /api/refine` and displays inline loading indicator *"Refining..."*. Upon success, active tab content updates with refined subject and body.

### TC-FUNC-14: Rate Limit Banner Display & Application Reset
- **Feature Name**: Rate Limit Banner & Start Over Reset
- **Test Case ID**: `TC-FUNC-14`
- **Priority**: Critical
- **Preconditions**: API returns `HTTP 429 RateLimitExceeded`.
- **Steps**:
  1. Observe Step 3 display state.
  2. Inspect `RateLimitBanner` component elements.
  3. Click **"Start Over"** button in topbar or banner.
- **Expected Result**: `RateLimitBanner` displays clear notice: *"You've reached the demo limit of 15 generations per hour."* Form submit buttons become disabled. Clicking **"Start Over"** resets application to Step 1 initial state and collapses Steps 2 and 3.
