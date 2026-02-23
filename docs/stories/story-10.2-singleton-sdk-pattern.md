---
id: story-10.2
epic: 10
title: Singleton SDK Pattern
status: ready
priority: critical
points: 2
assignee: unassigned
tags: [fx, optimizely, sdk, singleton, infrastructure]
created: 2026-01-15
dependencies: [story-10.1]
blocks: [story-10.3, story-10.4, story-10.5]
---

# Story 10.2: Singleton SDK Pattern

## User Story

As a **developer**,
I want **the SDK client to use a singleton pattern**,
So that **memory is efficient and flag config is cached across requests**.

## Requirements Covered

- **NFR-1**: Variant resolution shall complete within 200ms
- **NFR-2**: FX failure shall not block page rendering
- Architecture Decision: Singleton SDK with lazy initialization

## Acceptance Criteria

### AC 10.2.1: First Call Creates Instance

**Given** the SDK client has not been initialized
**When** `getOptimizelyClient()` is called for the first time
**Then** a new client instance is created via `createOptimizelyClient()`
**And** `onReady()` is awaited before returning

### AC 10.2.2: Subsequent Calls Return Cached Instance

**Given** the SDK client has already been initialized
**When** `getOptimizelyClient()` is called again
**Then** the existing cached instance is returned immediately
**And** no new initialization occurs
**And** no additional network requests are made

### AC 10.2.3: Concurrent Request Handling

**Given** multiple concurrent requests call `getOptimizelyClient()`
**When** the first request is still initializing (promise pending)
**Then** all requests wait for the same promise
**And** only one client instance is created
**And** all requests receive the same client instance

### AC 10.2.4: Null Client Caching

**Given** the SDK key is not configured
**When** `getOptimizelyClient()` is called multiple times
**Then** `null` is returned each time
**And** warning is logged only once (first call)
**And** no repeated initialization attempts

### AC 10.2.5: Client Instance Persistence

**Given** a client instance exists
**When** the Astro server handles multiple page requests
**Then** the same client instance is reused across all requests
**And** the datafile cache is shared

## Technical Notes

### Singleton Implementation (src/optimizely/client.ts)

Update `client.ts` to add singleton pattern:

```typescript
import * as optimizelySDK from '@optimizely/optimizely-sdk';

const FX_SDK_KEY = import.meta.env.OPTIMIZELY_FX_SDK_KEY;

// Singleton state
let clientInstance: optimizelySDK.Client | null = null;
let clientPromise: Promise<optimizelySDK.Client | null> | null = null;
let initAttempted = false;

/**
 * Creates a new Optimizely FX client instance
 * Internal function - use getOptimizelyClient() for singleton access
 */
async function createOptimizelyClient(): Promise<optimizelySDK.Client | null> {
  if (!FX_SDK_KEY) {
    console.warn('[FX] SDK key not configured, FX disabled');
    return null;
  }

  try {
    const client = optimizelySDK.createInstance({
      sdkKey: FX_SDK_KEY,
      datafileOptions: {
        autoUpdate: true,
        updateInterval: 30000,
      },
      eventBatchSize: 10,
      eventFlushInterval: 1000,
    });

    if (!client) {
      console.error('[FX] Failed to create SDK instance');
      return null;
    }

    const readyResult = await client.onReady({ timeout: 5000 });

    if (readyResult.success) {
      console.log('[FX] SDK initialized');
    } else {
      console.warn('[FX] SDK ready timeout, proceeding with cached config');
    }

    return client;
  } catch (error) {
    console.error('[FX] SDK initialization error:', error);
    return null;
  }
}

/**
 * Gets the Optimizely FX client singleton
 *
 * - First call: Creates and caches the client
 * - Subsequent calls: Returns cached client immediately
 * - Concurrent calls: Share the same initialization promise
 * - Missing SDK key: Returns null (logged once)
 */
export async function getOptimizelyClient(): Promise<optimizelySDK.Client | null> {
  // Return cached instance immediately if available
  if (clientInstance !== null) {
    return clientInstance;
  }

  // If no SDK key and we've already attempted init, return null without re-logging
  if (!FX_SDK_KEY && initAttempted) {
    return null;
  }

  // If initialization is in progress, wait for it
  if (clientPromise !== null) {
    return clientPromise;
  }

  // Mark that we've attempted initialization
  initAttempted = true;

  // Create the initialization promise
  clientPromise = createOptimizelyClient().then(client => {
    clientInstance = client;
    return client;
  });

  return clientPromise;
}

/**
 * Check if the SDK client is initialized
 * Useful for synchronous checks without triggering initialization
 */
export function isClientInitialized(): boolean {
  return clientInstance !== null;
}

/**
 * Get client synchronously if already initialized
 * Returns null if not yet initialized (does NOT trigger initialization)
 */
export function getClientSync(): optimizelySDK.Client | null {
  return clientInstance;
}

// For testing purposes only - resets singleton state
export function __resetForTesting(): void {
  clientInstance = null;
  clientPromise = null;
  initAttempted = false;
}
```

