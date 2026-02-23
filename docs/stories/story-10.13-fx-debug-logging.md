---
id: story-10.13
epic: 10
title: FX Debug Logging
status: ready
priority: medium
points: 2
assignee: unassigned
tags: [fx, optimizely, debug, observability, logging]
created: 2026-01-16
dependencies: [story-10.5]
blocks: [story-10.14]
---

# Story 10.13: FX Debug Logging

## User Story

As a **developer**,
I want **console logs for FX decisions**,
So that **I can troubleshoot variant assignment**.

## Requirements Covered

- **FR-4.2**: System shall log variant decisions for debugging
- **FR-4.3**: Error states shall be captured in debug infrastructure
- Architecture Decision: Comprehensive logging for development and troubleshooting

## Acceptance Criteria

### AC 10.13.1: Dev Mode Logging

**Given** `OPTIMIZELY_DEV_MODE=true` is set in environment variables
**When** a variant decision is made
**Then** the following is logged to console with `[FX]` prefix:
  - Flag key
  - User ID
  - Decision result (enabled, variationKey)
  - Rule key (if applicable)
  - Decision reasons array
  - User attributes object
  - Performance timing

### AC 10.13.2: Production Mode (No Logging)

**Given** `OPTIMIZELY_DEV_MODE` is NOT set or is `false`
**When** a variant decision is made
**Then** no decision details are logged to console
**And** only errors and warnings are logged
**And** performance is not impacted by logging overhead

### AC 10.13.3: Error Logging (All Modes)

**Given** an error occurs during variant resolution
**When** the error is caught
**Then** the error is logged with:
  - `[FX]` prefix
  - Error message
  - Stack trace
  - Full context (flag key, user ID, attempt details)
**And** logging happens regardless of dev mode setting

### AC 10.13.4: Warning Logging (All Modes)

**Given** the FX SDK is unavailable or misconfigured
**When** attempting to resolve a variant
**Then** a warning is logged:
  - `[FX]` prefix
  - Warning type (e.g., "SDK key not configured", "SDK initialization failed")
  - Fallback behavior description
**And** warnings are visible in both dev and production

### AC 10.13.5: Performance Logging (Dev Mode Only)

**Given** `OPTIMIZELY_DEV_MODE=true` is set
**When** variant resolution completes
**Then** performance metrics are logged:
  - Resolution duration in milliseconds (X.XX ms)
  - Flag key
  - Resolved variant
**And** slow resolutions (> 200ms) are logged as warnings in all modes

### AC 10.13.6: SDK Initialization Logging

**Given** the SDK is initializing
**When** initialization succeeds
**Then** log: `[FX] SDK initialized successfully`
**When** initialization fails
**Then** log error: `[FX] SDK initialization failed: {error}`
**When** SDK key is not configured
**Then** log warning: `[FX] SDK key not configured, FX disabled`

## Technical Notes

### Enhanced Debug Module (src/optimizely/debug.ts)

Create a dedicated debug module for structured logging:

