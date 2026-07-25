# Visual Guidelines & Design System: Outreach Generator

> **Status**: Approved / Implementation-Ready  
> **Target Audience**: Frontend Engineers, UI/UX Designers, Design System Engineers  
> **Source Documents**: `docs/PRD.md`, `docs/Idea.md`, `docs/Vision.md`

---

## 1. Design Philosophy & Visual Tone

**Outreach Generator** is designed for modern B2B sales professionals who value efficiency, clarity, and precision. The aesthetic is inspired by premium enterprise SaaS and modern CRM platforms (such as Stripe, Linear, and Notion).

### Design Principles
- **Light-Mode Polish**: Pristine white backgrounds (`#FFFFFF`) coupled with slate surface cards (`#F8FAFC`) to maximize readability.
- **Purposeful Color Accents**: Indigo (`#4F46E5`) as the primary brand accent, signaling energetic performance and digital intelligence without overwhelming content.
- **Typographic Hierarchy**: Dual-font design system utilizing `Inter` for interface structure and `JetBrains Mono` for realistic email compose output.
- **Zero Friction**: Clean, spacious padding, subtle micro-interactions, and instant visual feedback on interactive elements.

---

## 2. Color System

The application strictly adheres to a light-mode palette. Dark mode themes are out of scope.

### 2.1 Core Color Tokens

| Token Name | Hex Code | Tailwind Equivalent | Usage / Application | Contrast Ratio (vs White) |
|:---|:---|:---|:---|:---|
| `color-bg-app` | `#FFFFFF` | `bg-white` | Main application background | 1:1 |
| `color-bg-surface` | `#F8FAFC` | `bg-slate-50` | Card & panel background containers | 1.05:1 |
| `color-bg-active` | `#F5F3FF` | `bg-violet-50` | Selected scenario card & active tab highlight fill | 1.08:1 |
| `color-primary` | `#4F46E5` | `bg-indigo-600` | Primary buttons, active borders, selected step circles | 4.6:1 (WCAG AA) |
| `color-primary-hover` | `#4338CA` | `bg-indigo-700` | Primary button hover state | 5.8:1 |
| `color-primary-light` | `#E0E7FF` | `bg-indigo-100` | Scenario card hover background | 1.2:1 |
| `color-border-subtle`| `#E2E8F0` | `border-slate-200` | Standard card & input borders | 1.3:1 |
| `color-border-hover` | `#818CF8` | `border-indigo-400` | Form input & card hover state borders | 2.5:1 |
| `color-text-primary` | `#0F172A` | `text-slate-900` | Primary headings & subject lines | 19.8:1 (WCAG AAA) |
| `color-text-body` | `#334155` | `text-slate-700` | General body copy & email body text | 10.4:1 (WCAG AAA) |
| `color-text-muted` | `#64748B` | `text-slate-500` | Labels, subtitles, word count metadata | 4.6:1 (WCAG AA) |

### 2.2 Semantic Status Colors

| Token Name | Hex Code | Usage | Example Component |
|:---|:---|:---|:---|
| `color-success` | `#10B981` | Copy clipboard success state | `CopyButton` ("Copied!") |
| `color-warning-bg` | `#FEF3C7` | Rate limit warning fill | `RateLimitBanner` background |
| `color-warning-border`| `#F59E0B` | Rate limit warning border | `RateLimitBanner` border |
| `color-warning-text` | `#92400E` | Rate limit warning text | `RateLimitBanner` text |
| `color-error` | `#EF4444` | Validation error & API failure | Required field error borders |

---

## 3. Typography System

