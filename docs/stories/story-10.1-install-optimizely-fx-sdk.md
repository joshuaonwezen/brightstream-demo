---
id: story-10.1
epic: 10
title: Install Optimizely FX SDK
status: ready
priority: critical
points: 2
assignee: unassigned
tags: [fx, optimizely, sdk, infrastructure, setup]
created: 2026-01-15
dependencies: []
blocks: [story-10.2, story-10.3]
---

# Story 10.1: Install Optimizely FX SDK

## User Story

As a **developer**,
I want **the Optimizely FX SDK installed and configured**,
So that **the application can make feature flag decisions**.

## Requirements Covered

- Architecture Decision: Install `@optimizely/optimizely-sdk` dependency
- Architecture Decision: Environment variable `OPTIMIZELY_FX_SDK_KEY` required

## Acceptance Criteria

### AC 10.1.1: SDK Dependency Installed

**Given** the project has no FX SDK dependency
**When** I run `npm install @optimizely/optimizely-sdk`
**Then** the SDK is added to package.json dependencies
**And** TypeScript types are available from the package

### AC 10.1.2: SDK Initializes Successfully

**Given** environment variable `OPTIMIZELY_FX_SDK_KEY` is configured
**When** the application starts
**Then** the SDK client initializes successfully
**And** logs "[FX] SDK initialized" to console

### AC 10.1.3: Graceful Degradation

**Given** environment variable `OPTIMIZELY_FX_SDK_KEY` is NOT configured
**When** the application starts
**Then** the SDK returns null (graceful degradation)
**And** logs "[FX] SDK key not configured, FX disabled" as warning
**And** the application continues to function

### AC 10.1.4: Environment Variable Documentation

**Given** a developer setting up the project
**When** reviewing `.env.example`
**Then** `OPTIMIZELY_FX_SDK_KEY` is documented
**And** instructions for obtaining the key are provided

## Technical Notes

### Installation Command

```bash
npm install @optimizely/optimizely-sdk
```

### Client Module (src/optimizely/client.ts)

```typescript
import {
  createInstance,
  createPollingProjectConfigManager,
  createBatchEventProcessor,
  OptimizelyDecideOption,
} from '@optimizely/optimizely-sdk';
import type { Client as OptimizelySDK } from '@optimizely/optimizely-sdk';

export type { OptimizelySDK };

/**
 * Create and initialize Optimizely FX client
 * Returns null if SDK key is not configured
 */
async function createOptimizelyClient(): Promise<OptimizelySDK | null> {
  const sdkKey = import.meta.env.OPTIMIZELY_FX_SDK_KEY;

  if (!sdkKey) {
    console.warn('[FX] SDK key not configured, FX disabled');
    return null;
  }

  try {
    // Create project config manager with polling (updates every 30s)
    const configManager = createPollingProjectConfigManager({
      sdkKey,
      pollingIntervalMs: 30000, // 30 seconds
    });

    // Create event processor for batching
    const eventProcessor = createBatchEventProcessor({
      eventDispatcherOptions: {
        // Batch and send events
      },
    });

    // Create Optimizely client
    const client = createInstance({
      sdkKey,
      projectConfigManager: configManager,
      eventProcessor,
      defaultDecideOptions: [
        OptimizelyDecideOption.INCLUDE_REASONS, // Include decision reasons for debugging
      ],
    });

    // Wait for SDK to be ready (datafile downloaded)
    await client.onReady();

    console.log('[FX] SDK initialized successfully');
    return client;
  } catch (error) {
    console.error('[FX] Failed to initialize SDK:', error);
    return null;
  }
}

export { createOptimizelyClient };
```

### Types Module (src/optimizely/types.ts)

```typescript
/**
 * Re-export commonly used Optimizely types
 */
export type {
  Client as OptimizelySDK,
  OptimizelyDecision,
  OptimizelyUserContext,
  EventTags,
} from '@optimizely/optimizely-sdk';

/**
 * Account type for user context
 */
export type AccountType = 'personal' | 'business';

/**
 * Variant decision result
 */
export interface VariantDecision {
  enabled: boolean;
  variationKey: string | null;
  flagKey: string;
  userId: string;
  ruleKey: string | null;
  reasons: string[];
}
```

