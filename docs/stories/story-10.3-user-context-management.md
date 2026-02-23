---
id: story-10.3
epic: 10
title: User Context Management
status: ready
priority: critical
points: 3
assignee: unassigned
tags: [fx, optimizely, user-context, cookies, identity]
created: 2026-01-15
dependencies: [story-10.1, story-10.2]
blocks: [story-10.5]
---

# Story 10.3: User Context Management

## User Story

As a **developer**,
I want **persistent user identification via cookies**,
So that **variant assignment is consistent per user (sticky sessions)**.

## Requirements Covered

- **FR-1.4**: Variation assignment shall be consistent per user (sticky sessions)
- **FR-2.3**: User context shall include `accountType` attribute (personal/business)
- **NFR-4**: User variant assignment shall persist for 1 year (cookie duration)
- Architecture Decision: Cookie-based user identity with httpOnly settings

## Acceptance Criteria

### AC 10.3.1: New User ID Generation

**Given** a user visits for the first time (no `optimizely_user_id` cookie)
**When** the variant resolver runs
**Then** a new UUID is generated using `crypto.randomUUID()`
**And** the UUID is stored in cookie `optimizely_user_id`
**And** the cookie has settings:
  - `httpOnly: true`
  - `secure: true`
  - `sameSite: lax`
  - `maxAge: 31536000` (1 year in seconds)
  - `path: /`

### AC 10.3.2: Returning User ID Retrieval

**Given** a user visits again (cookie `optimizely_user_id` exists)
**When** the variant resolver runs
**Then** the existing UUID is read from the cookie
**And** no new cookie is set
**And** the user sees the same variant as their first visit

### AC 10.3.3: User Attributes

**Given** the variant resolver needs to build user context
**When** calling `createUserContext(userId, attributes)`
**Then** attributes include:
  - `accountType`: 'personal' | 'business'
  - `locale`: string (from Astro.currentLocale or 'en')
  - `url`: string (current URL path)
  - `host`: string (request host)
  - `isNewUser`: boolean (true if cookie was just created)

### AC 10.3.4: Cookie Security

**Given** the cookie is set
**When** inspecting the cookie in browser dev tools
**Then** the cookie is NOT accessible via JavaScript (httpOnly)
**And** the cookie is only sent over HTTPS (secure)
**And** the cookie is sent with same-site requests (sameSite: lax)

### AC 10.3.5: User Context Object

**Given** a valid user ID and attributes
**When** `client.createUserContext()` is called
**Then** a valid OptimizelyUserContext object is returned
**And** the object can be used for `decide()` calls

## Technical Notes

### Variant Resolver Implementation (src/optimizely/variant-resolver.ts)

```typescript
import type { AstroGlobal } from 'astro';
import { getOptimizelyClient } from './client';
import type { VariantDecision, AccountType } from './types';

const COOKIE_NAME = 'optimizely_user_id';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year in seconds

interface UserInfo {
  userId: string;
  isNewUser: boolean;
}

/**
 * Get or create user ID from cookies
 */
function getOrCreateUserId(astro: AstroGlobal): UserInfo {
  const existingId = astro.cookies.get(COOKIE_NAME)?.value;

  if (existingId) {
    return { userId: existingId, isNewUser: false };
  }

  // Generate new UUID
  const newId = crypto.randomUUID();

  // Set cookie with secure settings
  astro.cookies.set(COOKIE_NAME, newId, {
    httpOnly: true,
    secure: import.meta.env.PROD, // secure in production
    sameSite: 'lax',
    maxAge: COOKIE_MAX_AGE,
    path: '/',
  });

  return { userId: newId, isNewUser: true };
}

/**
 * Build user attributes for Optimizely context
 */
function buildUserAttributes(
  astro: AstroGlobal,
  accountType: AccountType,
  isNewUser: boolean
): Record<string, string | boolean> {
  return {
    accountType,
    locale: astro.currentLocale || 'en',
    url: astro.url.pathname,
    host: astro.url.host,
    isNewUser,
  };
}

/**
 * Resolve variant for the given flag and account type
 *
 * @param astro - Astro global object (for cookies and request info)
 * @param flagKey - The feature flag key to evaluate
 * @param accountType - 'personal' or 'business'
 * @returns VariantDecision with variant info, or fallback decision if FX unavailable
 */
export async function resolveVariant(
  astro: AstroGlobal,
  flagKey: string,
  accountType: AccountType
): Promise<VariantDecision> {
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
      return fallbackDecision;
    }

    // Build user attributes
    const attributes = buildUserAttributes(astro, accountType, isNewUser);

    // Create user context
    const userContext = client.createUserContext(userId, attributes);

    if (!userContext) {
      console.error('[FX] Failed to create user context');
      return fallbackDecision;
    }

    // Make decision
    const decision = userContext.decide(flagKey);

    return {
      enabled: decision.enabled,
      variationKey: decision.variationKey,
      flagKey: decision.flagKey,
      userId,
      ruleKey: decision.ruleKey,
      reasons: decision.reasons,
    };
  } catch (error) {
    console.error('[FX] Error resolving variant:', error);
    return fallbackDecision;
  }
}

/**
 * Get the current user ID without modifying cookies
 * Returns null if no user ID cookie exists
 */
export function getCurrentUserId(astro: AstroGlobal): string | null {
  return astro.cookies.get(COOKIE_NAME)?.value || null;
}
```

