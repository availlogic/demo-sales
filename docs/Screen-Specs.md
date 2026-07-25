# Screen Specifications: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Audience**: Frontend Engineers, UX Engineers, QA Engineers, Product Managers  
> **Source Documents**: `docs/PRD.md`, `docs/Idea.md`, `docs/User-Flows.md`

---

## 1. Overview & Page Architecture

**Outreach Generator** is built as a single-page web application featuring 5 core component regions:

1. **Header / Topbar (`Topbar`)**
2. **Intro Header Banner (`IntroBanner`)**
3. **Step 1: Scenario Selector (`ScenarioSelector`)**
4. **Step 2: Context Form (`ContextForm`)**
5. **Step 3: Results Panel & Inline Refinement (`ResultsPanel`, `EmailTab`, `RefineInput`)**

---

## 2. Component Specifications

### 2.1 Topbar Component (`Topbar`)

#### Overview
- **Purpose**: Establishes brand context, displays application title, and provides navigation back to the primary corporate website.
- **User Goals**: Instantly identify the application and retain easy navigation back to `availlogic.com`.

#### Layout & Hierarchy
- **Desktop (>=1024px)**: Horizontal bar, 64px height. Logo on far left, centered title `"Outreach Generator"`, exit link `"availlogic.com →"` on far right.
- **Tablet (768px-1023px)**: 56px height, adjusted horizontal padding (24px).
- **Mobile (<768px)**: 56px height, logo icon on left, title left-aligned/centered, exit link collapsed to `"availlogic.com"`.

#### Component Behavior & Interactions
- Logo click navigates to `https://availlogic.com`.
- Exit link click navigates to `https://availlogic.com`.

#### States
- **Default**: White background (`#FFFFFF`), subtle bottom border (`#E2E8F0`).
- **Hover**: Exit link underlines on hover with primary accent color (`#4F46E5`).

---

### 2.2 Step 1: Scenario Selector (`ScenarioSelector` & `ScenarioCard`)

#### Overview
- **Purpose**: Allows users to select their current sales communication touchpoint.
- **User Goals**: Choose between Cold Outreach, Post-Meeting Follow-up, and Proposal Cover Email with zero ambiguity.

#### Layout & Hierarchy
- **Desktop**: 3-column grid layout (`grid-cols-3`, 24px gap).
- **Tablet**: 3-column grid layout (`grid-cols-3`, 16px gap).
- **Mobile**: Stacked single-column layout (`grid-cols-1`, 12px gap).

#### Card Options & Specs

##### Card 1: Cold Outreach
- **Icon**: `Mail` icon (Lucide React)
- **Title**: `"Cold Outreach"`
- **Subtitle**: `"First contact with a new prospect"`
- **Value**: `"cold-outreach"`

##### Card 2: Post-Meeting Follow-up
- **Icon**: `Calendar` icon (Lucide React)
- **Title**: `"Post-Meeting Follow-up"`
- **Subtitle**: `"After a sales call or discovery meeting"`
- **Value**: `"follow-up"`

##### Card 3: Proposal Cover Email
- **Icon**: `FileText` icon (Lucide React)
- **Title**: `"Proposal Cover Email"`
- **Subtitle**: `"Send alongside a proposal document"`
- **Value**: `"proposal"`

#### Component Behavior & Interactions
- Clicking any card selects it, highlights it, and triggers Step 2 form expansion.
- Switching selected card dynamically resets and updates Step 2 form fields.

#### Card States
- **Unselected / Normal**: White background (`#FFFFFF`), slate border (`#E2E8F0`), gray icon (`#64748B`).
- **Hover**: Light indigo background (`#F8FAFC`), indigo border (`#818CF8`), cursor pointer.
- **Selected / Active**: Violet background (`#F5F3FF`), solid Indigo border (`#4F46E5`, 2px), Indigo icon (`#4F46E5`), subtle shadow (`0 4px 6px -1px rgba(79, 70, 229, 0.1)`).

---

### 2.3 Step 2: Context Collection (`ContextForm`)

#### Overview
- **Purpose**: Collects targeted prospect and seller context for AI email generation.
- **User Goals**: Input key details manually or click "Fill with Example Data" to populate instantly.

#### Common Controls (All Scenarios)

##### Dialect Selector (`DialectToggle`)
- **Type**: Segmented Radio Control
- **Options**:
  - `British English (en-GB)` (Default)
  - `American English (en-US)`
- **Behavior**: Toggling dialect updates the global form state. Generated text strictly conforms to selected dialect spelling rules (e.g. `optimise` vs `optimize`, `favour` vs `favor`).

#### Dynamic Form Field Schemas