### Environment Variable (.env.example)

```bash
# Optimizely Feature Experimentation SDK Key
# Obtain from: https://app.optimizely.com/v2/projects/YOUR_PROJECT/settings/environments
OPTIMIZELY_FX_SDK_KEY=your_sdk_key_here
```

### Index Export (src/optimizely/index.ts)

```typescript
export { createOptimizelyClient } from './client';
export type { OptimizelySDK } from './client';
export * from './types';
```

## Tasks/Subtasks

### Task 1: Install SDK Package [AC 10.1.1]
- [ ] Run `npm install @optimizely/optimizely-sdk`
- [ ] Verify package.json updated
- [ ] Verify TypeScript types available

### Task 2: Create Optimizely Module Directory
- [ ] Create `src/optimizely/` directory
- [ ] Prepare for client, types, and other modules

### Task 3: Create Client Module [AC 10.1.2, AC 10.1.3]
- [ ] Create `src/optimizely/client.ts`
- [ ] Implement `createOptimizelyClient()` function
- [ ] Check for SDK key environment variable
- [ ] Return null if key missing (with warning log)
- [ ] Create polling config manager (30s interval)
- [ ] Create batch event processor
- [ ] Create Optimizely instance with INCLUDE_REASONS option
- [ ] Await `client.onReady()`
- [ ] Log success or error
- [ ] Export function and type

### Task 4: Create Types Module
- [ ] Create `src/optimizely/types.ts`
- [ ] Re-export Optimizely types
- [ ] Define `AccountType` type
- [ ] Define `VariantDecision` interface
- [ ] Export all types

### Task 5: Create Index Export
- [ ] Create `src/optimizely/index.ts`
- [ ] Export client function
- [ ] Export all types

### Task 6: Document Environment Variable [AC 10.1.4]
- [ ] Add `OPTIMIZELY_FX_SDK_KEY` to `.env.example`
- [ ] Add comment with instructions

### Task 7: Test SDK Initialization
- [ ] Start dev server with SDK key configured
- [ ] Verify "[FX] SDK initialized" log
- [ ] Start dev server without SDK key
- [ ] Verify warning log and null return

## Dev Notes

### Optimizely SDK Architecture

The SDK uses:

1. **Project Config Manager**: Downloads and caches the datafile (feature flag configuration)
2. **Event Processor**: Batches and sends impression/conversion events
3. **Client**: Main interface for making decisions

### Polling Interval

30 seconds is a good balance between freshness and API load. Optimizely recommends 30-60 seconds.

### Why onReady()?

`onReady()` ensures the datafile is downloaded before making decisions. Without it, early decisions might use stale data or fail.

### TypeScript Types

The SDK includes TypeScript definitions, so no `@types` package is needed.

## Dependencies

- **Blocked by**: None (first story in epic)
- **Blocks**: Story 10.2 (Singleton Pattern), Story 10.3 (User Context)
- **Can parallel with**: Documentation tasks

## Definition of Done

- [ ] `@optimizely/optimizely-sdk` added to package.json
- [ ] `src/optimizely/client.ts` created
- [ ] `src/optimizely/types.ts` created
- [ ] `src/optimizely/index.ts` created
- [ ] `createOptimizelyClient()` function implemented
- [ ] Polling config manager configured (30s)
- [ ] Batch event processor configured
- [ ] `INCLUDE_REASONS` option set
- [ ] SDK key check and null return implemented
- [ ] Success and warning logs implemented
- [ ] `.env.example` updated with SDK key
- [ ] Manual test with/without SDK key passes
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `package.json` - Add @optimizely/optimizely-sdk dependency
- `src/optimizely/client.ts` - SDK client creation
- `src/optimizely/types.ts` - TypeScript types
- `src/optimizely/index.ts` - Module exports
- `.env.example` - Environment variable documentation

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
