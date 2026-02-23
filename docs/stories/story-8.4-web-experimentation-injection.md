---
id: story-8.4
epic: 8
title: Web Experimentation Script Injection from CMS
status: pending
priority: high
points: 3
assignee: ''
tags: [optimizely, web-experimentation, a-b-testing, script-injection, layout]
created: 2026-01-06
---

# Story 8.4: Web Experimentation Script Injection from CMS

## User Story

As a **site visitor**,
I want **Optimizely Web Experimentation to load based on CMS configuration**,
So that **A/B tests run correctly and the project ID can be changed without code deploys**.

## Background

Currently, the Web Experimentation script is hardcoded in `Layout.astro` line 43:
```html
<script src="https://cdn.optimizely.com/js/4756594529927168.js"></script>
```

This story replaces the hardcoded script with dynamic injection based on CMS configuration, with guards to prevent loading in CMS preview mode.

## Requirements

### In Scope
- Fetch SiteSettings in Layout.astro
- Remove hardcoded Web Experimentation script
- Inject script dynamically when project ID is configured
- Guard against injection in CMS edit/preview mode
- Handle missing/empty project ID gracefully

### Out of Scope
- ODP tracking (Story 8.5)
- Footer changes (Story 8.6)

## Technical Approach

### Layout.astro Changes

```astro
---
import { getOptimizelySdk } from '../graphql/getSdk';
// ... existing imports

// Fetch SiteSettings for script configuration
let siteSettings = null;
try {
  const sdk = getOptimizelySdk();
  siteSettings = await sdk.getSiteSettings({ loc: 'en' });
} catch (error) {
  console.error('[Layout] Failed to fetch SiteSettings:', error);
}

const optimizelyWebProjectId = siteSettings?.OptimizelyWebProjectId || null;

// ... existing code
---

<head>
  <!-- ... existing head content ... -->

  {/* Web Experimentation - only load when configured and NOT in CMS preview */}
  {!isCmsPreview && optimizelyWebProjectId && (
    <script src={`https://cdn.optimizely.com/js/${optimizelyWebProjectId}.js`}></script>
  )}

  <!-- ... rest of head ... -->
</head>
```

### Script Placement

The script MUST be placed early in `<head>` to prevent flicker (before other scripts and stylesheets that might cause visual changes).

### Edit Mode Guard

Using `isCmsPreview` (already exists in Layout.astro):
```typescript
const isCmsPreview = contentPayload?.preview === true;
```

When `isCmsPreview` is true:
- Script is NOT injected
- A/B tests don't run
- Analytics not polluted by editor activity

## Acceptance Criteria

### AC 8.4.1: SiteSettings Fetched in Layout

**Given** Layout.astro is rendered
**When** the component initializes
**Then** it fetches SiteSettings via `sdk.getSiteSettings()`
**And** extracts `OptimizelyWebProjectId` from response

### AC 8.4.2: Script Injected with Valid Project ID

**Given** SiteSettings has `OptimizelyWebProjectId` configured as `4756594529927168`
**And** I am NOT in CMS preview mode
**When** I load any page on the site
**Then** the Web Experimentation script is injected in `<head>`
**And** the script URL is `https://cdn.optimizely.com/js/4756594529927168.js`
**And** the script appears in browser Network tab

### AC 8.4.3: Script Placed Early in Head

**Given** the Web Experimentation script is injected
**When** I view page source
**Then** the script appears before Google Fonts and other stylesheets
**And** this prevents visual flicker from A/B tests

### AC 8.4.4: No Script When Project ID Empty

**Given** SiteSettings has NO `OptimizelyWebProjectId` configured (empty/null)
**When** I load any page on the site
**Then** no Web Experimentation script is injected
**And** no JavaScript errors occur in console
**And** page renders normally

### AC 8.4.5: No Script in CMS Preview Mode

