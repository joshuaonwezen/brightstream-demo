---
id: story-10.5
epic: 10
title: Server-Side Variant Resolution
status: ready
priority: critical
points: 3
assignee: unassigned
tags: [fx, optimizely, variant, ssr, performance]
created: 2026-01-15
dependencies: [story-10.1, story-10.2, story-10.3, story-10.4]
blocks: [story-10.6, story-10.7, story-10.9, story-10.11]
---

# Story 10.5: Server-Side Variant Resolution

## User Story

As a **developer**,
I want **variant resolution to happen server-side before render**,
So that **there is no content flicker and SEO is preserved**.

## Requirements Covered

- **FR-2.1**: Variant resolution shall occur server-side before page render
- **FR-2.2**: System shall fall back to control variant if FX SDK unavailable
- **NFR-1**: Variant resolution shall complete within 200ms
- Architecture Decision: Server-side resolution in Astro frontmatter

## Acceptance Criteria

### AC 10.5.1: SDK Decision Call

**Given** the FX SDK is available and initialized
**When** the route handler calls `resolveVariant()`
**Then** the SDK `decide()` method is called with flag key `my_account_experiment`
**And** the decision is returned before any HTML is rendered
**And** resolution completes within 200ms

### AC 10.5.2: Variant V2 Decision

**Given** the SDK returns `variationKey: 'variant_v2'` for the decision
**When** the route handler processes the decision
**Then** `isV2` is set to `true`
**And** the theme is set to `'dark'`
**And** the V2 component variant is selected for rendering

### AC 10.5.3: Control Decision

**Given** the SDK returns `variationKey: 'control'` or `variationKey: null`
**When** the route handler processes the decision
**Then** `isV2` is set to `false`
**And** the theme is set to `'light'`
**And** the V1 component variant is selected for rendering

### AC 10.5.4: SDK Unavailable Fallback

**Given** the SDK is unavailable (null client)
**When** the route handler calls `resolveVariant()`
**Then** a fallback decision is returned with `enabled: false`
**And** `variationKey` is `null`
**And** the V1 component is rendered (graceful degradation)
**And** no error is shown to the user

### AC 10.5.5: SDK Error Handling

**Given** the SDK throws an error during decision
**When** the route handler catches the error
**Then** the error is logged to console with `[FX]` prefix
**And** a fallback decision is returned
**And** the V1 component is rendered
**And** no error page is shown to the user

### AC 10.5.6: No Content Flicker

**Given** a user visits a My Account page
**When** the page loads in the browser
**Then** the correct variant is displayed immediately
**And** there is no flash of the wrong variant
**And** there is no flash of unstyled content (FOUC)

### AC 10.5.7: Performance Timing

**Given** the variant resolution runs
**When** measuring the time from start to decision
**Then** the resolution completes within 200ms (p95)
**And** slow resolutions (>200ms) are logged as warnings

## Technical Notes

### Enhanced Variant Resolver (src/optimizely/variant-resolver.ts)

Update to add performance timing and enhanced logging:

```typescript
import type { AstroGlobal } from 'astro';
import { getOptimizelyClient } from './client';
import type { VariantDecision, AccountType } from './types';

const COOKIE_NAME = 'optimizely_user_id';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const PERFORMANCE_THRESHOLD_MS = 200;

// ... (getOrCreateUserId and buildUserAttributes from Story 10.3) ...

/**
 * Resolve variant for the given flag and account type
 * All resolution happens server-side before any HTML is sent
 */
export async function resolveVariant(
  astro: AstroGlobal,
  flagKey: string,
  accountType: AccountType
): Promise<VariantDecision> {
  const startTime = performance.now();

  // Get or create user ID
  const { userId, isNewUser } = getOrCreateUserId(astro);

  // Build default/fallback decision
  const fallbackDecision: VariantDecision = {
    enabled: false,
    variationKey: null,
    flagKey,
    userId,
    ruleKey: null,
    reasons: ['FX unavailable, using fallback'],
  };

  try {
    // Get SDK client
    const client = await getOptimizelyClient();

    if (!client) {
      logPerformance(startTime, flagKey, 'fallback-no-client');
      return fallbackDecision;
    }

    // Build user attributes
    const attributes = buildUserAttributes(astro, accountType, isNewUser);

    // Create user context
    const userContext = client.createUserContext(userId, attributes);

    if (!userContext) {
      console.error('[FX] Failed to create user context');
      logPerformance(startTime, flagKey, 'fallback-no-context');
      return fallbackDecision;
    }

    // Make decision
    const decision = userContext.decide(flagKey);

    const result: VariantDecision = {
      enabled: decision.enabled,
      variationKey: decision.variationKey,
      flagKey: decision.flagKey,
      userId,
      ruleKey: decision.ruleKey,
      reasons: decision.reasons,
    };

    logPerformance(startTime, flagKey, decision.variationKey || 'control');

    // Dev mode logging
    if (import.meta.env.OPTIMIZELY_DEV_MODE === 'true') {
      console.log('[FX] Decision:', {
        flagKey,
        userId,
        variationKey: decision.variationKey,
        enabled: decision.enabled,
        ruleKey: decision.ruleKey,
        reasons: decision.reasons,
        attributes,
      });
    }

    return result;
  } catch (error) {
    console.error('[FX] Error resolving variant:', error);
    logPerformance(startTime, flagKey, 'fallback-error');
    return fallbackDecision;
  }
}

/**
 * Log performance metrics for variant resolution
 */
function logPerformance(
  startTime: number,
  flagKey: string,
  variant: string
): void {
  const duration = performance.now() - startTime;

  if (duration > PERFORMANCE_THRESHOLD_MS) {
    console.warn(
      `[FX] Slow variant resolution: ${duration.toFixed(2)}ms for ${flagKey} -> ${variant}`
    );
  } else if (import.meta.env.OPTIMIZELY_DEV_MODE === 'true') {
    console.log(
      `[FX] Variant resolution: ${duration.toFixed(2)}ms for ${flagKey} -> ${variant}`
    );
  }
}
```

