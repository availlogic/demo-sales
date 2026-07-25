# UI Layouts & Structural Specifications: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Audience**: Frontend Engineers, Responsive Design Specialists, QA Engineers  
> **Source Documents**: `docs/PRD.md`, `docs/Idea.md`, `docs/Screen-Specs.md`, `docs/Visual-Guidelines.md`

---

## 1. Page Region Hierarchy

The application is structured into 5 vertical layout regions constrained within a max-width container (`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8`):

```
┌─────────────────────────────────────────────────────────────────────────┐
│ REGION 1: Global Header / Topbar (Sticky Top, Full Width)              │
├─────────────────────────────────────────────────────────────────────────┤
│ REGION 2: Hero & Intro Header Banner (Centered Intro Copy)             │
├─────────────────────────────────────────────────────────────────────────┤
│ REGION 3: Step 1 Scenario Cards Grid (3 Cards: Cold, Follow-up, Prop)   │
├─────────────────────────────────────────────────────────────────────────┤
│ REGION 4: Step 2 Context Form Panel (Dynamic Form + Pre-fill + Dialect)│
├─────────────────────────────────────────────────────────────────────────┤
│ REGION 5: Step 3 Results Panel (Tabs + Compose Card + Copy + Refine)   │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Responsive Wireframe Specifications

### 2.1 Desktop Layout Wireframe (>=1024px)

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│  [AvailLogic Logo -> availlogic.com]           Outreach Generator           [availlogic.com →]  │
├─────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                 │
│  ┌─ Intro Banner ─────────────────────────────────────────────────────────────────────────────┐ │
│  │  Generate personalised sales emails in seconds. Choose your scenario, add context, and     │ │
│  │  instantly receive 3 draft versions in your preferred dialect.                             │ │
│  └────────────────────────────────────────────────────────────────────────────────────────────┘ │
│                                                                                                 │
│  ┌─ Step 1: Choose Scenario ──────────────────────────────────────────────────────────────────┐ │
│  │                                                                                            │ │
│  │  ┌───────────────────────┐   ┌───────────────────────┐   ┌──────────────────────────────┐  │ │
│  │  │  [Mail Icon]          │   │  [Calendar Icon]      │   │  [FileText Icon]             │  │ │
│  │  │  Cold Outreach        │   │  Meeting Follow-up    │   │  Proposal Cover Email        │  │ │
│  │  │  First contact with   │   │  After a sales call   │   │  Send alongside a            │  │ │
│  │  │  a new prospect       │   │  or discovery meeting │   │  proposal document           │  │ │
│  │  └───────────────────────┘   └───────────────────────┘   └──────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────────────────────────────┘ │
│                                                                                                 │
│  ┌─ Step 2: Add Context ──────────────────────────────────────────────────────────────────────┐ │
│  │                                                                                            │ │
│  │  Target Dialect: (•) British English (en-GB)   ( ) American English (en-US)                │ │
│  │                                                                                            │ │
│  │  ┌─ Column 1 ──────────────────────────────┐ ┌─ Column 2 ────────────────────────────────┐ │ │
│  │  │ Prospect Name *                         │ │ Company Name *                             │ │ │
│  │  │ [ e.g. Sarah Chen                     ] │ │ [ e.g. Meridian Logistics                ] │ │ │
│  │  │                                         │ │                                            │ │ │
│  │  │ Industry *                              │ │ Desired Action *                           │ │ │
│  │  │ [ Select Industry...                 ▼] │ │ [ Select Desired Action...              ▼] │ │ │
│  │  └─────────────────────────────────────────┘ └────────────────────────────────────────────┘ │ │
│  │                                                                                            │ │
│  │  Your Product / Service * (max 300 chars)                                                  │ │
│  │  [ AI-powered workflow automation that eliminates manual data entry...                    ] │ │
│  │                                                                                            │ │
│  │  Your Name *                                                                               │ │
│  │  [ e.g. Alex Johnson                                                                      ] │ │
│  │                                                                                            │ │
│  │  [ Fill with Example Data ]                                       [ Generate Emails → ]    │ │
│  └────────────────────────────────────────────────────────────────────────────────────────────┘ │
│                                                                                                 │
│  ┌─ Step 3: Results ──────────────────────────────────────────────────────────────────────────┐ │
│  │                                                                                            │ │
│  │  [ Professional ]  [ Conversational ]  [ Direct ]                 <- Underline Tab Switcher│ │
│  │  ┌─ Email Compose Card Container ────────────────────────────────────────────────────────┐ │ │
│  │  │ Subject: Streamlining Operations at Meridian Logistics                                │ │ │
│  │  │ ───────────────────────────────────────────────────────────────────────────────────── │ │ │
│  │  │ Dear Ms. Chen,                                                                        │ │ │
│  │  │                                                                                       │ │ │
│  │  │ I noticed that Meridian Logistics has been expanding operations across regional       │ │ │
│  │  │ distribution centers...                                                               │ │ │
│  │  │                                                                                       │ │ │
│  │  │ Best regards,                                                                         │ │ │
│  │  │ Alex Johnson                                                                          │ │ │
│  │  └───────────────────────────────────────────────────────────────────────────────────────┘ │ │
│  │                                                                                            │ │
│  │  Words: 142  |  Read time: ~30s                      [ Copy ]  [ Refine with AI ]         │ │
│  │                                                                                            │ │
│  │  ┌─ Refinement Input (Expanded when Refine clicked) ─────────────────────────────────────┐ │ │
│  │  │ How would you like to adjust this email?                                              │ │ │
│  │  │ [ e.g. Make it shorter and add a P.S. about our webinar                              ] │ │ │
│  │  │ Quick suggestions: [ Make it shorter ]  [ Add a P.S. ]  [ Make it more urgent ]        │ │ │
│  │  │                                                           [ Submit Refinement ]       │ │ │
│  │  └───────────────────────────────────────────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 2.2 Mobile Layout Wireframe (<768px)

On mobile viewports, multi-column card grids stack vertically into single-column full-width touch targets, and the results tab switcher turns into a horizontal scrollable bar.

```
┌─────────────────────────────────────────┐
│ [Logo] Outreach Generator [availlogic→] │
├─────────────────────────────────────────┤
│                                         │
│ ┌─ Step 1: Choose Scenario ───────────┐ │
│ │                                     │ │
│ │ ┌─────────────────────────────────┐ │ │
│ │ │ [Mail] Cold Outreach            │ │ │
│ │ │ First contact with new prospect │ │ │
│ │ └─────────────────────────────────┘ │ │
│ │ ┌─────────────────────────────────┐ │ │
│ │ │ [Calendar] Meeting Follow-up    │ │ │
│ │ │ After a call or meeting         │ │ │
│ │ └─────────────────────────────────┘ │ │
│ │ ┌─────────────────────────────────┐ │ │
│ │ │ [FileText] Proposal Cover       │ │ │
│ │ │ Send with a proposal doc        │ │ │
│ │ └─────────────────────────────────┘ │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─ Step 2: Add Context ───────────────┐ │
│ │ Dialect:                             │ │
│ │ (•) British (en-GB)  ( ) US (en-US) │ │
│ │                                     │ │
│ │ Prospect Name *                     │ │
│ │ [ Sarah Chen                      ] │ │
│ │                                     │ │
│ │ Company Name *                      │ │
│ │ [ Meridian Logistics              ] │ │
│ │                                     │ │
│ │ [ Fill with Example Data ]          │ │
│ │ [ Generate Emails → ] (Full Width)  │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─ Step 3: Results ───────────────────┐ │
│ │ [< Scroll Tabs: Pro | Conv | Direct >]│
│ │ ┌─────────────────────────────────┐ │ │
│ │ │ Subject: Streamlining...        │ │ │
│ │ │                                 │ │ │
│ │ │ Dear Ms. Chen,                  │ │ │
│ │ │ ...                             │ │ │
│ │ └─────────────────────────────────┘ │ │
│ │ Words: 142 | ~30s                   │ │
│ │ [ Copy ] (Full Width)               │ │
│ │ [ Refine with AI ] (Full Width)     │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