##### Cold Outreach Form Fields
| Field Name | Component Type | Required | Max Length | Label & Placeholder | Validation Rule |
|:---|:---|:---|:---|:---|:---|
| `prospectName` | Input (Text) | Yes | 100 | Label: "Prospect Name *" <br> Placeholder: "e.g. Sarah Chen" | Cannot be empty |
| `prospectTitle` | Input (Text) | No | 100 | Label: "Prospect Title" <br> Placeholder: "e.g. Head of Operations" | Optional |
| `companyName` | Input (Text) | Yes | 100 | Label: "Company Name *" <br> Placeholder: "e.g. Meridian Logistics" | Cannot be empty |
| `industry` | Select Dropdown | Yes | N/A | Label: "Industry *" <br> Options: Technology, Healthcare, Finance, Retail, Manufacturing, Professional Services, Other | Must select valid option |
| `productService` | Textarea | Yes | 300 | Label: "Your Product / Service *" <br> Placeholder: "Briefly describe what you offer..." | Cannot be empty, max 300 chars |
| `valueProposition` | Textarea | No | 200 | Label: "Key Value Proposition" <br> Placeholder: "What specific problem do you solve for them?" | Max 200 chars |
| `desiredAction` | Select Dropdown | Yes | N/A | Label: "Desired Action *" <br> Options: Book a meeting, Start a free trial, View a demo, Request a proposal | Must select valid option |
| `senderName` | Input (Text) | Yes | 100 | Label: "Your Name *" <br> Placeholder: "e.g. Alex Johnson" | Cannot be empty |

##### Post-Meeting Follow-up Form Fields
| Field Name | Component Type | Required | Max Length | Label & Placeholder | Validation Rule |
|:---|:---|:---|:---|:---|:---|
| `prospectName` | Input (Text) | Yes | 100 | Label: "Prospect Name *" <br> Placeholder: "e.g. Sarah Chen" | Cannot be empty |
| `companyName` | Input (Text) | Yes | 100 | Label: "Company Name *" <br> Placeholder: "e.g. Meridian Logistics" | Cannot be empty |
| `meetingSummary` | Textarea | Yes | 500 | Label: "Meeting Summary *" <br> Placeholder: "Key points discussed in the meeting..." | Cannot be empty, max 500 chars |
| `actionItems` | Textarea | Yes | 300 | Label: "Action Items *" <br> Placeholder: "What was agreed as next steps?" | Cannot be empty, max 300 chars |
| `timeline` | Input (Text) | No | 100 | Label: "Timeline" <br> Placeholder: "e.g. Proposal by end of week" | Optional |
| `senderName` | Input (Text) | Yes | 100 | Label: "Your Name *" <br> Placeholder: "e.g. Alex Johnson" | Cannot be empty |

##### Proposal Cover Email Form Fields
| Field Name | Component Type | Required | Max Length | Label & Placeholder | Validation Rule |
|:---|:---|:---|:---|:---|:---|
| `prospectName` | Input (Text) | Yes | 100 | Label: "Prospect Name *" <br> Placeholder: "e.g. Sarah Chen" | Cannot be empty |
| `companyName` | Input (Text) | Yes | 100 | Label: "Company Name *" <br> Placeholder: "e.g. Meridian Logistics" | Cannot be empty |
| `projectSummary` | Textarea | Yes | 400 | Label: "Project Summary *" <br> Placeholder: "Brief description of the proposed project..." | Cannot be empty, max 400 chars |
| `keyBenefits` | Textarea | No | 300 | Label: "Key Benefits" <br> Placeholder: "Top 2-3 benefits for the client" | Max 300 chars |
| `budgetRange` | Input (Text) | No | 100 | Label: "Budget Range" <br> Placeholder: "e.g. GBP 15,000 - 25,000" | Optional |
| `timeline` | Input (Text) | No | 100 | Label: "Timeline" <br> Placeholder: "e.g. 8-12 weeks" | Optional |
| `senderName` | Input (Text) | Yes | 100 | Label: "Your Name *" <br> Placeholder: "e.g. Alex Johnson" | Cannot be empty |

#### Form Action Controls

##### "Fill with Example Data" Button
- **Style**: Secondary Outline Button (Slate border, white fill, slate text `#4F46E5`).
- **Behavior**: Populates scenario-specific inputs with pre-tested realistic example data from `src/data/exampleData.ts`. Clears validation error highlights.

##### "Generate Emails →" Button
- **Style**: Primary Solid Button (Indigo background `#4F46E5`, white text `#FFFFFF`, rounded-lg, hover `#4338CA`).
- **Behavior**: Validates all inputs. If valid, triggers API call `POST /api/generate` and displays Step 3 loading state.

---

### 2.4 Step 3: Results Panel (`ResultsPanel` & `EmailTab`)

#### Overview
- **Purpose**: Displays 3 generated email variations (Professional, Conversational, Direct) in a tabbed interface styled like an email compose window.
- **User Goals**: Compare tone variations, inspect subject line & body copy, view word counts, copy email contents, and refine results.

