---
id: story-10.6
epic: 10
title: V1 Personal Account Component
status: ready
priority: high
points: 2
assignee: unassigned
tags: [component, v1, personal, astro, svelte]
created: 2026-01-15
dependencies: [story-10.4, story-10.5]
blocks: []
---

# Story 10.6: V1 Personal Account Component

## User Story

As a **developer**,
I want **the V1 Personal Account component wrapped for the new routing**,
So that **the control variant shows the current experience**.

## Requirements Covered

- **FR-3.1**: V1 (Control): Personal pages use current light theme design
- Architecture Decision: Hybrid component approach (Astro layouts + Svelte interactive components)

## Acceptance Criteria

### AC 10.6.1: Component Renders Control Variant

**Given** the variant decision is `'control'` or SDK unavailable
**When** the Personal My Account page renders at `/my-account/personal`
**Then** the V1 Personal component is displayed
**And** the existing `AccountDashboard` Svelte component is used

### AC 10.6.2: Light Theme Applied

**Given** the V1 Personal component renders
**When** viewing the page
**Then** the light theme is applied (light background, dark text)
**And** CSS custom properties use light theme values

### AC 10.6.3: Functionality Preserved

**Given** the V1 Personal component renders
**When** interacting with the dashboard
**Then** functionality matches the current `/account` page
**And** all interactive elements work (profile card, account summary, transactions)

### AC 10.6.4: Svelte Hydration

**Given** the V1 Personal component includes Svelte components
**When** the page loads in the browser
**Then** Svelte components hydrate with `client:load`
**And** interactive features are functional

### AC 10.6.5: Demo State Integration

**Given** the user is logged in via demo state
**When** viewing the V1 Personal component
**Then** the user's profile and account data is displayed
**And** the component reads from the existing demo state system

## Technical Notes

### Component Structure

```
src/design/components/AccountDashboard/
├── index.ts                    # Existing exports
├── AccountDashboard.svelte     # Existing main component
├── ProfileCard.svelte          # Existing
├── AccountSummary.svelte       # Existing
├── TransactionList.svelte      # Existing
└── V1/
    └── Personal.astro          # NEW - V1 wrapper
```

### V1 Personal Component (src/design/components/AccountDashboard/V1/Personal.astro)

```astro
---
/**
 * V1 Personal Account Dashboard
 * Control variant for My Account A/B test
 * Wraps existing AccountDashboard Svelte component
 */
import { AccountDashboard } from '../index';

interface Props {
  class?: string;
}

const { class: className = '' } = Astro.props;
---

<section class:list={['v1-personal-dashboard', className]}>
  <header class="dashboard-header">
    <h1 class="text-2xl font-bold text-gray-900">My Account</h1>
    <p class="text-gray-600">Welcome back! Here's your account overview.</p>
  </header>

  <div class="dashboard-content">
    <!--
      Existing AccountDashboard component
      Uses client:load for immediate hydration
      Reads user data from demo state
    -->
    <AccountDashboard client:load />
  </div>
</section>

<style>
  .v1-personal-dashboard {
    /* Use CSS custom properties for theming */
    background-color: var(--bg-secondary, #f8f9fa);
    color: var(--text-primary, #1a1a2e);
  }

  .dashboard-header {
    margin-bottom: 2rem;
  }

  .dashboard-header h1 {
    color: var(--text-primary, #1a1a2e);
  }

  .dashboard-header p {
    color: var(--text-secondary, #6c757d);
  }

  .dashboard-content {
    /* Container for the Svelte dashboard */
  }
</style>
```

### Existing AccountDashboard.svelte

The existing component (no changes needed):

```svelte
<!-- src/design/components/AccountDashboard/AccountDashboard.svelte -->
<script lang="ts">
  import { demoState } from '$lib/demo/state';
  import ProfileCard from './ProfileCard.svelte';
  import AccountSummary from './AccountSummary.svelte';
  import TransactionList from './TransactionList.svelte';

  // Read from demo state
  $: user = $demoState.user;
  $: accounts = $demoState.accounts;
  $: transactions = $demoState.transactions;
</script>

<div class="grid gap-6 md:grid-cols-3">
  <div class="md:col-span-1">
    <ProfileCard {user} />
  </div>
  <div class="md:col-span-2">
    <AccountSummary {accounts} />
    <TransactionList {transactions} />
  </div>
</div>
```

### Route Handler Usage

In `src/pages/my-account/[type].astro`:

```astro
---
import PersonalV1 from '../../design/components/AccountDashboard/V1/Personal.astro';
// ...

const isV2 = decision.enabled && decision.variationKey === 'variant_v2';
---

{accountType === 'personal' && !isV2 && <PersonalV1 />}
```

## Tasks/Subtasks

### Task 1: Create V1 Directory Structure
- [ ] Create `src/design/components/AccountDashboard/V1/` directory
- [ ] Verify existing components still export correctly

### Task 2: Create Personal.astro Wrapper [AC 10.6.1]
- [ ] Create `V1/Personal.astro` file
- [ ] Import `AccountDashboard` from parent index
- [ ] Add dashboard header with title and subtitle
- [ ] Render `AccountDashboard` with `client:load`

### Task 3: Apply Light Theme Styles [AC 10.6.2]
- [ ] Use CSS custom properties for colors
- [ ] Set fallback values for light theme
- [ ] Style header appropriately

### Task 4: Verify Functionality [AC 10.6.3]
- [ ] Test ProfileCard renders
- [ ] Test AccountSummary renders
- [ ] Test TransactionList renders
- [ ] Test all interactive elements

### Task 5: Verify Hydration [AC 10.6.4]
- [ ] Confirm `client:load` directive works
- [ ] Test interactivity after hydration
- [ ] Check no hydration errors in console

### Task 6: Test Demo State Integration [AC 10.6.5]
- [ ] Login with demo user
- [ ] Verify profile data displays
- [ ] Verify account data displays
- [ ] Verify transactions display

## Dev Notes

### Why Astro Wrapper?

The Astro wrapper provides:

1. **Theme context**: Apply theme-specific styles
2. **Layout structure**: Header, content organization
3. **SSR compatibility**: Server-renders the wrapper, client-hydrates Svelte
4. **Flexibility**: Can add server-side data fetching later

### Client Directives

- `client:load` - Hydrate immediately on page load
- `client:idle` - Hydrate when browser is idle
- `client:visible` - Hydrate when component enters viewport

For dashboard, `client:load` ensures immediate interactivity.

### Demo State System

The existing demo state (`src/lib/demo/state.ts`) provides:
- User profile data
- Account balances
- Transaction history
- Login state

V1 components should continue using this system unchanged.

## Dependencies

- **Blocked by**: Story 10.4 (Route Handler), Story 10.5 (Variant Resolution)
- **Blocks**: None (V2 components are independent)
- **Can parallel with**: Story 10.7 (V1 Business), Story 10.8 (Theme System)

## Definition of Done

- [ ] `src/design/components/AccountDashboard/V1/Personal.astro` created
- [ ] Component imports and renders existing `AccountDashboard`
- [ ] Light theme styles applied via CSS custom properties
- [ ] Dashboard header displays correctly
- [ ] All existing functionality preserved
- [ ] Svelte hydration works with `client:load`
- [ ] Demo state integration verified
- [ ] Component accessible from route handler
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/design/components/AccountDashboard/V1/Personal.astro` - New V1 wrapper

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