```typescript
/**
 * FX Debug Logging Utilities
 * Centralized logging for Optimizely FX decisions and errors
 */

const PREFIX = '[FX]';

/**
 * Check if dev mode is enabled
 */
export function isDevMode(): boolean {
  return import.meta.env.OPTIMIZELY_DEV_MODE === 'true';
}

/**
 * Log variant decision details (dev mode only)
 */
export function logDecision(
  flagKey: string,
  userId: string,
  decision: {
    enabled: boolean;
    variationKey: string | null;
    ruleKey: string | null;
    reasons: string[];
  },
  attributes: Record<string, any>,
  durationMs?: number
): void {
  if (!isDevMode()) return;

  console.log(`${PREFIX} Decision:`, {
    flagKey,
    userId,
    variationKey: decision.variationKey,
    enabled: decision.enabled,
    ruleKey: decision.ruleKey,
    reasons: decision.reasons,
    attributes,
    durationMs: durationMs ? `${durationMs.toFixed(2)}ms` : undefined,
  });
}

/**
 * Log SDK initialization success
 */
export function logInit(): void {
  console.log(`${PREFIX} SDK initialized successfully`);
}

/**
 * Log SDK initialization failure
 */
export function logInitError(error: unknown): void {
  console.error(`${PREFIX} SDK initialization failed:`, error);
}

/**
 * Log SDK key not configured warning
 */
export function logNoSdkKey(): void {
  console.warn(`${PREFIX} SDK key not configured, FX disabled`);
}

/**
 * Log variant resolution error
 */
export function logResolutionError(
  flagKey: string,
  userId: string,
  error: unknown
): void {
  console.error(`${PREFIX} Error resolving variant:`, {
    flagKey,
    userId,
    error,
    stack: error instanceof Error ? error.stack : undefined,
  });
}

/**
 * Log performance metrics
 */
export function logPerformance(
  flagKey: string,
  variant: string,
  durationMs: number
): void {
  const threshold = 200;

  if (durationMs > threshold) {
    // Always warn on slow resolution
    console.warn(
      `${PREFIX} Slow variant resolution: ${durationMs.toFixed(2)}ms for ${flagKey} -> ${variant}`
    );
  } else if (isDevMode()) {
    // Only log fast resolutions in dev mode
    console.log(
      `${PREFIX} Variant resolution: ${durationMs.toFixed(2)}ms for ${flagKey} -> ${variant}`
    );
  }
}

/**
 * Log user context creation
 */
export function logUserContext(userId: string, attributes: Record<string, any>): void {
  if (!isDevMode()) return;

  console.log(`${PREFIX} User context created:`, {
    userId,
    attributes,
  });
}

/**
 * Log fallback decision
 */
export function logFallback(flagKey: string, reason: string): void {
  if (isDevMode()) {
    console.log(`${PREFIX} Using fallback for ${flagKey}: ${reason}`);
  }
}
```

### Integration with Client (src/optimizely/client.ts)

Update the SDK client to use debug logging:

```typescript
import { logInit, logInitError, logNoSdkKey } from './debug';

// ... existing code ...

async function createOptimizelyClient(): Promise<OptimizelySDK | null> {
  const sdkKey = import.meta.env.OPTIMIZELY_FX_SDK_KEY;

  if (!sdkKey) {
    logNoSdkKey();
    return null;
  }

  try {
    const client = optimizely.createInstance({
      sdkKey,
      // ... config ...
    });

    await client.onReady();
    logInit();
    return client;
  } catch (error) {
    logInitError(error);
    return null;
  }
}
```

### Integration with Variant Resolver (src/optimizely/variant-resolver.ts)

Update the variant resolver to use debug logging:

```typescript
import {
  logDecision,
  logPerformance,
  logResolutionError,
  logFallback,
  logUserContext,
} from './debug';

export async function resolveVariant(
  astro: AstroGlobal,
  flagKey: string,
  accountType: AccountType
): Promise<VariantDecision> {
  const startTime = performance.now();

  const { userId, isNewUser } = getOrCreateUserId(astro);

  const fallbackDecision: VariantDecision = {
    enabled: false,
    variationKey: null,
    flagKey,
    userId,
    ruleKey: null,
    reasons: ['FX unavailable, using fallback'],
  };

  try {
    const client = await getOptimizelyClient();

    if (!client) {
      logFallback(flagKey, 'SDK client unavailable');
      logPerformance(flagKey, 'fallback-no-client', performance.now() - startTime);
      return fallbackDecision;
    }

    const attributes = buildUserAttributes(astro, accountType, isNewUser);
    const userContext = client.createUserContext(userId, attributes);

    if (!userContext) {
      console.error('[FX] Failed to create user context');
      logFallback(flagKey, 'User context creation failed');
      logPerformance(flagKey, 'fallback-no-context', performance.now() - startTime);
      return fallbackDecision;
    }

    logUserContext(userId, attributes);

    const decision = userContext.decide(flagKey);

    const result: VariantDecision = {
      enabled: decision.enabled,
      variationKey: decision.variationKey,
      flagKey: decision.flagKey,
      userId,
      ruleKey: decision.ruleKey,
      reasons: decision.reasons,
    };

    const duration = performance.now() - startTime;
    logPerformance(flagKey, decision.variationKey || 'control', duration);
    logDecision(flagKey, userId, decision, attributes, duration);

    return result;
  } catch (error) {
    logResolutionError(flagKey, userId, error);
    logPerformance(flagKey, 'fallback-error', performance.now() - startTime);
    return fallbackDecision;
  }
}
```

### Example Console Output (Dev Mode)

