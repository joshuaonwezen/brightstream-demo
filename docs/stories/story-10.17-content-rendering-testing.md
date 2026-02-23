---
id: story-10.17
epic: 10
title: Content Rendering Testing
status: ready
priority: high
points: 3
assignee: unassigned
tags: [testing, qa, rendering, visual, ssr]
created: 2026-01-16
dependencies: [story-10.15]
blocks: []
---

# Story 10.17: Content Rendering Testing

## User Story

As a **QA engineer**,
I want **to verify correct content renders for each variant**,
So that **users see the intended experience**.

## Requirements Covered

- **FR-3.1**: V1 (Control): Personal and Business pages use current light theme design
- **FR-3.2**: V2: Both pages use dark mode / inverted color theme
- **FR-3.3**: V2 Personal: Balance overview, transactions, savings goals, spending insights
- **FR-3.4**: V2 Business: Cash flow chart, pending invoices, payment reminders, business metrics
- **NFR-2**: FX failure shall not block page rendering
- Testing: Content rendering, theme application, module visibility, SSR

## Acceptance Criteria

### AC 10.17.1: Control + Personal Rendering

**Given** user is assigned to `control` variant
**When** viewing `/my-account/personal`
**Then** the following is displayed:
  - V1 Personal component renders
  - Light theme is applied:
    - Light background (white or light gray)
    - Dark text (black or dark gray)
    - Primary accent color (blue or brand color)
  - Current dashboard layout is shown (existing AccountDashboard component)
  - Page title is "My Account" or "Personal Dashboard"
  - No V2-specific modules are visible (no dark theme elements)

### AC 10.17.2: Control + Business Rendering

**Given** user is assigned to `control` variant
**When** viewing `/my-account/business`
**Then** the following is displayed:
  - V1 Business component renders
  - Light theme is applied (consistent with Personal)
  - Current business layout is shown
  - Business-appropriate labels (not personal banking terms)
  - No V2-specific modules are visible

### AC 10.17.3: Variant V2 + Personal Rendering