### Usage Pattern

```typescript
// In route handler or page
import { getOptimizelyClient } from '../optimizely';

// Get client (creates on first call, cached thereafter)
const client = await getOptimizelyClient();

if (client) {
  // Make flag decision
  const user = client.createUserContext('user-123');
  const decision = user.decide('my_account_experiment');
} else {
  // Fallback to control variant
}
```

### Memory Considerations

- Single client instance for entire server process
- Datafile cached in memory (~10-50KB typical)
- Event queue shared across requests
- No per-request overhead after first initialization

## Tasks/Subtasks

### Task 1: Add Singleton State Variables [AC 10.2.1]
- [ ] Add `clientInstance` variable (initially null)
- [ ] Add `clientPromise` variable (initially null)
- [ ] Add `initAttempted` flag (initially false)

### Task 2: Implement getOptimizelyClient [AC 10.2.1, AC 10.2.2]
- [ ] Check for cached instance first (fast path)
- [ ] Check for missing SDK key (skip reinit)
- [ ] Check for pending promise (concurrent requests)
- [ ] Create promise if none exists
- [ ] Cache result in clientInstance

### Task 3: Handle Concurrent Requests [AC 10.2.3]
- [ ] Store promise before awaiting
- [ ] Return same promise to all concurrent callers
- [ ] Verify only one createOptimizelyClient call

### Task 4: Handle Null Client Caching [AC 10.2.4]
- [ ] Track `initAttempted` flag
- [ ] Return null without re-logging on subsequent calls
- [ ] Prevent repeated initialization attempts

### Task 5: Add Helper Functions [AC 10.2.5]
- [ ] Implement `isClientInitialized()`
- [ ] Implement `getClientSync()`
- [ ] Implement `__resetForTesting()` for tests

### Task 6: Update Exports
- [ ] Export `getOptimizelyClient` from index.ts
- [ ] Export `isClientInitialized` from index.ts
- [ ] Export `getClientSync` from index.ts

## Dev Notes

### Why Singleton Pattern?

1. **Performance**: SDK initialization involves network request for datafile
2. **Caching**: Datafile is cached in client, shared across requests
3. **Event Batching**: Events are batched per client instance
4. **Memory**: Only one client instance in memory

### Concurrent Request Handling

The pattern handles this race condition:

```
Request 1: getOptimizelyClient() → starts init
Request 2: getOptimizelyClient() → sees no instance, no promise yet
Request 3: getOptimizelyClient() → sees no instance, no promise yet
```

By storing the promise immediately:

```
Request 1: getOptimizelyClient() → creates promise, stores it
Request 2: getOptimizelyClient() → returns stored promise
Request 3: getOptimizelyClient() → returns stored promise
```

### SSR Context

In Astro SSR:
- Server process stays alive between requests (in dev and production)
- Singleton persists for lifetime of server process
- Cold starts will re-initialize (acceptable)

## Dependencies

- **Blocked by**: Story 10.1 (SDK Installation)
- **Blocks**: Story 10.3 (User Context), Story 10.4 (Route Handler), Story 10.5 (Variant Resolution)
- **Can parallel with**: None

## Definition of Done

- [ ] `getOptimizelyClient()` implemented with singleton pattern
- [ ] First call creates client, subsequent calls return cached
- [ ] Concurrent requests share same promise
- [ ] Null client cached (no repeated warnings)
- [ ] Helper functions implemented (isClientInitialized, getClientSync)
- [ ] __resetForTesting() available for tests
- [ ] No race conditions in concurrent request handling
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/optimizely/client.ts` - Updated with singleton pattern
- `src/optimizely/index.ts` - Updated exports

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
