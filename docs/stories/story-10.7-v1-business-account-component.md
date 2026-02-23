---
id: story-10.7
epic: 10
title: V1 Business Account Component
status: ready
priority: high
points: 2
assignee: unassigned
tags: [component, v1, business, astro, svelte]
created: 2026-01-15
dependencies: [story-10.4, story-10.5]
blocks: []
---

# Story 10.7: V1 Business Account Component

## User Story

As a **developer**,
I want **the V1 Business Account component**,
So that **business users see the control variant with appropriate content**.

## Requirements Covered

- **FR-3.1**: V1 (Control): Business pages use current light theme design
- Architecture Decision: Hybrid component approach (Astro layouts + Svelte interactive components)

## Acceptance Criteria

### AC 10.7.1: Component Renders Control Variant

**Given** the variant decision is `'control'` or SDK unavailable
**When** the Business My Account page renders at `/my-account/business`
**Then** the V1 Business component is displayed
**And** business-appropriate labels and content are shown

### AC 10.7.2: Light Theme Applied

**Given** the V1 Business component renders
**When** viewing the page
**Then** the light theme is applied (light background, dark text)
**And** CSS custom properties use light theme values

### AC 10.7.3: Business Content Labels

**Given** the V1 Business component renders
**When** viewing the dashboard sections
**Then** labels are business-focused:
  - "Business Account" as title
  - "Business Overview" section
  - "Account Balance" shows business account
  - "Recent Transactions" shows business transactions

### AC 10.7.4: Svelte Hydration

**Given** the V1 Business component includes Svelte components
**When** the page loads in the browser
**Then** Svelte components hydrate with `client:load`
**And** interactive features are functional

### AC 10.7.5: Demo State Integration

**Given** the user is logged in via demo state as business user
**When** viewing the V1 Business component
**Then** business account data is displayed
**And** business transaction history is shown

## Technical Notes

### Component Structure

```
src/design/components/AccountDashboard/
├── index.ts
├── AccountDashboard.svelte
├── ProfileCard.svelte
├── AccountSummary.svelte
├── TransactionList.svelte
└── V1/
    ├── Personal.astro          # Story 10.6
    └── Business.astro          # NEW
```

### V1 Business Component (src/design/components/AccountDashboard/V1/Business.astro)

```astro
---
/**
 * V1 Business Account Dashboard
 * Control variant for My Account A/B test (Business users)
 * Similar structure to Personal but with business-focused labels
 */
import { AccountDashboard } from '../index';

interface Props {
  class?: string;
}

const { class: className = '' } = Astro.props;
---

<section class:list={['v1-business-dashboard', className]}>
  <header class="dashboard-header">
    <h1 class="text-2xl font-bold text-gray-900">Business Account</h1>
    <p class="text-gray-600">Manage your business finances and transactions.</p>
  </header>

  <div class="business-badge">
    <span class="badge">Business</span>
  </div>

  <div class="dashboard-content">
    <!--
      Reuse existing AccountDashboard component
      For V1 Business, we use the same component as Personal
      The component will show business data from demo state
      In V2, Business will have completely different modules
    -->
    <AccountDashboard client:load />
  </div>
</section>

<style>
  .v1-business-dashboard {
    background-color: var(--bg-secondary, #f8f9fa);
    color: var(--text-primary, #1a1a2e);
  }

  .dashboard-header {
    margin-bottom: 1rem;
  }

  .dashboard-header h1 {
    color: var(--text-primary, #1a1a2e);
  }

  .dashboard-header p {
    color: var(--text-secondary, #6c757d);
  }

  .business-badge {
    margin-bottom: 1.5rem;
  }

  .badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    background-color: #1e40af;
    color: white;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    border-radius: 9999px;
  }

  .dashboard-content {
    /* Container for the Svelte dashboard */
  }
</style>
```

### Route Handler Usage

In `src/pages/my-account/[type].astro`:

```astro
---
import PersonalV1 from '../../design/components/AccountDashboard/V1/Personal.astro';
import BusinessV1 from '../../design/components/AccountDashboard/V1/Business.astro';
// ...

const isV2 = decision.enabled && decision.variationKey === 'variant_v2';
---

{accountType === 'personal' && !isV2 && <PersonalV1 />}
{accountType === 'business' && !isV2 && <BusinessV1 />}
```

### V1 Business vs V1 Personal Differences

| Aspect | V1 Personal | V1 Business |
|--------|-------------|-------------|
| Title | "My Account" | "Business Account" |
| Subtitle | "Welcome back!..." | "Manage your business..." |
| Badge | None | "Business" badge |
| Data | Personal accounts | Business accounts |
| Components | Same (AccountDashboard) | Same (AccountDashboard) |

In V1, the main differences are cosmetic (labels). The V2 variants will have completely different module layouts.

## Tasks/Subtasks

### Task 1: Create Business.astro [AC 10.7.1]
- [ ] Create `V1/Business.astro` file
- [ ] Import `AccountDashboard` from parent index
- [ ] Add business-focused header

### Task 2: Add Business Badge [AC 10.7.3]
- [ ] Add "Business" badge element
- [ ] Style badge with business color (blue)

### Task 3: Apply Light Theme Styles [AC 10.7.2]
- [ ] Use CSS custom properties for colors
- [ ] Set fallback values for light theme
- [ ] Match styling consistency with Personal

### Task 4: Update Labels [AC 10.7.3]
- [ ] Set title to "Business Account"
- [ ] Set subtitle to business-focused text
- [ ] Ensure section headings are appropriate

### Task 5: Verify Hydration [AC 10.7.4]
- [ ] Confirm `client:load` directive works
- [ ] Test interactivity after hydration

### Task 6: Test Demo State Integration [AC 10.7.5]
- [ ] Login with business demo user
- [ ] Verify business account data displays
- [ ] Verify business transactions display

## Dev Notes

### Why Same Dashboard Component?

For V1 (control):
- Both Personal and Business use the existing `AccountDashboard`
- The component reads from demo state which provides appropriate data
- Keeping V1 simple reduces implementation complexity
- V2 variants will introduce the differentiated experiences

### Demo State User Types

The demo state system should support user types:

```typescript
// Demo state structure
interface DemoUser {
  id: string;
  name: string;
  accountType: 'personal' | 'business';
  // ...
}
```

The `AccountDashboard` component can check `accountType` if needed, or just show whatever data is in state.

### Future V2 Differentiation

V2 Business will be significantly different:
- Cash flow chart
- Pending invoices
- Business metrics
- Payment reminders

This is why the component structure separates V1 and V2.

## Dependencies

- **Blocked by**: Story 10.4 (Route Handler), Story 10.5 (Variant Resolution)
- **Blocks**: None
- **Can parallel with**: Story 10.6 (V1 Personal), Story 10.8 (Theme System)

## Definition of Done

- [ ] `src/design/components/AccountDashboard/V1/Business.astro` created
- [ ] Component imports and renders existing `AccountDashboard`
- [ ] Business badge displays
- [ ] Business-focused labels and title
- [ ] Light theme styles applied via CSS custom properties
- [ ] Svelte hydration works with `client:load`
- [ ] Demo state integration verified
- [ ] Component accessible from route handler
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/design/components/AccountDashboard/V1/Business.astro` - New V1 Business wrapper

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