**Given** user is assigned to `variant_v2`
**When** viewing `/my-account/personal`
**Then** the following is displayed:
  - V2 Personal component renders
  - Dark theme is applied:
    - Dark background (#1a1a2e or #16213e)
    - Light text (#eaeaea)
    - Cyan accent color (#00d9ff)
  - Enhanced modules are visible:
    - ✅ Balance Overview (with trend indicator)
    - ✅ Recent Transactions (with category icons)
    - ✅ Savings Goals (with progress bars)
    - ✅ Spending Insights (with donut chart)
    - ✅ Quick Actions (Transfer, Pay Bills, Deposit)
  - All modules use dark theme styling consistently
  - No V1 components are visible

### AC 10.17.4: Variant V2 + Business Rendering

**Given** user is assigned to `variant_v2`
**When** viewing `/my-account/business`
**Then** the following is displayed:
  - V2 Business component renders
  - Dark theme is applied (consistent with Personal V2)
  - Business-specific modules are visible:
    - ✅ Cash Flow Chart (inflow/outflow bars)
    - ✅ Pending Invoices (with aging indicators)
    - ✅ Business Metrics (revenue, expenses, profit, AR)
    - ✅ Payment Reminders (with urgency badges)
    - ✅ Business Quick Actions (Send Invoice, Pay Vendor, Run Report)
  - All modules use dark theme styling
  - Business context maintained (not personal banking terms)
  - No V1 components are visible

### AC 10.17.5: No Content Flicker

**Given** a user visits a My Account page (either variant)
**When** the page loads in the browser
**Then** the correct variant is displayed immediately on first paint
**And** there is no flash of the wrong variant (e.g., light theme before dark)
**And** there is no flash of unstyled content (FOUC)
**And** the theme is applied before any content is visible
**And** server-side resolution ensures correct initial render

### AC 10.17.6: Theme Consistency

**Given** user is assigned to `variant_v2`
**When** viewing the page
**Then** all components use theme CSS variables:
  - `--bg-primary`, `--bg-secondary`, `--bg-card`
  - `--text-primary`, `--text-secondary`, `--text-muted`
  - `--accent`, `--accent-bright`
  - `--border`, `--border-light`
  - `--success`, `--error`
**And** no hardcoded colors conflict with the theme
**And** the entire page has cohesive dark theme styling

### AC 10.17.7: Responsive Layout

**Given** user views the page on different screen sizes
**When** resizing the browser window or viewing on mobile
**Then** the layout adjusts appropriately:
  - Mobile (< 768px): Single column, stacked modules
  - Tablet (768px-1024px): Two columns where appropriate
  - Desktop (> 1024px): Multi-column grid layout
**And** content remains readable and usable at all sizes
**And** no horizontal scroll appears

## Technical Notes

### Test Scenarios

#### Scenario 1: Control + Personal

**Setup:**
1. Force control variant (clear cookies, keep retrying until assigned control, OR use override)
2. Navigate to `/my-account/personal`

**Visual Checks:**
- [ ] Light background visible
- [ ] Dark text readable
- [ ] V1 component structure (current AccountDashboard)
- [ ] No dark theme elements
- [ ] Brand accent color (blue)

**Screenshot:** Capture for reference

#### Scenario 2: Control + Business

**Setup:**
1. Same user from Scenario 1 (sticky session)
2. Navigate to `/my-account/business`

**Visual Checks:**
- [ ] Light background (consistent with Personal)
- [ ] Business labels (not personal terms)
- [ ] V1 business component
- [ ] No dark theme elements

**Screenshot:** Capture for reference

#### Scenario 3: Variant V2 + Personal

**Setup:**
1. Clear cookies, retry until assigned variant_v2 (OR use override)
2. Navigate to `/my-account/personal`

**Visual Checks:**
- [ ] Dark background (#1a1a2e)
- [ ] Light text (#eaeaea)
- [ ] Cyan accent (#00d9ff)
- [ ] Balance Overview module visible
- [ ] Transactions module visible with icons
- [ ] Savings Goals module with progress bars
- [ ] Spending Insights with donut chart
- [ ] Quick Actions buttons visible
- [ ] All modules have dark theme styling

**Screenshot:** Capture for reference

#### Scenario 4: Variant V2 + Business

**Setup:**
1. Same user from Scenario 3 (sticky session)
2. Navigate to `/my-account/business`

**Visual Checks:**
- [ ] Dark background (consistent with Personal V2)
- [ ] Cash Flow Chart visible (bars)
- [ ] Pending Invoices visible with aging badges
- [ ] Business Metrics visible (KPI cards)
- [ ] Payment Reminders visible with urgency
- [ ] Business Quick Actions visible
- [ ] Business terms (not personal)
- [ ] All modules have dark theme styling

**Screenshot:** Capture for reference

#### Scenario 5: No Content Flicker

**Setup:**
1. Clear browser cache
2. Open Network tab, enable throttling (Slow 3G)
3. Navigate to `/my-account/personal`

**Visual Observation:**
- [ ] Watch initial page render
- [ ] Confirm correct theme appears immediately
- [ ] No flash of wrong theme (e.g., light before dark)
- [ ] No unstyled content visible

**Tools:** Use browser DevTools "Capture Screenshots" in Performance tab

#### Scenario 6: Responsive Layout

**Setup:**
1. View page on variant_v2 Personal
2. Resize browser window from 320px to 1920px

**Visual Checks:**
- [ ] Mobile (320px-767px): Modules stack vertically
- [ ] Tablet (768px-1023px): Two-column grid
- [ ] Desktop (1024px+): Multi-column grid
- [ ] No horizontal scroll at any size
- [ ] Content readable and usable at all sizes

**Tools:** Browser DevTools Responsive Design Mode

### Testing Checklist Template

Use this checklist for each variant + account type combination:

```
Variant: [control | variant_v2]
Account Type: [personal | business]
Date: [YYYY-MM-DD]
Tester: [Name]

Theme:
[ ] Correct background color
[ ] Correct text color
[ ] Correct accent color
[ ] Theme consistency across page

Modules (V2 only):
Personal:
[ ] Balance Overview
[ ] Recent Transactions
[ ] Savings Goals
[ ] Spending Insights
[ ] Quick Actions

Business:
[ ] Cash Flow Chart
[ ] Pending Invoices
[ ] Business Metrics
[ ] Payment Reminders
[ ] Business Quick Actions

Visual Quality:
[ ] No content flicker on load
[ ] No FOUC (flash of unstyled content)
[ ] No hardcoded color conflicts
[ ] Proper spacing and alignment
[ ] Icons/images load correctly

Responsive:
[ ] Mobile layout works (< 768px)
[ ] Tablet layout works (768-1024px)
[ ] Desktop layout works (> 1024px)
[ ] No horizontal scroll

Issues Found:
[List any issues here]

Screenshots:
[Attach screenshots]
```

### Screenshot Capture

**Tool Recommendations:**
- Built-in browser screenshot tools
- Lightshot / Greenshot (Windows)
- Cmd+Shift+4 (Mac)
- Browser extensions (Full Page Screen Capture)

**Naming Convention:**
- `variant-control-personal-2026-01-16.png`
- `variant-v2-business-2026-01-16.png`

Store in `docs/testing/screenshots/` directory.

### Testing Tools

**Manual Testing:**
- Browser DevTools (Elements, Network, Performance)
- Responsive Design Mode
- Network throttling (Slow 3G)
- Screenshot tools

**Automated Testing (Future):**
- Playwright for visual regression
- Percy or Chromatic for screenshot comparison
- Cypress for E2E rendering tests

### Forcing Variants for Testing

If you need to force a specific variant for testing (without relying on random assignment), consider adding a URL parameter override (dev mode only):

```typescript
// In variant-resolver.ts (dev mode only)
if (import.meta.env.OPTIMIZELY_DEV_MODE === 'true') {
  const forceVariant = astro.url.searchParams.get('force_variant');
  if (forceVariant === 'control' || forceVariant === 'variant_v2') {
    return {
      enabled: forceVariant === 'variant_v2',
      variationKey: forceVariant === 'variant_v2' ? 'variant_v2' : null,
      flagKey,
      userId,
      ruleKey: 'forced_override',
      reasons: [`Forced variant via URL parameter: ${forceVariant}`],
    };
  }
}
```

Then test with:
- `http://localhost:4321/my-account/personal?force_variant=control`
- `http://localhost:4321/my-account/personal?force_variant=variant_v2`

**Note:** This is optional and for testing convenience only. Do NOT deploy this to production.

## Tasks/Subtasks

### Task 1: Prepare Test Environment
- [ ] Ensure dev server is running
- [ ] Ensure experiment is running in Optimizely
- [ ] Prepare screenshot tool
- [ ] Create test results document

### Task 2: Test Control + Personal [AC 10.17.1]
- [ ] Force or retry until assigned control
- [ ] Navigate to `/my-account/personal`
- [ ] Verify light theme
- [ ] Verify V1 component renders
- [ ] Capture screenshot
- [ ] Record result in test log

### Task 3: Test Control + Business [AC 10.17.2]
- [ ] Same user from Task 2
- [ ] Navigate to `/my-account/business`
- [ ] Verify light theme
- [ ] Verify business context
- [ ] Capture screenshot
- [ ] Record result in test log

### Task 4: Test Variant V2 + Personal [AC 10.17.3]
- [ ] Clear cookies, retry until assigned variant_v2
- [ ] Navigate to `/my-account/personal`
- [ ] Verify dark theme
- [ ] Verify all V2 Personal modules visible
- [ ] Check Balance Overview
- [ ] Check Transactions
- [ ] Check Savings Goals
- [ ] Check Spending Insights
- [ ] Check Quick Actions
- [ ] Capture screenshot
- [ ] Record result in test log

### Task 5: Test Variant V2 + Business [AC 10.17.4]
- [ ] Same user from Task 4
- [ ] Navigate to `/my-account/business`
- [ ] Verify dark theme
- [ ] Verify all V2 Business modules visible
- [ ] Check Cash Flow Chart
- [ ] Check Pending Invoices
- [ ] Check Business Metrics
- [ ] Check Payment Reminders
- [ ] Check Business Quick Actions
- [ ] Capture screenshot
- [ ] Record result in test log

### Task 6: Test No Content Flicker [AC 10.17.5]
- [ ] Clear cache
- [ ] Enable network throttling (Slow 3G)
- [ ] Navigate to `/my-account/personal`
- [ ] Observe initial render (use Performance recording)
- [ ] Verify no flash of wrong theme
- [ ] Verify no FOUC
- [ ] Repeat for variant_v2
- [ ] Record result in test log

### Task 7: Test Theme Consistency [AC 10.17.6]
- [ ] View variant_v2 Personal page
- [ ] Inspect elements in DevTools
- [ ] Verify all colors use CSS variables (no hardcoded colors)
- [ ] Check computed styles
- [ ] Record result in test log

### Task 8: Test Responsive Layout [AC 10.17.7]
- [ ] Open variant_v2 Personal page
- [ ] Open Responsive Design Mode
- [ ] Test at 320px (mobile)
- [ ] Test at 768px (tablet)
- [ ] Test at 1024px (desktop)
- [ ] Test at 1920px (large desktop)
- [ ] Verify no horizontal scroll
- [ ] Capture screenshots at each size
- [ ] Record result in test log

### Task 9: Document Test Results
- [ ] Compile all test results
- [ ] Attach screenshots
- [ ] Note any issues found
- [ ] Create issue tickets for bugs
- [ ] Mark story as verified

## Dev Notes

### Why Visual Testing is Important

Visual rendering is critical for:
- User experience (correct theme, readable content)
- Brand consistency (colors, styling)
- Experiment integrity (users see intended variants)
- Accessibility (contrast, readability)

Manual visual testing catches issues that automated tests might miss.

### Common Issues to Watch For

**Theme Issues:**
- Hardcoded colors not using CSS variables
- Light text on light background (low contrast)
- Inconsistent accent colors

**Layout Issues:**
- Modules overlapping
- Horizontal scroll on mobile
- Content cut off or hidden
- Uneven spacing

**Content Issues:**
- Missing modules
- Placeholder text not replaced
- Icons not loading
- Charts not rendering

### Color Contrast Verification

Ensure sufficient contrast for accessibility:
- Dark background (#1a1a2e) + light text (#eaeaea): ~14:1 ratio ✅
- Cyan accent (#00d9ff) on dark background: High contrast ✅

Use browser DevTools or WebAIM Contrast Checker to verify.

## Dependencies

- **Blocked by**: Story 10.15 (Experiment must be running), Stories 10.6-10.12 (Components must be implemented)
- **Blocks**: None
- **Can parallel with**: Stories 10.16, 10.18 (other testing stories)

## Definition of Done

- [ ] Test environment prepared
- [ ] Control + Personal tested and verified
- [ ] Control + Business tested and verified
- [ ] Variant V2 + Personal tested and verified
- [ ] Variant V2 + Business tested and verified
- [ ] All V2 Personal modules visible and functional
- [ ] All V2 Business modules visible and functional
- [ ] No content flicker on page load verified
- [ ] Theme consistency verified (CSS variables used)
- [ ] Responsive layout tested at multiple screen sizes
- [ ] Screenshots captured for all variants
- [ ] Test results documented
- [ ] Any issues found are logged and addressed
- [ ] Test results reviewed and approved

---

## File List

- `docs/testing/content-rendering-test-results.md` - Test results documentation
- `docs/testing/screenshots/` - Directory for test screenshots

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-16 | Story created | PM Agent |