**Given** SiteSettings has a valid `OptimizelyWebProjectId`
**And** I am in CMS edit/preview mode (`isCmsPreview === true`)
**When** I load a page in Visual Builder preview
**Then** the Web Experimentation script is NOT injected
**And** this prevents A/B test analytics from being polluted

### AC 8.4.6: Hardcoded Script Removed

**Given** the dynamic injection is implemented
**When** I review Layout.astro
**Then** the hardcoded script `<script src="https://cdn.optimizely.com/js/4756594529927168.js"></script>` is removed
**And** only the dynamic conditional injection exists

### AC 8.4.7: Error Handling

**Given** the GraphQL query for SiteSettings fails
**When** I load a page
**Then** no script is injected (graceful degradation)
**And** the error is logged to console
**And** the page renders normally

## Tasks/Subtasks

### Task 1: Import SDK in Layout.astro
- [ ] Add import for `getOptimizelySdk`
- [ ] Import `SiteSettings` interface if needed

### Task 2: Fetch SiteSettings
- [ ] Add SDK initialization
- [ ] Call `getSiteSettings({ loc: 'en' })`
- [ ] Add try/catch for error handling
- [ ] Extract `OptimizelyWebProjectId`

### Task 3: Remove Hardcoded Script
- [ ] Locate line 43: `<script src="https://cdn.optimizely.com/js/4756594529927168.js"></script>`
- [ ] Remove the hardcoded script tag

### Task 4: Add Dynamic Script Injection
- [ ] Add conditional script tag with template literal
- [ ] Include edit-mode guard: `!isCmsPreview`
- [ ] Include null check: `optimizelyWebProjectId`
- [ ] Place early in `<head>` section

### Task 5: Test Script Injection
- [ ] Test: Valid project ID - verify script loads (check Network tab)
- [ ] Test: Empty project ID - verify no script, no errors
- [ ] Test: CMS preview mode - verify script NOT loaded
- [ ] Test: GraphQL failure - verify graceful degradation

### Task 6: Verify A/B Tests Work
- [ ] Load page with active A/B test
- [ ] Verify test variation applies
- [ ] Check Optimizely console for experiment activation

## Dependencies

- **Blocked by**: Story 8.1, 8.2, 8.3 (content type, query, and content must exist)
- **Blocks**: None (can be done in parallel with 8.5, 8.6)

## Technical Notes

### File Changes
```
src/layouts/Layout.astro    # MODIFY - fetch SiteSettings, remove hardcoded, add dynamic
```

### Current Hardcoded Script (to remove)
Line 43 in Layout.astro:
```html
<script src="https://cdn.optimizely.com/js/4756594529927168.js"></script>
```

### Recommended Script Placement
Place after meta tags but before fonts/stylesheets:
```html
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content={description} />
  <title>{title} | Brightstream</title>

  {/* Web Experimentation - PLACE HERE (early, before fonts) */}
  {!isCmsPreview && optimizelyWebProjectId && (
    <script src={`https://cdn.optimizely.com/js/${optimizelyWebProjectId}.js`}></script>
  )}

  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <!-- Google Fonts after Optimizely -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  ...
</head>
```

### Why Early Placement?

Web Experimentation must load early to:
1. Intercept DOM before rendering
2. Apply A/B test variations before content visible
3. Prevent "flicker" (content briefly showing original before test variation)

### Reference Documentation

- Optimizely Web Getting Started: https://docs.developers.optimizely.com/web-experimentation/docs/getting-started

## Definition of Done

- [ ] SiteSettings fetched in Layout.astro
- [ ] Hardcoded Web Experimentation script removed
- [ ] Dynamic script injection implemented
- [ ] Script placed early in `<head>` (before fonts)
- [ ] Edit-mode guard prevents injection in CMS preview
- [ ] Empty/null project ID handled gracefully
- [ ] Error handling with console logging
- [ ] Verified script loads in browser Network tab
- [ ] Verified A/B tests still function correctly