### Route Handler Integration (src/pages/my-account/[type].astro)

The route handler uses the resolution result:

```astro
---
// ... imports ...

const FLAG_KEY = 'my_account_experiment';

// This runs server-side in Astro's frontmatter
// No client-side JavaScript involved in the decision
const decision = await resolveVariant(Astro, FLAG_KEY, accountType);

// Determine variant - simple boolean check
const isV2 = decision.enabled && decision.variationKey === 'variant_v2';

// Theme is derived from variant
const theme = isV2 ? 'dark' : 'light';
---

<!-- HTML is rendered AFTER decision is made -->
<!-- User never sees wrong variant -->
```

### Decision Flow Diagram

```
Request arrives
    │
    ▼
┌─────────────────────┐
│  Astro Frontmatter  │ (Server-side)
│  (before render)    │
└─────────────────────┘
    │
    ▼
┌─────────────────────┐
│  resolveVariant()   │
│  - Get/create user  │
│  - Get SDK client   │
│  - Call decide()    │
└─────────────────────┘
    │
    ▼
┌─────────────────────┐
│  Decision made      │
│  isV2 = true/false  │
│  theme = dark/light │
└─────────────────────┘
    │
    ▼
┌─────────────────────┐
│  Render correct     │
│  component variant  │
│  (HTML generated)   │
└─────────────────────┘
    │
    ▼
Response sent to browser
(correct variant from start)
```

### Why Server-Side Resolution Prevents Flicker

1. **Decision before render**: Astro frontmatter runs before HTML generation
2. **No hydration mismatch**: Server and client see same content
3. **No JavaScript required**: Decision made in Node.js, not browser
4. **SEO friendly**: Crawlers see final content immediately

## Tasks/Subtasks

### Task 1: Add Performance Timing [AC 10.5.1, AC 10.5.7]
- [ ] Add `performance.now()` at start of resolveVariant
- [ ] Calculate duration at end
- [ ] Implement `logPerformance()` helper
- [ ] Warn if duration > 200ms

### Task 2: Enhance Logging [AC 10.5.5]
- [ ] Add dev mode check for verbose logging
- [ ] Log decision details in dev mode
- [ ] Log performance in dev mode
- [ ] Use `[FX]` prefix consistently

### Task 3: Implement Variant V2 Logic [AC 10.5.2]
- [ ] Check `decision.enabled` is true
- [ ] Check `decision.variationKey === 'variant_v2'`
- [ ] Set `isV2` boolean accordingly

### Task 4: Implement Control Logic [AC 10.5.3]
- [ ] Handle `variationKey: 'control'`
- [ ] Handle `variationKey: null`
- [ ] Default to V1/light theme

### Task 5: Verify Fallback Behavior [AC 10.5.4]
- [ ] Test with missing SDK key
- [ ] Verify V1 component renders
- [ ] Verify no error shown to user

### Task 6: Error Handling [AC 10.5.5]
- [ ] Wrap SDK calls in try/catch
- [ ] Log errors with full context
- [ ] Return fallback decision on error

### Task 7: Verify No Flicker [AC 10.5.6]
- [ ] Test page load in browser
- [ ] Verify no flash of wrong variant
- [ ] Test with slow network (throttle)
- [ ] Test with disabled JS

## Dev Notes

### Performance Considerations

The SDK should already be initialized (singleton), so variant resolution is fast:

1. **First request**: ~100-500ms (SDK initialization)
2. **Subsequent requests**: ~1-10ms (cached datafile)

The 200ms threshold is for the resolution step only, not SDK init.

### Testing No-Flicker

To verify no content flicker:

1. Open Network tab, enable throttling (Slow 3G)
2. Load `/my-account/personal`
3. Watch for any flash of wrong theme
4. Check that initial paint shows correct variant

### SSR Requirement

This pattern REQUIRES SSR mode in Astro:

```js
// astro.config.mjs
export default defineConfig({
  output: 'server', // or 'hybrid'
});
```

Static generation would bake in one variant at build time.

## Dependencies

- **Blocked by**: Stories 10.1-10.4 (all foundation stories)
- **Blocks**: Stories 10.6-10.7 (V1 components), Stories 10.9-10.12 (V2 components)
- **Can parallel with**: Story 10.8 (Theme system - independent)

## Definition of Done

- [ ] `resolveVariant()` measures and logs performance
- [ ] Resolution completes within 200ms (p95)
- [ ] Slow resolutions logged as warnings
- [ ] `variant_v2` decision sets isV2=true, theme='dark'
- [ ] `control`/null decision sets isV2=false, theme='light'
- [ ] Fallback decision returned when SDK unavailable
- [ ] Errors caught and logged, fallback returned
- [ ] No content flicker on page load
- [ ] Dev mode logging shows decision details
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/optimizely/variant-resolver.ts` - Enhanced with performance timing
- `src/pages/my-account/[type].astro` - Integration with resolution

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