---

## 3. Responsive Breakpoint Specification

| Breakpoint Name | Media Query Boundary | Layout Adjustments | Step 1 Grid | Form Grid | Action Buttons | Tab Switcher |
|:---|:---|:---|:---|:---|:---|:---|
| **Desktop Large** | `>= 1280px` (`xl`) | Container width `1024px`. Full spacing (32px padding). | 3 Columns | 2 Columns | Inline horizontal | Horizontal underline |
| **Desktop Standard**| `1024px - 1279px` (`lg`) | Container width `960px`. 24px padding. | 3 Columns | 2 Columns | Inline horizontal | Horizontal underline |
| **Tablet** | `768px - 1023px` (`md`) | Single column page layout. 20px padding. | 3 Columns | 1 Column | Stacked / Full width | Horizontal underline |
| **Mobile** | `< 768px` (`sm`) | Stacked layout. 16px padding. 44px min touch targets. | 1 Column | 1 Column | Stacked full width | Scrollable horizontal bar |

---

## 4. Navigation & Structural Components

### 4.1 Global Navigation (`Topbar`)
- **Position**: Sticky top (`sticky top-0 z-50`).
- **Background**: `#FFFFFF` with backdrop blur (`backdrop-blur-md bg-white/90`).
- **Border**: Bottom border `border-b border-slate-200`.
- **Z-Index**: `z-50` to stay above scrolling context form & email cards.

### 4.2 Local Tab Navigation (`ResultsPanel` Tab Bar)
- **Position**: Top of Step 3 Results Container.
- **Underline Highlight Transition**: 200ms ease-in-out transition.
- **Keyboard Navigation**:
  - `Left Arrow` / `Right Arrow`: Cycle through Professional -> Conversational -> Direct tabs.
  - `Space` / `Enter`: Activate focused tab.
