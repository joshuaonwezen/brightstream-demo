---
id: story-8.5
epic: 8
title: ODP Script Injection & Page View Tracking
status: pending
priority: high
points: 5
assignee: ''
tags: [optimizely, odp, data-platform, tracking, analytics, pageview]
created: 2026-01-06
---

# Story 8.5: ODP Script Injection & Page View Tracking

## User Story

As a **site visitor**,
I want **ODP tracking to capture my page views**,
So that **the business can understand user behavior across the site**.

## Background

Optimizely Data Platform (ODP) enables customer data tracking and analytics. This story implements:
1. Dynamic ODP script injection based on CMS configuration
2. Page view tracking on initial load
3. Page view tracking on Astro's client-side navigation

## Requirements

### In Scope
- Create `OdpTracking.astro` component
- Inject ODP script when public key is configured
- Track pageview on initial page load
- Track pageview on Astro client-side navigation (`astro:after-swap`)
- Guard against tracking in CMS edit/preview mode
- Handle missing/empty ODP key gracefully

### Out of Scope
- User identification (profile tracking)
- Custom event tracking beyond pageview
- ODP server-side API calls
- ODP private key handling

## Technical Approach

### New Component: OdpTracking.astro

Create `src/components/tracking/OdpTracking.astro`:

```astro
---
/**
 * ODP (Optimizely Data Platform) Tracking Component
 * Injects ODP script and tracks pageviews
 *
 * Usage in Layout.astro:
 * <OdpTracking odpPublicKey={siteSettings?.OdpPublicKey} isEnabled={!isCmsPreview} />
 */

interface Props {
  /** ODP public key from SiteSettings */
  odpPublicKey?: string | null;
  /** Whether tracking is enabled (false in CMS preview mode) */
  isEnabled?: boolean;
}

const { odpPublicKey, isEnabled = true } = Astro.props;

// Only render if enabled and key is provided
const shouldTrack = isEnabled && odpPublicKey;
---

{shouldTrack && (
  <>
    {/* ODP Script */}
    <script src={`https://js.zaius.com/v2/${odpPublicKey}/z.js`} is:inline></script>

    {/* Page View Tracking */}
    <script is:inline>
      // Track pageview on initial load
      function trackPageview() {
        if (window.zaius) {
          window.zaius.event('pageview');
        }
      }

      // Track initial pageview
      trackPageview();

      // Track on Astro client-side navigation
      document.addEventListener('astro:after-swap', trackPageview);
    </script>
  </>
)}
```

### Layout.astro Integration

Add to Layout.astro body (after main content, before closing `</body>`):

```astro
---
import OdpTracking from '../components/tracking/OdpTracking.astro';
// ... existing imports and SiteSettings fetch from Story 8.4
---

<body>
  <!-- ... existing content ... -->

  {/* ODP Tracking - only when not in CMS preview */}
  <OdpTracking
    odpPublicKey={siteSettings?.OdpPublicKey}
    isEnabled={!isCmsPreview}
  />
</body>
```

### ODP Script URL Pattern

```
https://js.zaius.com/v2/{publicKey}/z.js
```

Example with key `abc123`:
```
https://js.zaius.com/v2/abc123/z.js
```

### Page View Tracking

The ODP JavaScript SDK provides `window.zaius.event()` for tracking:

```javascript
// Track a pageview event
window.zaius.event('pageview');
```

This automatically captures:
- Current URL
- Referrer
- Timestamp
- Device information

## Acceptance Criteria

### AC 8.5.1: OdpTracking Component Created

**Given** the project needs ODP tracking
**When** I create the OdpTracking component
**Then** the file exists at `src/components/tracking/OdpTracking.astro`
**And** it accepts `odpPublicKey` and `isEnabled` props
**And** it conditionally renders based on props

### AC 8.5.2: ODP Script Injected

**Given** SiteSettings has a valid `OdpPublicKey` configured
**And** I am NOT in CMS edit/preview mode
**When** I load any page on the site
**Then** the ODP script is injected: `https://js.zaius.com/v2/{publicKey}/z.js`
**And** the script appears in browser Network tab

### AC 8.5.3: Pageview Tracked on Initial Load

**Given** ODP script is loaded
**When** I load a page for the first time
**Then** a `pageview` event is tracked
**And** I can verify via browser console: `window.zaius` object exists
**And** Network tab shows ODP tracking request

### AC 8.5.4: Pageview Tracked on Client Navigation

**Given** I am on a page with ODP enabled
**When** I click an internal link (Astro client-side navigation)
**Then** a `pageview` event is tracked for the new page
**And** this is triggered by `astro:after-swap` event