```
[FX] SDK initialized successfully
[FX] User context created: {
  userId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  attributes: {
    accountType: "personal",
    locale: "en",
    url: "/my-account/personal",
    host: "localhost:4321",
    isNewUser: false
  }
}
[FX] Decision: {
  flagKey: "my_account_experiment",
  userId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  variationKey: "variant_v2",
  enabled: true,
  ruleKey: "my_account_50_50_test",
  reasons: ["User bucketed into variation"],
  attributes: { ... },
  durationMs: "3.45ms"
}
[FX] Variant resolution: 3.45ms for my_account_experiment -> variant_v2
```

### Example Console Output (Production)

```
// No output for successful decisions
// Only errors and warnings:

[FX] Slow variant resolution: 245.12ms for my_account_experiment -> variant_v2
```

## Tasks/Subtasks

### Task 1: Create Debug Module [AC 10.13.1, AC 10.13.2]
- [ ] Create `src/optimizely/debug.ts`
- [ ] Implement `isDevMode()` helper
- [ ] Implement `logDecision()` with dev mode check
- [ ] Implement structured logging functions

### Task 2: Implement Error Logging [AC 10.13.3]
- [ ] Implement `logResolutionError()` for variant errors
- [ ] Implement `logInitError()` for SDK errors
- [ ] Include stack traces and context
- [ ] Ensure errors log in all modes

### Task 3: Implement Warning Logging [AC 10.13.4]
- [ ] Implement `logNoSdkKey()` for missing SDK key
- [ ] Implement `logFallback()` for fallback scenarios
- [ ] Ensure warnings log in all modes

### Task 4: Implement Performance Logging [AC 10.13.5]
- [ ] Implement `logPerformance()` with threshold check
- [ ] Warn on slow resolutions (> 200ms) in all modes
- [ ] Log fast resolutions only in dev mode

### Task 5: Integrate with Client [AC 10.13.6]
- [ ] Update `client.ts` to use debug logging
- [ ] Log SDK initialization success/failure
- [ ] Log missing SDK key warning

### Task 6: Integrate with Variant Resolver
- [ ] Update `variant-resolver.ts` to use debug logging
- [ ] Log decision details in dev mode
- [ ] Log performance metrics
- [ ] Log user context creation
- [ ] Log errors and fallbacks

### Task 7: Environment Configuration
- [ ] Document `OPTIMIZELY_DEV_MODE` in `.env.example`
- [ ] Test logging with dev mode on/off
- [ ] Verify no performance impact in production

## Dev Notes

### Why Centralized Logging?

A dedicated debug module provides:
1. **Consistency**: All FX logs use same prefix and format
2. **Toggleability**: Easy to enable/disable via environment variable
3. **Maintainability**: Single place to update logging behavior
4. **Performance**: No logging overhead in production

### Dev Mode vs Production

**Dev Mode (`OPTIMIZELY_DEV_MODE=true`):**
- Verbose decision logging
- User context logging
- Performance metrics for all resolutions
- Helpful for development and QA

**Production:**
- No decision details logged
- Only errors and warnings
- Performance warnings for slow resolutions
- Minimal console noise

### Environment Variable Setup

```env
# .env or .env.local
OPTIMIZELY_DEV_MODE=true  # Enable verbose FX logging
```

For production deployments, leave this unset or set to `false`.

## Dependencies

- **Blocked by**: Story 10.5 (Variant Resolution - needs integration points)
- **Blocks**: Story 10.14 (Debug Panel - will use this logging)
- **Can parallel with**: Stories 10.6-10.12 (component stories)

## Definition of Done

- [ ] `src/optimizely/debug.ts` created with all logging functions
- [ ] Dev mode check (`isDevMode()`) implemented
- [ ] Decision logging in dev mode with full context
- [ ] Error logging in all modes with stack traces
- [ ] Warning logging in all modes for SDK issues
- [ ] Performance logging with 200ms threshold
- [ ] SDK initialization logging
- [ ] Client integration updated to use debug module
- [ ] Variant resolver integration updated to use debug module
- [ ] `OPTIMIZELY_DEV_MODE` documented in `.env.example`
- [ ] Tested with dev mode on (verbose logs)
- [ ] Tested with dev mode off (errors/warnings only)
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/optimizely/debug.ts` - New debug logging module
- `src/optimizely/client.ts` - Updated to use debug logging
- `src/optimizely/variant-resolver.ts` - Updated to use debug logging
- `.env.example` - Add OPTIMIZELY_DEV_MODE

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-16 | Story created | PM Agent |