### 3.1 Font Families
- **Primary Interface Font**: `Inter`, `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `sans-serif`.
- **Email Output Monospace Font**: `"JetBrains Mono"`, `ui-monospace`, `SFMono-Regular`, `Menlo`, `Monaco`, `Consolas`, `monospace`.

### 3.2 Type Scale & Hierarchy

| Role | Font Family | Size | Weight | Line Height | CSS Class |
|:---|:---|:---|:---|:---|:---|
| **App Title** | `Inter` | 20px (1.25rem) | Bold (700) | 1.2 | `text-xl font-bold text-slate-900` |
| **Section Header (H2)** | `Inter` | 18px (1.125rem) | Semi-Bold (600) | 1.3 | `text-lg font-semibold text-slate-900` |
| **Card Title** | `Inter` | 16px (1.0rem) | Semi-Bold (600) | 1.4 | `text-base font-semibold text-slate-900` |
| **Form Label** | `Inter` | 14px (0.875rem) | Medium (500) | 1.4 | `text-sm font-medium text-slate-700` |
| **Body Copy** | `Inter` | 14px (0.875rem) | Normal (400) | 1.5 | `text-sm text-slate-700 leading-normal` |
| **Email Compose Output** | `JetBrains Mono`| 14px (0.875rem) | Normal (400) | 1.6 | `font-mono text-sm text-slate-800 leading-relaxed` |
| **Metadata & Subtitle** | `Inter` | 12px (0.75rem) | Normal (400) | 1.4 | `text-xs text-slate-500` |

---

## 4. Spacing, Grid & Elevation

### 4.1 Spacing Scale (8pt Grid)
- `space-1`: 4px
- `space-2`: 8px
- `space-3`: 12px
- `space-4`: 16px
- `space-6`: 24px
- `space-8`: 32px
- `space-12`: 48px

### 4.2 Elevation & Shadows
- **Card Flat Default**: `shadow-none border border-slate-200`
- **Card Hover Elevation**: `shadow-sm border-indigo-300 transition-all duration-200`
- **Selected Card Elevation**: `shadow-md shadow-indigo-100 border-2 border-indigo-600`
- **Dropdown / Floating Elevation**: `shadow-lg shadow-slate-200/50 border border-slate-200`

---

## 5. Standardized UI Components

### 5.1 Buttons

#### Primary Solid Button (`Generate Emails`)
- **Background**: `#4F46E5` (Indigo-600)
- **Text Color**: `#FFFFFF`
- **Padding**: 12px vertical, 24px horizontal (`py-3 px-6`)
- **Border Radius**: 8px (`rounded-lg`)
- **Hover State**: `#4338CA` (Indigo-700), subtle upward translation (`-translate-y-0.5`)
- **Disabled State**: `#A5B4FC` (Indigo-300), cursor `not-allowed`.

#### Secondary Outline Button (`Fill with Example Data`)
- **Background**: `#FFFFFF`
- **Text Color**: `#4F46E5`
- **Border**: 1px solid `#CBD5E1` (Slate-300)
- **Hover State**: `#F8FAFC` (Slate-50), border `#818CF8` (Indigo-400)

### 5.2 Form Inputs & Textareas

- **Background**: `#FFFFFF`
- **Border**: 1px solid `#CBD5E1` (Slate-300), rounded 6px (`rounded-md`).
- **Focus State**: Indigo ring (`ring-2 ring-indigo-500 ring-offset-1`), border `#4F46E5`.
- **Error State**: Red border (`border-red-500`), pink tint fill (`bg-red-50/30`), inline red error text.

### 5.3 Step Indicators (`StepIndicator`)

- **Numbered Circles**: 32px diameter circle.
- **Active Step**: `#4F46E5` fill, white bold text.
- **Completed Step**: `#10B981` fill, checkmark icon.
- **Future Step**: `#E2E8F0` fill, `#64748B` text.
- **Connecting Lines**: 2px horizontal/vertical border line.

---

## 6. Accessibility & Responsiveness Guidelines

### 6.1 WCAG 2.1 AA Compliance Requirements
- **Color Contrast**: All body text and label text maintain minimum 4.5:1 contrast against white backgrounds. Primary buttons maintain 4.6:1 contrast.
- **Focus Indicators**: All interactive elements (buttons, inputs, cards, tabs) feature highly visible focus rings (`focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none`).
- **Screen Reader Accessibility**:
  - Step indicators use `aria-current="step"`.
  - Tab list uses `role="tablist"`, `role="tab"`, and `aria-selected`.
  - Icon buttons include `aria-label` attributes.

### 6.2 Touch Targets & Mobile Adaptability
- Minimum touch target height for mobile controls is **44px x 44px**.
- Mobile tab bar supports smooth touch panning (`overflow-x-auto scrollbar-none`).
