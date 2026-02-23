---
id: story-10.4
epic: 10
title: My Account Route Handler
status: ready
priority: critical
points: 3
assignee: unassigned
tags: [fx, routing, astro, pages]
created: 2026-01-15
dependencies: [story-10.1, story-10.2]
blocks: [story-10.5, story-10.6, story-10.7]
---

# Story 10.4: My Account Route Handler

## User Story

As a **developer**,
I want **a dynamic route handler for My Account pages**,
So that **/my-account/personal and /my-account/business are served with variant support**.

## Requirements Covered

- **FR-3.1**: V1 (Control): Personal and Business pages use current light theme design
- **FR-3.2**: V2: Both pages use dark mode / inverted color theme
- Architecture Decision: Route structure `/my-account/[type]`

## Acceptance Criteria

### AC 10.4.1: Personal Route

**Given** the URL is `/my-account/personal`
**When** the route handler executes
**Then** the page renders with `accountType="personal"`
**And** the correct Personal variant component is loaded
**And** the page title is "Personal Account | Mosaic Bank"

### AC 10.4.2: Business Route

**Given** the URL is `/my-account/business`
**When** the route handler executes
**Then** the page renders with `accountType="business"`
**And** the correct Business variant component is loaded
**And** the page title is "Business Account | Mosaic Bank"

### AC 10.4.3: Invalid Type Handling

**Given** the URL is `/my-account/invalid` (not personal or business)
**When** the route handler executes
**Then** the user is redirected to `/404`
**And** no variant resolution is attempted

### AC 10.4.4: Static Paths Generation

**Given** the route uses `[type]` parameter
**When** Astro builds the site
**Then** `getStaticPaths()` returns paths for 'personal' and 'business'
**And** no 404 errors occur for valid paths

### AC 10.4.5: Legacy Route Redirect

**Given** a user visits the legacy `/account` URL
**When** the page loads
**Then** they are redirected to `/my-account/personal`
**And** the redirect is a 301 (permanent)

## Technical Notes

### Route Handler (src/pages/my-account/[type].astro)

```astro
---
/**
 * My Account Page with A/B Testing
 * Routes: /my-account/personal, /my-account/business
 * Supports FX-based variant resolution (V1/V2)
 */
import Layout from '../../layouts/Layout.astro';
import { resolveVariant } from '../../optimizely';
import type { AccountType } from '../../optimizely';

// V1 Components (Control)
import PersonalV1 from '../../design/components/AccountDashboard/V1/Personal.astro';
import BusinessV1 from '../../design/components/AccountDashboard/V1/Business.astro';

// V2 Components (Variant)
import PersonalV2 from '../../design/components/AccountDashboard/V2/Personal.astro';
import BusinessV2 from '../../design/components/AccountDashboard/V2/Business.astro';

// Debug panel (dev mode only)
import FXDebugPanel from '../../components/debug/FXDebugPanel.astro';

// Define valid account types
const VALID_TYPES: AccountType[] = ['personal', 'business'];

// Static paths for SSG
export function getStaticPaths() {
  return [
    { params: { type: 'personal' } },
    { params: { type: 'business' } },
  ];
}

// Get route parameter
const { type } = Astro.params;

// Validate type parameter
if (!type || !VALID_TYPES.includes(type as AccountType)) {
  return Astro.redirect('/404', 302);
}

const accountType = type as AccountType;

// Resolve variant from FX
const FLAG_KEY = 'my_account_experiment';
const decision = await resolveVariant(Astro, FLAG_KEY, accountType);

// Determine which variant to render
const isV2 = decision.enabled && decision.variationKey === 'variant_v2';
const theme = isV2 ? 'dark' : 'light';

// Page metadata
const titles: Record<AccountType, string> = {
  personal: 'Personal Account',
  business: 'Business Account',
};

const descriptions: Record<AccountType, string> = {
  personal: 'View your personal account balance, transactions, and insights.',
  business: 'Manage your business account, cash flow, and invoices.',
};

const title = titles[accountType];
const description = descriptions[accountType];

// Check if dev mode for debug panel
const showDebugPanel = import.meta.env.OPTIMIZELY_DEV_MODE === 'true';
---

<Layout title={title} description={description}>
  <div class={`min-h-screen pt-24 pb-12 theme-${theme}`}>
    <div class="max-w-7xl mx-auto px-6">
      {/* Render appropriate component based on variant and type */}
      {accountType === 'personal' && !isV2 && <PersonalV1 />}
      {accountType === 'personal' && isV2 && <PersonalV2 />}
      {accountType === 'business' && !isV2 && <BusinessV1 />}
      {accountType === 'business' && isV2 && <BusinessV2 />}
    </div>
  </div>

  {/* Debug panel for development */}
  {showDebugPanel && (
    <FXDebugPanel
      decision={decision}
      accountType={accountType}
      theme={theme}
    />
  )}
</Layout>

<style>
  /* Theme container styles */
  .theme-light {
    --bg-primary: #ffffff;
    --bg-secondary: #f8f9fa;
    --text-primary: #1a1a2e;
    --text-secondary: #6c757d;
    --accent: #0066cc;
    background-color: var(--bg-secondary);
    color: var(--text-primary);
  }

  .theme-dark {
    --bg-primary: #1a1a2e;
    --bg-secondary: #16213e;
    --text-primary: #eaeaea;
    --text-secondary: #a0a0a0;
    --accent: #00d9ff;
    background-color: var(--bg-secondary);
    color: var(--text-primary);
  }
</style>
```

