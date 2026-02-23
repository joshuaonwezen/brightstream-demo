---
id: story-10.1
epic: 10
title: Install Optimizely FX SDK
status: ready
priority: critical
points: 2
assignee: unassigned
tags: [fx, optimizely, sdk, infrastructure]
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

- **FR-1.1**: System shall use a single feature flag to control My Account page variants
- **FR-2.2**: System shall fall back to control variant if FX SDK unavailable
- **NFR-2**: FX failure shall not block page rendering

## Acceptance Criteria

### AC 10.1.1: SDK Dependency Installation

**Given** the project has no FX SDK dependency
**When** I run `npm install @optimizely/optimizely-sdk`
**Then** the SDK is added to package.json dependencies
**And** TypeScript types are available via `@optimizely/optimizely-sdk`

### AC 10.1.2: SDK Client Creation

**Given** environment variable `OPTIMIZELY_FX_SDK_KEY` is configured
**When** the application starts and `createOptimizelyClient()` is called
**Then** the SDK client initializes successfully
**And** logs `[FX] SDK initialized` to console

### AC 10.1.3: Graceful Degradation - Missing Key

**Given** environment variable `OPTIMIZELY_FX_SDK_KEY` is NOT configured
**When** `createOptimizelyClient()` is called
**Then** the function returns `null`
**And** logs `[FX] SDK key not configured, FX disabled` as a warning
**And** no error is thrown

### AC 10.1.4: SDK Ready State

**Given** the SDK client is created
**When** `client.onReady()` resolves
**Then** the SDK is ready to make decisions
**And** the `success` field in the result is `true`

### AC 10.1.5: SDK Ready Timeout

**Given** the SDK client is created but network is slow
**When** `onReady()` takes longer than 5 seconds
**Then** the promise resolves with `success: false`
**And** the application can proceed with fallback behavior

## Technical Notes

### File Structure

```
src/optimizely/
├── client.ts       # SDK client creation and management
├── types.ts        # TypeScript interfaces for FX
└── index.ts        # Public exports
```

### SDK Client Implementation (src/optimizely/client.ts)

```typescript
import * as optimizelySDK from '@optimizely/optimizely-sdk';

const FX_SDK_KEY = import.meta.env.OPTIMIZELY_FX_SDK_KEY;

/**
 * Creates a new Optimizely FX client instance
 * Returns null if SDK key is not configured
 */
export async function createOptimizelyClient(): Promise<optimizelySDK.Client | null> {
  if (!FX_SDK_KEY) {
    console.warn('[FX] SDK key not configured, FX disabled');
    return null;
  }

  try {
    const client = optimizelySDK.createInstance({
      sdkKey: FX_SDK_KEY,
      // Polling for datafile updates every 30 seconds
      datafileOptions: {
        autoUpdate: true,
        updateInterval: 30000, // 30 seconds
      },
      // Batch events for efficiency
      eventBatchSize: 10,
      eventFlushInterval: 1000, // 1 second
    });

    if (!client) {
      console.error('[FX] Failed to create SDK instance');
      return null;
    }

    // Wait for SDK to be ready with timeout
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
```

### Types Definition (src/optimizely/types.ts)

```typescript
import type * as optimizelySDK from '@optimizely/optimizely-sdk';

export type OptimizelyClient = optimizelySDK.Client;

export interface FXConfig {
  sdkKey: string;
  datafileUpdateInterval: number;
  readyTimeout: number;
}

export interface VariantDecision {
  enabled: boolean;
  variationKey: string | null;
  flagKey: string;
  userId: string;
  ruleKey: string | null;
  reasons: string[];
}

export type AccountType = 'personal' | 'business';
```

### Environment Variables

Add to `.env.example`:

```env
# Optimizely Feature Experimentation
OPTIMIZELY_FX_SDK_KEY=your-sdk-key-here

# Optional: Enable FX debug mode
OPTIMIZELY_DEV_MODE=false
```

### Package.json Update

```json
{
  "dependencies": {
    "@optimizely/optimizely-sdk": "^5.3.0"
  }
}
```

## Tasks/Subtasks

### Task 1: Install SDK Dependency [AC 10.1.1]
- [ ] Run `npm install @optimizely/optimizely-sdk`
- [ ] Verify package.json updated
- [ ] Verify TypeScript types available

### Task 2: Create Types Module [AC 10.1.1]
- [ ] Create `src/optimizely/types.ts`
- [ ] Define `OptimizelyClient` type alias
- [ ] Define `VariantDecision` interface
- [ ] Define `AccountType` type
- [ ] Define `FXConfig` interface

### Task 3: Create Client Module [AC 10.1.2, AC 10.1.3]
- [ ] Create `src/optimizely/client.ts`
- [ ] Implement `createOptimizelyClient()` function
- [ ] Read `OPTIMIZELY_FX_SDK_KEY` from environment
- [ ] Return null if key missing (with warning log)
- [ ] Configure datafile polling (30s interval)
- [ ] Configure event batching

### Task 4: Implement Ready State Handling [AC 10.1.4, AC 10.1.5]
- [ ] Call `client.onReady()` with 5s timeout
- [ ] Handle success case with log
- [ ] Handle timeout case with warning log
- [ ] Return client regardless of ready state (for caching)

### Task 5: Create Index Export [AC 10.1.1]
- [ ] Create `src/optimizely/index.ts`
- [ ] Export `createOptimizelyClient`
- [ ] Export types from `types.ts`

### Task 6: Update Environment Configuration
- [ ] Add `OPTIMIZELY_FX_SDK_KEY` to `.env.example`
- [ ] Add `OPTIMIZELY_DEV_MODE` to `.env.example`
- [ ] Document environment variables

## Dev Notes

### Architecture Context

- The Optimizely FX SDK is used for server-side feature flag decisions
- SDK key must be server-side only (use `import.meta.env` not public env vars)
- The SDK caches the datafile locally and polls for updates
- Event tracking is batched for performance

### SDK Version Notes

- Using `@optimizely/optimizely-sdk` v5.x (latest stable)
- SDK supports both polling and webhook-based datafile updates
- For SSR, polling is preferred as webhooks require additional infrastructure

### Error Handling Strategy

- All SDK errors should be caught and logged
- Never throw errors that would break page rendering
- Return null on failure, let calling code handle fallback

## Dependencies

- **Blocked by**: None
- **Blocks**: Story 10.2 (Singleton Pattern), Story 10.3 (User Context)
- **Can parallel with**: None (foundational story)

## Definition of Done

- [ ] `@optimizely/optimizely-sdk` added to package.json
- [ ] `src/optimizely/client.ts` created with `createOptimizelyClient()`
- [ ] `src/optimizely/types.ts` created with type definitions
- [ ] `src/optimizely/index.ts` exports public API
- [ ] SDK initializes when key is configured
- [ ] SDK returns null gracefully when key is missing
- [ ] Ready timeout handled (5s)
- [ ] Environment variables documented in `.env.example`
- [ ] Console logs follow `[FX]` prefix pattern
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/optimizely/client.ts` - SDK client creation
- `src/optimizely/types.ts` - TypeScript interfaces
- `src/optimizely/index.ts` - Public exports
- `.env.example` - Environment variable documentation
- `package.json` - Dependency update

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
