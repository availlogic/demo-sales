# E2E Test Scenarios Specification: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Subdomain**: `sales.availlogic.com`  
> **Target Audience**: QA Engineers, Automation Engineers (Playwright), Product Managers  
> **Source Documents**: `docs/User-Flows.md`, `docs/PRD.md`, `docs/Screen-Specs.md`, `docs/UI-Layouts.md`

---

## 1. Overview & Browser Automation Matrix

This specification defines End-to-End (E2E) browser automation test scenarios executed via **Playwright**. E2E tests simulate complete real-world user journeys across 3 standard device viewports:

| Viewport Profile | Resolution | User Agent Emulation | Primary Test Objective |
|:---|:---|:---|:---|
| **Desktop** | `1280 x 800` | Standard Chrome Desktop | Multi-column layout, hover states, full stepped flow |
| **Tablet** | `768 x 1024` | iPad Mini | Touch targets, responsive grid, dynamic padding |
| **Mobile** | `375 x 667` | iPhone SE | Single-column stacked cards, scrollable tabs |

---

## 2. E2E Test Scenarios

### E2E-SCENARIO-01: Cold Outreach Generation with Dialect Selection & Pre-Fill
- **Derived User Journey**: Journey 3.1 (`User-Flows.md`)
- **Tested Viewports**: Desktop (`1280x800`), Tablet (`768x1024`), Mobile (`375x667`)
- **Priority**: Critical

#### Preconditions
- Application running locally on `http://localhost:8788`.
- API endpoints active.

#### Execution Steps
1. Navigate browser to `http://localhost:8788`.
2. Verify initial page state: Topbar visible, Step 1 scenario cards displayed, Step 2 & Step 3 collapsed.
3. Click **Cold Outreach** scenario card in Step 1.
4. Verify Step 1 card gains Indigo border (`#4F46E5`) and Step 2 Context Form smoothly expands.
5. Select dialect radio option **British English (`en-GB`)**.
6. Click **"Fill with Example Data"** button.
7. Verify all fields (Prospect Name, Company Name, Industry, Product Description, Desired Action, Sender Name) populate with sample text.
8. Click **"Generate Emails →"**.
9. Verify Step 3 scrolls into focus displaying loading spinner with message: *"Crafting 3 email versions..."*.
10. Wait for API completion (under 5 seconds).
11. Verify 3 tabs appear: **Professional** (active underline fill), **Conversational**, **Direct**.
12. Verify email subject line and body text render in monospace font (`JetBrains Mono`).
13. Verify British English spelling conventions (`en-GB`, e.g. `-ise`, `-our`).
14. Verify word count and read time metadata are displayed.

#### Expected Verification Outcome
Complete Cold Outreach flow passes across Desktop, Tablet, and Mobile viewports without visual overlap or console errors.

---

### E2E-SCENARIO-02: Post-Meeting Follow-up Generation Flow
- **Derived User Journey**: Journey 3.2 (`User-Flows.md`)
- **Tested Viewports**: Desktop (`1280x800`), Mobile (`375x667`)
- **Priority**: High

#### Execution Steps
1. Navigate to application.
2. Click **Post-Meeting Follow-up** scenario card (Calendar icon).
3. Verify Step 2 renders specific follow-up fields: Prospect Name, Company Name, Meeting Summary, Action Items, Timeline, Sender Name.
4. Click **"Fill with Example Data"**.
5. Select dialect **American English (`en-US`)**.
6. Click **"Generate Emails →"**.
7. Wait for results to render.
8. Verify **Professional** version contains structured recap with numbered action items.
9. Verify American English spelling conventions (`en-US`, e.g. `-ize`, `-or`).

#### Expected Verification Outcome
Post-Meeting Follow-up scenario generates 3 structured follow-up drafts matching `en-US` dialect rules.

---

### E2E-SCENARIO-03: Proposal Cover Email Generation Flow
- **Derived User Journey**: Journey 3.3 (`User-Flows.md`)
- **Tested Viewports**: Desktop (`1280x800`), Tablet (`768x1024`)
- **Priority**: High

#### Execution Steps
1. Navigate to application.
2. Click **Proposal Cover Email** scenario card (FileText icon).
3. Verify Step 2 displays Proposal fields: Project Summary, Key Benefits, Budget Range, Timeline.
4. Fill form with sample proposal context.
5. Click **"Generate Emails →"**.
6. Verify generated email drafts highlight proposal value proposition and clear budget/timeline parameters.

#### Expected Verification Outcome
Proposal Cover Email scenario renders 3 high-converting proposal cover drafts.

---

### E2E-SCENARIO-04: Interactive Inline AI Email Refinement
- **Derived User Journey**: Journey 3.4 (`User-Flows.md`)
- **Tested Viewports**: Desktop (`1280x800`), Mobile (`375x667`)
- **Priority**: Critical

#### Execution Steps
1. Execute E2E-SCENARIO-01 to generate initial cold outreach email drafts.
2. On active **Conversational** tab, click **"Refine with AI"** button on metadata bar.
3. Verify `RefineInput` prompt input expands smoothly directly below the email compose container.
4. Verify quick suggestion chips render: `"Make it shorter"`, `"Add a P.S. about our webinar"`, `"Make it more urgent"`.
5. Click quick chip `"Make it shorter"`.
6. Click **"Submit Refinement"**.
7. Verify button displays inline loading indicator *"Refining..."*.
8. Wait for refinement completion.
9. Verify active tab contents transition smoothly to display updated subject, body, updated word count, and shortened paragraph text.
10. Verify `en-GB` dialect spelling is strictly maintained in refined output.

#### Expected Verification Outcome
Inline refinement updates active tab content in-place without page re-renders or losing dialect/context settings.

---

### E2E-SCENARIO-05: Single-Click Clipboard Copying Interaction
- **Derived User Journey**: Journey 3.5 (`User-Flows.md`)
- **Tested Viewports**: Desktop (`1280x800`), Mobile (`375x667`)
- **Priority**: High

#### Execution Steps
1. Generate emails for any scenario.
2. Click **"Copy"** button on the metadata bar of the active tab.
3. Read system clipboard text programmatically in Playwright.
4. Verify clipboard format: `Subject: [subject]\n\n[body]`.
5. Verify Copy button instantly updates to green styling (`#10B981`), checkmark icon, and label **"Copied!"**.
6. Wait 2.2 seconds.
7. Verify Copy button automatically reverts to original styling and label (**"Copy"**).

#### Expected Verification Outcome
Single-click copying correctly populates system clipboard and displays 2.0-second visual feedback transition.

---

### E2E-SCENARIO-06: Rate Limit Boundary Condition & Graceful Recovery
- **Derived User Journey**: Journey 3.6 (`User-Flows.md`)
- **Tested Viewports**: Desktop (`1280x800`), Mobile (`375x667`)
- **Priority**: Critical

#### Execution Steps
1. Mock Cloudflare KV rate limit counter to return `count = 15`.
2. Fill context form and click **"Generate Emails →"**.
3. Verify edge response is `HTTP 429 Too Many Requests`.
4. Verify `RateLimitBanner` component is rendered in Step 3.
5. Verify banner text: *"You've reached the demo limit of 15 generations per hour. Please try again later or visit availlogic.com to learn more."*
6. Verify form submit buttons are disabled.
7. Click topbar link **"Start Over"**.
8. Verify application resets to Step 1 initial state.

#### Expected Verification Outcome
Rate limit boundary conditions trigger clean UI error banner and permit application reset.