### Legacy Route Redirect (src/pages/account.astro)

Update existing file:

```astro
---
/**
 * Legacy My Account route
 * Redirects to new /my-account/personal route
 */
return Astro.redirect('/my-account/personal', 301);
---
```

### Directory Structure

```
src/pages/
├── account.astro           # Legacy redirect
└── my-account/
    └── [type].astro        # Dynamic route handler
```

### Component Mapping

| Variant | Type | Component |
|---------|------|-----------|
| control | personal | PersonalV1.astro |
| control | business | BusinessV1.astro |
| variant_v2 | personal | PersonalV2.astro |
| variant_v2 | business | BusinessV2.astro |

## Tasks/Subtasks

### Task 1: Create Route Directory [AC 10.4.1, AC 10.4.2]
- [ ] Create `src/pages/my-account/` directory
- [ ] Create `src/pages/my-account/[type].astro` file

### Task 2: Implement getStaticPaths [AC 10.4.4]
- [ ] Export `getStaticPaths()` function
- [ ] Return paths for 'personal' and 'business'

### Task 3: Implement Type Validation [AC 10.4.3]
- [ ] Define `VALID_TYPES` array
- [ ] Extract `type` from `Astro.params`
- [ ] Redirect to /404 if type invalid

### Task 4: Add Variant Resolution [AC 10.4.1, AC 10.4.2]
- [ ] Import `resolveVariant` from optimizely
- [ ] Call `resolveVariant(Astro, FLAG_KEY, accountType)`
- [ ] Determine `isV2` from decision
- [ ] Set `theme` based on variant

### Task 5: Implement Component Rendering
- [ ] Import V1 and V2 components (placeholders initially)
- [ ] Conditionally render based on accountType and isV2
- [ ] Apply theme class to container

### Task 6: Add Page Metadata
- [ ] Define titles for each account type
- [ ] Define descriptions for each account type
- [ ] Pass to Layout component

### Task 7: Add Theme Styles
- [ ] Add `.theme-light` CSS custom properties
- [ ] Add `.theme-dark` CSS custom properties
- [ ] Apply background and text colors

### Task 8: Update Legacy Route [AC 10.4.5]
- [ ] Modify `src/pages/account.astro`
- [ ] Add 301 redirect to `/my-account/personal`

### Task 9: Debug Panel Integration
- [ ] Check `OPTIMIZELY_DEV_MODE` env var
- [ ] Conditionally render `FXDebugPanel` (placeholder)
- [ ] Pass decision data to panel

## Dev Notes

### Astro Dynamic Routes

- `[type]` creates a dynamic segment
- `getStaticPaths()` required for SSG/prerendering
- `Astro.params.type` contains the matched value

### SSR vs SSG

This route works in both modes:
- **SSG**: Paths generated at build time
- **SSR**: Paths validated at request time

For experimentation, SSR is preferred to allow real-time variant resolution.

### Why Redirect Legacy Route?

- Maintains backwards compatibility
- SEO: 301 redirect passes link equity
- Users with bookmarks still work
- No duplicate content issues

## Dependencies

- **Blocked by**: Story 10.1 (SDK), Story 10.2 (Singleton)
- **Blocks**: Story 10.5 (Variant Resolution full integration), Story 10.6-10.7 (V1 Components)
- **Can parallel with**: Story 10.3 (User Context - partial)

## Definition of Done

- [ ] `src/pages/my-account/[type].astro` created
- [ ] Routes `/my-account/personal` and `/my-account/business` work
- [ ] Invalid types redirect to /404
- [ ] `getStaticPaths()` returns valid paths
- [ ] Legacy `/account` redirects to `/my-account/personal` (301)
- [ ] Theme class applied based on variant
- [ ] Page titles and descriptions set correctly
- [ ] Debug panel conditionally rendered (placeholder OK)
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/pages/my-account/[type].astro` - New dynamic route handler
- `src/pages/account.astro` - Updated with redirect

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
