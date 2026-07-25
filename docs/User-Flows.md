# User Flows Specification: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Audience**: UX Designers, Frontend Engineers, QA Engineers, Product Managers  
> **Source Documents**: `docs/PRD.md`, `docs/Idea.md`, `docs/Vision.md`

---

## 1. Overview

### 1.1 Product Goals
**Outreach Generator** (`sales.availlogic.com`) is an AI-powered sales writing micro-application. Its goal is to allow B2B sales professionals, account executives, business development managers, and founders to transform raw prospect context into 3 polished, tone-differentiated email drafts (Professional, Conversational, Direct) in under 5 seconds.

### 1.2 Primary User Types
- **Sarah Chen (Account Executive)**: Needs fast, structured post-meeting follow-up emails right after discovery calls.
- **Alex Rivera (Business Development Representative)**: Needs dialect-accurate cold outreach emails targeting UK (`en-GB`) and US (`en-US`) prospects.
- **Marcus Vance (Founder & Principal Consultant)**: Needs high-impact proposal cover emails generated with single-click ease.

### 1.3 Entry Points
- **Primary Direct Access**: Visitor navigates to `https://sales.availlogic.com`.
- **Referral / Cross-Link Access**: Topbar navigation link from main corporate site `https://availlogic.com`.

---

## 2. Navigation & Stepped Workflow Structure

The application operates as a single-page interactive experience with a 3-step progressive expansion structure:

```mermaid
graph TD
    A[Visitor Access: sales.availlogic.com] --> B[Step 1: Scenario Selection]
    B -->|Select Cold Outreach / Follow-up / Proposal| C[Step 2: Context Form Expands]
    C -->|Choose Dialect: en-GB / en-US| C
    C -->|Optional: Click Fill with Example Data| C
    C -->|Click Generate Emails| D{Form Valid?}
    D -->|No: Highlight Missing Required Fields| C
    D -->|Yes: Trigger /api/generate| E[Step 3: Results Panel - Loading State]
    E -->|API 200 OK| F[Step 3: Results Displayed - Professional Tab Active]
    E -->|API 429 Rate Limit| G[Rate Limit Banner Displayed]
    E -->|API 500 Error| H[Error Toast: Generation Failed]
    F -->|Switch Tab: Conversational / Direct| F
    F -->|Click Copy| I[Clipboard Copied + Copied! Toast]
    F -->|Click Refine with AI| J[Expand Inline Refine Prompt]
    J -->|Submit Prompt| K[Trigger /api/refine]
    K -->|API 200 OK| F
    F -->|Click Start Over| B
```

---

## 3. User Journeys

### 3.1 Journey 1: Cold Outreach Generation with Dialect Selection & Pre-Fill

#### User Objective
Generate 3 cold prospecting email drafts tailored to a specific industry and regional dialect (`en-GB` or `en-US`).

#### Journey Details
- **Starting Point**: Application root (`sales.availlogic.com`).
- **Trigger**: User clicks the **Cold Outreach** scenario card in Step 1.
- **Navigation Sequence**:
  1. User selects **Cold Outreach** card in Step 1.
  2. Step 1 card displays active Indigo highlight (`#4F46E5` border, `#F5F3FF` fill).
  3. Step 2 form smoothly expands below Step 1.
  4. User selects dialect: **British English (`en-GB`)** or **American English (`en-US`)** (default: `en-GB`).
  5. User clicks **"Fill with Example Data"**.
  6. All form fields populate instantly with realistic sample data (Sarah Chen, Meridian Logistics, Manufacturing, etc.).
  7. User clicks **"Generate Emails →"**.
  8. Step 3 Results Panel scrolls into focus, displaying a spinner with message: *"Crafting 3 email versions..."*.
  9. Within 3-5 seconds, results appear showing **Professional** (active), **Conversational**, and **Direct** tabs.
- **Validation Steps**:
  - Validates required fields: Prospect Name, Company Name, Industry, Product/Service Description, Desired Action, Sender Name.
  - Character limit validation: Product/Service Description (max 300 chars), Key Value Proposition (max 200 chars).
- **Success Outcome**: 3 complete email variations rendered with subject lines, body copy formatted in selected dialect, word counts, and estimated read times.
- **Cancellation / Reset**: User can click **"Start Over"** at any time to collapse Steps 2 & 3 and reset form inputs.

---

### 3.2 Journey 2: Post-Meeting Follow-up Generation

#### User Objective
Transform raw meeting notes and action items into structured follow-up drafts immediately following a discovery call.

#### Journey Details
- **Starting Point**: Step 1 Scenario Selector.
- **Trigger**: User clicks the **Post-Meeting Follow-up** scenario card.
- **Navigation Sequence**:
  1. Step 1 highlights **Post-Meeting Follow-up** card (Calendar icon).
  2. Step 2 renders specific follow-up inputs: Prospect Name, Company Name, Meeting Summary, Action Items, Timeline, Sender Name.
  3. User enters meeting notes manually or clicks **"Fill with Example Data"**.
  4. User selects preferred dialect toggle.
  5. User clicks **"Generate Emails →"**.
  6. Step 3 displays loading state, followed by 3 structured follow-up drafts.