### AC 8.5.5: No Script When ODP Key Empty

**Given** SiteSettings has NO `OdpPublicKey` configured (empty/null)
**When** I load any page on the site
**Then** no ODP script is injected
**And** no JavaScript errors occur
**And** page renders normally

### AC 8.5.6: No Tracking in CMS Preview Mode

**Given** SiteSettings has a valid `OdpPublicKey`
**And** I am in CMS edit/preview mode
**When** I load a page in Visual Builder preview
**Then** ODP script is NOT injected
**And** no page views are tracked
**And** analytics not polluted by editor activity

### AC 8.5.7: Integrated into Layout

**Given** OdpTracking component exists
**When** I view Layout.astro
**Then** OdpTracking is included in the body
**And** it receives `odpPublicKey` from SiteSettings
**And** it receives `isEnabled` as `!isCmsPreview`

## Tasks/Subtasks

### Task 1: Create Tracking Folder
- [ ] Create `src/components/tracking/` folder

### Task 2: Create OdpTracking Component
- [ ] Create `OdpTracking.astro`
- [ ] Define Props interface with `odpPublicKey` and `isEnabled`
- [ ] Add conditional rendering logic
- [ ] Inject ODP script with template literal for key
- [ ] Add inline script for pageview tracking

### Task 3: Implement Pageview Tracking
- [ ] Create `trackPageview()` function
- [ ] Call on initial load
- [ ] Add `astro:after-swap` event listener
- [ ] Use `is:inline` directive for client-side scripts

### Task 4: Integrate into Layout.astro
- [ ] Import OdpTracking component
- [ ] Add component to body (after main content)
- [ ] Pass `odpPublicKey` from SiteSettings
- [ ] Pass `isEnabled` as `!isCmsPreview`

### Task 5: Test ODP Integration
- [ ] Configure test ODP key in CMS SiteSettings
- [ ] Test: Verify script loads (Network tab)
- [ ] Test: Verify `window.zaius` object exists
- [ ] Test: Verify pageview on initial load
- [ ] Test: Navigate between pages, verify pageview each time
- [ ] Test: Empty key - no script, no errors
- [ ] Test: CMS preview mode - no tracking

## Dependencies

- **Blocked by**: Story 8.1, 8.2, 8.3 (content type, query, content)
- **Blocked by**: Story 8.4 (SiteSettings fetch in Layout.astro)
- **Blocks**: None

## Technical Notes

### File Locations
```
src/components/tracking/
└── OdpTracking.astro    # NEW

src/layouts/
└── Layout.astro         # MODIFY - add OdpTracking component
```

### ODP Script Details

| Item | Value |
|------|-------|
| Script URL | `https://js.zaius.com/v2/{publicKey}/z.js` |
| Global Object | `window.zaius` |
| Pageview Method | `window.zaius.event('pageview')` |

### Astro Client-Side Navigation

Astro's View Transitions fire events when navigating between pages:

| Event | When Fired |
|-------|------------|
| `astro:before-preparation` | Before new page content is loaded |
| `astro:after-preparation` | After new page content is loaded |
| `astro:before-swap` | Before DOM is swapped |
| `astro:after-swap` | After DOM is swapped (use this for tracking) |

We use `astro:after-swap` because:
1. The new page URL is already in the address bar
2. DOM has been updated
3. User is "on" the new page

### Reference Documentation

- ODP JavaScript Tag: https://docs.developers.optimizely.com/optimizely-data-platform/docs/implement-the-odp-javascript-tag
- ODP Welcome: https://docs.developers.optimizely.com/optimizely-data-platform/docs/welcome

### Testing ODP

To verify ODP is working:

1. **Check script loaded:**
   - Open DevTools > Network
   - Filter by "zaius"
   - Should see z.js loaded

2. **Check global object:**
   - Open DevTools > Console
   - Type `window.zaius`
   - Should return ODP object

3. **Check tracking:**
   - Open DevTools > Network
   - Filter by "collect" or "zaius"
   - Should see tracking requests on page load/navigation

## Definition of Done

- [ ] `src/components/tracking/OdpTracking.astro` created
- [ ] Component accepts `odpPublicKey` and `isEnabled` props
- [ ] ODP script injected when key provided and enabled
- [ ] Pageview tracked on initial load
- [ ] Pageview tracked on `astro:after-swap` navigation
- [ ] Component integrated into Layout.astro
- [ ] Edit-mode guard prevents tracking in CMS preview
- [ ] Empty/null key handled gracefully (no script, no errors)
- [ ] Verified script loads in Network tab
- [ ] Verified pageview events tracked
- [ ] Verified client-side navigation tracking works