### Types Update (src/optimizely/types.ts)

Add/update types:

```typescript
export type AccountType = 'personal' | 'business';

export interface VariantDecision {
  enabled: boolean;
  variationKey: string | null;
  flagKey: string;
  userId: string;
  ruleKey: string | null;
  reasons: string[];
}

export interface UserAttributes {
  accountType: AccountType;
  locale: string;
  url: string;
  host: string;
  isNewUser: boolean;
}
```

### Cookie Settings Rationale

| Setting | Value | Reason |
|---------|-------|--------|
| httpOnly | true | Prevent XSS access to user ID |
| secure | true (prod) | Prevent MITM attacks |
| sameSite | lax | Allow same-site navigation, prevent CSRF |
| maxAge | 1 year | Long-term variant consistency |
| path | / | Available on all pages |

## Tasks/Subtasks

### Task 1: Create Variant Resolver Module [AC 10.3.1, AC 10.3.2]
- [ ] Create `src/optimizely/variant-resolver.ts`
- [ ] Implement `getOrCreateUserId(astro)` function
- [ ] Read existing cookie if present
- [ ] Generate UUID with `crypto.randomUUID()` if needed
- [ ] Set cookie with secure settings

### Task 2: Implement Cookie Settings [AC 10.3.1, AC 10.3.4]
- [ ] Set `httpOnly: true`
- [ ] Set `secure: import.meta.env.PROD`
- [ ] Set `sameSite: 'lax'`
- [ ] Set `maxAge: 31536000` (1 year)
- [ ] Set `path: '/'`

### Task 3: Build User Attributes [AC 10.3.3]
- [ ] Implement `buildUserAttributes()` function
- [ ] Include `accountType` from parameter
- [ ] Include `locale` from Astro.currentLocale
- [ ] Include `url` from Astro.url.pathname
- [ ] Include `host` from Astro.url.host
- [ ] Include `isNewUser` flag

### Task 4: Implement resolveVariant [AC 10.3.5]
- [ ] Call `getOrCreateUserId()`
- [ ] Get SDK client via `getOptimizelyClient()`
- [ ] Handle null client (return fallback)
- [ ] Call `client.createUserContext(userId, attributes)`
- [ ] Call `userContext.decide(flagKey)`
- [ ] Map decision to `VariantDecision` interface
- [ ] Handle errors with try/catch

### Task 5: Add Helper Functions
- [ ] Implement `getCurrentUserId()` for read-only access
- [ ] Export from index.ts

### Task 6: Update Types
- [ ] Add `UserAttributes` interface to types.ts
- [ ] Export from index.ts

## Dev Notes

### Astro Cookie API

Astro provides a cookie API on the global object:

```typescript
// Read cookie
const value = astro.cookies.get('name')?.value;

// Set cookie
astro.cookies.set('name', value, options);

// Delete cookie
astro.cookies.delete('name');
```

### crypto.randomUUID()

- Available in Node.js 16.7+ and all modern browsers
- Generates RFC 4122 compliant UUIDs
- Cryptographically random
- Example: `'f47ac10b-58cc-4372-a567-0e02b2c3d479'`

### Why Not Session-Based Identity?

- Session IDs change when user clears session storage
- Cookie-based identity persists longer (1 year)
- Ensures consistent variant even across sessions
- Better for experiment integrity

## Dependencies

- **Blocked by**: Story 10.1 (SDK Installation), Story 10.2 (Singleton Pattern)
- **Blocks**: Story 10.5 (Server-Side Variant Resolution)
- **Can parallel with**: Story 10.4 (Route Handler structure only)

## Definition of Done

- [ ] `src/optimizely/variant-resolver.ts` created
- [ ] `getOrCreateUserId()` generates/retrieves user ID
- [ ] Cookie set with correct security settings
- [ ] `buildUserAttributes()` includes all required attributes
- [ ] `resolveVariant()` returns valid `VariantDecision`
- [ ] Fallback decision returned when SDK unavailable
- [ ] `getCurrentUserId()` helper available
- [ ] Types exported from index.ts
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/optimizely/variant-resolver.ts` - Variant resolution logic
- `src/optimizely/types.ts` - Updated with UserAttributes
- `src/optimizely/index.ts` - Updated exports

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