- **Decision Points**:
  - User evaluates whether to copy the **Professional** version (formal recap with numbered action items) or **Conversational** version (friendly recap).
- **Error Handling**:
  - If Meeting Summary is empty when submitting, input border highlights red (`#EF4444`) with message: *"Meeting summary is required"*.

---

### 3.3 Journey 3: Proposal Cover Email Generation

#### User Objective
Draft a high-converting cover email to accompany a newly prepared client proposal.

#### Journey Details
- **Starting Point**: Step 1 Scenario Selector.
- **Trigger**: User clicks the **Proposal Cover Email** card (FileText icon).
- **Navigation Sequence**:
  1. Step 2 expands with Proposal-specific inputs: Prospect Name, Company Name, Project Summary, Key Benefits, Budget Range, Timeline, Sender Name.
  2. User inputs project budget and timeline parameters.
  3. User clicks **"Generate Emails →"**.
  4. Step 3 displays 3 generated proposal cover emails highlighting project value proposition and clear call to action.
- **Success Outcome**: User copies the chosen draft with one click and attaches it to their proposal delivery email.

---

### 3.4 Journey 4: Inline AI Email Refinement

#### User Objective
Adjust an existing generated draft (e.g., shorten length, add a specific P.S., change urgency) without losing original context or re-entering form data.

#### Journey Details
- **Starting Point**: Active email tab in Step 3 Results Panel.
- **Trigger**: User clicks **"Refine with AI"** button on the metadata bar.
- **Navigation Sequence**:
  1. `RefineInput` prompt bar smoothly expands directly beneath the email compose box.
  2. Quick suggestion chips appear: `"Make it shorter"`, `"Add a P.S. about our webinar"`, `"Make it more urgent"`.
  3. User either clicks a suggestion chip or types custom text: *"Make it shorter and add a P.S. about our upcoming webinar on Thursday"*.
  4. User clicks **"Submit Refinement"** (or presses Enter).
  5. Button displays small inline loading indicator: *"Refining..."*.
  6. API call `POST /api/refine` executes with current email + instruction + dialect.
  7. Upon response, active tab contents smoothly transition to update the subject line, body text, word count, and read time.
- **Recovery & Re-refinement**:
  - User can perform additional refinements sequentially.
  - Dialect rules (`en-GB` or `en-US`) are strictly maintained during refinement.

---

### 3.5 Journey 5: Copy to Clipboard Interaction

#### User Objective
Copy formatted subject line and email body to system clipboard with immediate visual feedback.

#### Journey Details
- **Trigger**: User clicks **"Copy"** button on the active tab metadata bar.
- **Navigation Sequence**:
  1. System copies payload formatted as: `Subject: [subject]\n\n[body]`.
  2. Copy button instantly transforms to success state: Checkmark icon + text **"Copied!"** with green accent (`#10B981`).
  3. After 2.0 seconds, button automatically reverts to initial state: Copy icon + text **"Copy"**.
- **Fallback**:
  - If Clipboard API fails (e.g., restricted browser permissions), fallback selects text area content for manual copying.

---

### 3.6 Journey 6: Rate Limiting & System Recovery

#### User Objective
Gracefully handle demo usage limits (15 requests/hour per IP) and provide clear next steps.

#### Journey Details
- **Trigger**: User submits a generate or refine request after reaching 15 requests in the current hour.
- **Navigation Sequence**:
  1. Backend returns `HTTP 429 Too Many Requests`.
  2. Step 3 displays the `RateLimitBanner` component.
  3. Form submission buttons become disabled.
  4. Banner displays clear text: *"You've reached the demo limit of 15 generations per hour. Please try again later or visit availlogic.com to learn more."*
  5. User can click **"availlogic.com →"** link to navigate back to the main company site.

---

## 4. Navigation & State Summary Matrix

| Screen / Step | Previous State | Trigger / Action | Next State | Transition Effect |
|:---|:---|:---|:---|:---|
| **Step 1: Scenario Selector** | Initial Page Load | Click Scenario Card | Step 2 Context Form Expands | Smooth vertical slide-down |
| **Step 2: Context Form** | Step 1 Selected | Click "Fill with Example Data" | Form fields populate | Instant text population |
| **Step 2: Context Form** | Form Completed | Click "Generate Emails →" | Step 3 Loading State | Scroll to Step 3 + Spinner |
| **Step 3: Results Panel** | Loading State | API Response Received | Tabs & Active Email Displayed | Fade-in content |
| **Step 3: Email Tab** | Tab Active | Click Tab Header | Selected Tab Content Displayed | Instant tab switch |
| **Step 3: Refine Input** | Tab Active | Click "Refine with AI" | Refinement Input Expands | Slide-down prompt bar |
| **Step 3: Refine Input** | Refinement Input Active | Submit Prompt | Active Tab Content Updated | Pulse update transition |
| **Global Header** | Any State | Click Logo or Link | Navigate to availlogic.com | External page navigation |
| **Global Header** | Any State | Click "Start Over" | Step 1 Initial State | Reset inputs & collapse Steps 2/3 |