#### Layout & Structural Components

##### Loading State
- Displays when request is pending.
- Centered layout containing an animated SVG spinner and text: *"Crafting 3 email versions..."*.

##### Tab Switcher Bar
- **Tabs**:
  - `Professional` (Tab 1, default active)
  - `Conversational` (Tab 2)
  - `Direct` (Tab 3)
- **Styling**: Underline style tabs. Active tab has an Indigo underline (`#4F46E5`, 2px height) and bold text (`#4F46E5`). Inactive tabs have slate text (`#64748B`).
- **Mobile Responsive**: Scrollable horizontal tab bar on mobile screens (<768px).

##### Email Compose Window Card
- **Styling**: Styled to resemble an email client compose window.
- **Background**: Pure white (`#FFFFFF`).
- **Border**: Slate border (`#CBD5E1`, 1px).
- **Typography**: Monospace font (`JetBrains Mono`, `ui-monospace`) for realistic email formatting.
- **Header Section**:
  - `Subject:` line highlighted with semi-bold font (`font-semibold text-slate-900`).
- **Body Section**:
  - Multi-paragraph email body with comfortable line-height (`leading-relaxed`).
  - Rendered strictly in user-selected dialect (`en-GB` or `en-US`).

##### Metadata & Action Bar
- Positioned directly beneath the email compose box.
- **Elements**:
  - `Word Count`: Text display (e.g. `Words: 142`)
  - `Estimated Read Time`: Text display (e.g. `Read time: ~30s`)
  - `Copy Button`: One-click copy control with temporary visual feedback.
  - `Refine Button`: Toggle button to expand/collapse `RefineInput`.

---

### 2.5 Refinement Module (`RefineInput`)

#### Overview
- **Purpose**: Provides prompt-driven inline AI email adjustments without re-entering form data.

#### Component Structure & Interactions
- **Prompt Input**: Text field with placeholder: *"How would you like to adjust this email?"*.
- **Quick Suggestion Chips**: Clickable prompt pills:
  - `"Make it shorter"`
  - `"Add a P.S. about our webinar"`
  - `"Make it more urgent"`
- **Submission Action**: Clicking `"Submit Refinement"` or pressing Enter triggers `POST /api/refine`.
- **Loading Feedback**: Button text changes to `"Refined"` with loading spinner.
- **Response Handling**: Updates active tab contents directly upon completion.

---

### 2.6 Rate Limit Banner (`RateLimitBanner`)

#### Overview
- **Purpose**: Notifies users when they have reached the demo rate limit (15 requests/hour per IP).

#### Visual & Functional Specs
- **Style**: Amber/Orange warning banner (`#FEF3C7` background, `#D97706` border, `#92400E` text).
- **Icon**: `AlertTriangle` icon (Lucide React).
- **Text**: `"You've reached the maximum number of email generations for this demo session (15 requests/hour)."`
- **Action**: Provides link `"Contact AvailLogic for Enterprise Customization →"` linking to `https://availlogic.com`.

---

## 3. Comprehensive State Matrix

| State ID | State Name | Trigger Condition | Visual Indicators | UI Controls Availability |
|:---|:---|:---|:---|:---|
| **S01** | Initial Load | Page first opened | Step 1 active; Steps 2 & 3 collapsed | Step 1 cards clickable |
| **S02** | Scenario Selected | Click Scenario Card | Selected Card highlighted; Step 2 form expanded | Form fields & Pre-fill active |
| **S03** | Form Pre-filled | Click "Fill with Example Data" | Inputs populated with sample data | All inputs editable; Generate active |
| **S04** | Form Invalid | Click "Generate Emails" with empty required inputs | Input borders red (`#EF4444`); Inline error message | Generate button stays enabled |
| **S05** | Generating API Call | Form valid; Request pending | Step 3 Spinner active: *"Crafting 3 email versions..."* | Form controls disabled during load |
| **S06** | Results Displayed | API returns 200 OK | Step 3 renders 3 tabs; Professional active | Copy, Refine, Tab switch active |
| **S07** | Copy Success | Click "Copy" button | Button turns green (`#10B981`) with `"Copied!"` text for 2s | Returns to normal after 2s |
| **S08** | Refine Expanding | Click "Refine with AI" | `RefineInput` prompt expands below compose box | Input field focused; Chips clickable |
| **S09** | Refining API Call | Refinement prompt submitted | Button displays *"Refining..."* spinner | Refine input disabled during call |
| **S10** | Refined Displayed | Refine API returns 200 OK | Active tab copy updates; transition effect | Updated word count & copy ready |
| **S11** | Rate Limited | API returns HTTP 429 | `RateLimitBanner` displays in Step 3 | Generate & Refine disabled |
| **S12** | API Error | API returns HTTP 500 | Toast alert: *"Generation failed. Please try again."* | Retain form inputs; retry enabled |
