---
name: optimizely-fx-integration
description: Integrate Optimizely Feature Experimentation SDK for A/B testing and feature flags. Use when implementing variant resolution, user context management, experiment flags, or content personalization based on experiments.
---

# Optimizely Feature Experimentation Integration

Integrate Optimizely Feature Experimentation (FX) SDK to enable A/B testing and feature flags for CMS content.

## When to Use This Skill

**Use this skill when:**
- Setting up the FX SDK in an Astro project
- Implementing A/B testing for CMS content
- Creating user context with attributes
- Building variant resolution for Visual Builder
- Managing experiment flags
- Debugging experiment decisions

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      User Request                            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  1. Get/Create User ID (Cookie)                             │
│     - Check for existing cookie (1-year expiry)             │
│     - Generate UUID if not exists                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  2. Create User Context                                      │
│     - User ID                                                │
│     - Attributes (locale, path, device, etc.)               │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  3. Fetch CMS Content                                        │
│     - Get base content from Optimizely Graph                │
│     - Extract content key                                    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  4. Check for Experiment                                     │
│     - Construct flag key: cms_{contentKey}                  │
│     - Call sdk.decide(userContext, flagKey)                 │
└─────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────┴─────────┐
                    │                   │
                    ▼                   ▼
          ┌─────────────┐      ┌─────────────────┐
          │ No Variant  │      │ Variant Exists  │
          │ Return base │      │ Fetch variant   │
          │ content     │      │ content, merge  │
          └─────────────┘      └─────────────────┘
                    │                   │
                    └─────────┬─────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  5. Render Content                                           │
│     - Return resolved content to page                       │
└─────────────────────────────────────────────────────────────┘
```

## SDK Setup

### Installation

```bash
npm install @optimizely/optimizely-sdk
```

### Environment Variables

```env
# .env
OPTIMIZELY_FX_SDK_KEY=your-sdk-key-here
```

### FX Client Initialization

```typescript
// src/lib/optimizely/fx-client.ts

import * as optimizelySDK from '@optimizely/optimizely-sdk';

let clientInstance: optimizelySDK.Client | null = null;
let initializationPromise: Promise<optimizelySDK.Client> | null = null;

/**
 * Get or create the Optimizely FX client (singleton)
 */
export async function getFxClient(): Promise<optimizelySDK.Client> {
    // Return existing client if ready
    if (clientInstance?.isReady?.()) {
        return clientInstance;
    }

    // Return pending initialization
    if (initializationPromise) {
        return initializationPromise;
    }

    // Initialize new client
    initializationPromise = initializeClient();
    return initializationPromise;
}

async function initializeClient(): Promise<optimizelySDK.Client> {
    const sdkKey = import.meta.env.OPTIMIZELY_FX_SDK_KEY;

    if (!sdkKey) {
        console.warn('OPTIMIZELY_FX_SDK_KEY not configured');
        // Return a no-op client for development
        return createNoOpClient();
    }

    const client = optimizelySDK.createInstance({
        sdkKey,
        // Datafile options
        datafileOptions: {
            autoUpdate: true,
            updateInterval: 60000, // 1 minute
        },
        // Event dispatcher (optional custom implementation)
        // eventDispatcher: customEventDispatcher,
    });

    // Wait for client to be ready
    await client.onReady();

    clientInstance = client;
    console.log('Optimizely FX SDK initialized');

    return client;
}

/**
 * No-op client for when SDK key is not configured
 */
function createNoOpClient(): optimizelySDK.Client {
    return {
        isReady: () => false,
        createUserContext: () => null,
        decide: () => ({
            enabled: false,
            variationKey: null,
            variables: {},
            ruleKey: null,
            flagKey: '',
            userContext: null,
            reasons: [],
        }),
        // Add other methods as needed
    } as unknown as optimizelySDK.Client;
}

/**
 * Check if FX is enabled
 */
export function isFxEnabled(): boolean {
    return !!import.meta.env.OPTIMIZELY_FX_SDK_KEY;
}
```

## User Context Management

### Cookie-Based User ID

```typescript
// src/lib/optimizely/user-context.ts

import type { AstroGlobal } from 'astro';
import { getFxClient } from './fx-client';

const USER_ID_COOKIE = 'opti_user_id';
const COOKIE_MAX_AGE = 365 * 24 * 60 * 60; // 1 year in seconds

/**
 * Get or create a persistent user ID from cookies
 */
export function getUserId(Astro: AstroGlobal): string {
    // Check for existing cookie
    const existingId = Astro.cookies.get(USER_ID_COOKIE)?.value;

    if (existingId) {
        return existingId;
    }

    // Generate new UUID
    const newId = crypto.randomUUID();

    // Set cookie for future requests
    Astro.cookies.set(USER_ID_COOKIE, newId, {
        path: '/',
        maxAge: COOKIE_MAX_AGE,
        httpOnly: true,
        secure: import.meta.env.PROD,
        sameSite: 'lax',
    });

    return newId;
}

/**
 * Build user attributes from request context
 */
export function buildUserAttributes(Astro: AstroGlobal): Record<string, string> {
    const url = Astro.url;
    const request = Astro.request;

    return {
        // Locale
        locale: url.searchParams.get('locale') ?? 'en',

        // Path information
        path: url.pathname,
        host: url.host,

        // Device hints (from headers)
        device: getDeviceType(request),

        // Referrer
        referrer: request.headers.get('referer') ?? 'direct',

        // Custom attributes can be added here
        // segment: getSegment(request),
        // campaign: url.searchParams.get('utm_campaign') ?? '',
    };
}

/**
 * Simple device type detection
 */
function getDeviceType(request: Request): string {
    const ua = request.headers.get('user-agent') ?? '';

    if (/mobile/i.test(ua)) return 'mobile';
    if (/tablet|ipad/i.test(ua)) return 'tablet';
    return 'desktop';
}

/**
 * Create a complete user context for experiments
 */
export async function createUserContext(Astro: AstroGlobal) {
    const client = await getFxClient();

    if (!client.isReady?.()) {
        return null;
    }

    const userId = getUserId(Astro);
    const attributes = buildUserAttributes(Astro);

    return client.createUserContext(userId, attributes);
}
```

## Variant Resolution

### Content Variant Resolver

```typescript
// src/lib/optimizely/variant-resolver.ts

import type { AstroGlobal } from 'astro';
import { createUserContext } from './user-context';
import { getFxClient, isFxEnabled } from './fx-client';
import { getContentByKey } from '../cms/client';

/**
 * Flag key format for CMS content experiments
 */
export function buildFlagKey(contentKey: string): string {
    // Convention: cms_{contentKey}
    return `cms_${contentKey}`;
}

/**
 * Decision result from FX SDK
 */
export interface VariantDecision {
    enabled: boolean;
    variationKey: string | null;
    flagKey: string;
    contentKey: string | null;
}

/**
 * Make a decision for a content experiment
 */
export async function getContentDecision(
    Astro: AstroGlobal,
    contentKey: string
): Promise<VariantDecision> {
    // Default decision (no experiment)
    const defaultDecision: VariantDecision = {
        enabled: false,
        variationKey: null,
        flagKey: buildFlagKey(contentKey),
        contentKey: null,
    };

    // Skip if FX not enabled
    if (!isFxEnabled()) {
        return defaultDecision;
    }

    try {
        const userContext = await createUserContext(Astro);

        if (!userContext) {
            return defaultDecision;
        }

        const flagKey = buildFlagKey(contentKey);
        const decision = userContext.decide(flagKey);

        if (!decision.enabled) {
            return defaultDecision;
        }

        // Get variant content key from variables
        const variantContentKey = decision.variables?.contentKey as string | undefined;

        return {
            enabled: true,
            variationKey: decision.variationKey,
            flagKey,
            contentKey: variantContentKey ?? null,
        };
    } catch (error) {
        console.error('Error getting content decision:', error);
        return defaultDecision;
    }
}

/**
 * Resolve content with variant replacement
 */
export async function resolveContentWithVariant<T>(
    Astro: AstroGlobal,
    content: T & { _metadata?: { key?: string } },
    fetchVariant: (key: string) => Promise<T | null>
): Promise<T> {
    const contentKey = content._metadata?.key;

    if (!contentKey) {
        return content;
    }

    const decision = await getContentDecision(Astro, contentKey);

    if (!decision.enabled || !decision.contentKey) {
        return content;
    }

    // Fetch variant content
    const variantContent = await fetchVariant(decision.contentKey);

    if (!variantContent) {
        console.warn(`Variant content not found: ${decision.contentKey}`);
        return content;
    }

    return variantContent;
}
```

### Using Variant Resolution in Pages

```astro
---
// src/pages/[...page].astro
import Layout from '@/layouts/Layout.astro';
import { getExperienceByPath } from '@/lib/cms/client';
import { resolveContentWithVariant } from '@/lib/optimizely/variant-resolver';
import Section from '@/cms/compositions/SectionComposition/Section.astro';

const path = Astro.url.pathname;

// Fetch base content
let experience = await getExperienceByPath(path);

if (!experience) {
    return Astro.redirect('/404');
}

// Resolve any A/B test variants
experience = await resolveContentWithVariant(
    Astro,
    experience,
    async (variantKey) => {
        // Fetch variant by key
        return getExperienceByKey(variantKey);
    }
);

const contentPayload = {
    locale: Astro.url.searchParams.get('locale') ?? 'en',
    path,
};
---

<Layout title={experience.SeoSettings?.Title ?? 'Mosaic Bank'}>
    {experience.compositionGrids?.map((section) => (
        <Section
            nodeKey={section.key}
            displaySettings={section.displaySettings}
            grids={section.grids}
            contentPayload={contentPayload}
        />
    ))}
</Layout>
```

## Component-Level A/B Testing

### Testing Individual Components

```astro
---
// HeroWithABTest.astro
import type { HeroFragment } from '@/graphql/__generated/sdk';
import { getContentDecision } from '@/lib/optimizely/variant-resolver';
import Hero from './Hero.astro';

export interface Props {
    key: string;
    data: HeroFragment;
    displaySettings: any[];
    contentPayload: any;
}

const { key, data, displaySettings, contentPayload } = Astro.props;

// Check for component-level experiment
const decision = await getContentDecision(Astro, key);

// Fetch variant if needed
let resolvedData = data;
if (decision.enabled && decision.contentKey) {
    const variantData = await fetchHeroByKey(decision.contentKey);
    if (variantData) {
        resolvedData = variantData;
    }
}
---

<Hero
    key={key}
    data={resolvedData}
    displaySettings={displaySettings}
    contentPayload={contentPayload}
/>
```

## Feature Flags

### Simple Feature Flags

```typescript
// src/lib/optimizely/feature-flags.ts

import type { AstroGlobal } from 'astro';
import { createUserContext } from './user-context';
import { isFxEnabled } from './fx-client';

/**
 * Check if a feature flag is enabled
 */
export async function isFeatureEnabled(
    Astro: AstroGlobal,
    flagKey: string
): Promise<boolean> {
    if (!isFxEnabled()) {
        return false;
    }

    try {
        const userContext = await createUserContext(Astro);

        if (!userContext) {
            return false;
        }

        const decision = userContext.decide(flagKey);
        return decision.enabled;
    } catch (error) {
        console.error(`Error checking feature flag ${flagKey}:`, error);
        return false;
    }
}

/**
 * Get feature flag variables
 */
export async function getFeatureVariables(
    Astro: AstroGlobal,
    flagKey: string
): Promise<Record<string, unknown>> {
    if (!isFxEnabled()) {
        return {};
    }

    try {
        const userContext = await createUserContext(Astro);

        if (!userContext) {
            return {};
        }

        const decision = userContext.decide(flagKey);
        return decision.variables ?? {};
    } catch (error) {
        console.error(`Error getting feature variables for ${flagKey}:`, error);
        return {};
    }
}
```

### Using Feature Flags in Components

```astro
---
import { isFeatureEnabled, getFeatureVariables } from '@/lib/optimizely/feature-flags';

// Check if new checkout flow is enabled
const showNewCheckout = await isFeatureEnabled(Astro, 'new_checkout_flow');

// Get dynamic configuration
const headerConfig = await getFeatureVariables(Astro, 'header_config');
const showPromoBar = headerConfig.showPromoBar as boolean ?? false;
const promoMessage = headerConfig.promoMessage as string ?? '';
---

{showPromoBar && (
    <div class="bg-primary text-primary-content text-center py-2">
        {promoMessage}
    </div>
)}

<header>
    <!-- Header content -->
</header>

{showNewCheckout ? (
    <NewCheckoutFlow />
) : (
    <LegacyCheckout />
)}
```

## Event Tracking

### Track Conversion Events

```typescript
// src/lib/optimizely/tracking.ts

import { getFxClient } from './fx-client';

/**
 * Track a conversion event
 */
export async function trackEvent(
    userId: string,
    eventKey: string,
    attributes?: Record<string, string>,
    eventTags?: Record<string, string | number | boolean>
): Promise<void> {
    try {
        const client = await getFxClient();

        if (!client.isReady?.()) {
            return;
        }

        const userContext = client.createUserContext(userId, attributes);

        if (userContext) {
            userContext.trackEvent(eventKey, eventTags);
        }
    } catch (error) {
        console.error(`Error tracking event ${eventKey}:`, error);
    }
}
```

### Client-Side Tracking (Svelte)

```svelte
<!-- _TrackingButton.svelte -->
<script lang="ts">
    interface Props {
        eventKey: string;
        eventTags?: Record<string, string | number>;
        children?: any;
    }

    let { eventKey, eventTags = {}, children }: Props = $props();

    async function handleClick() {
        // Get user ID from cookie
        const userId = getCookie('opti_user_id');

        if (userId) {
            await fetch('/api/track', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId,
                    eventKey,
                    eventTags,
                }),
            });
        }
    }

    function getCookie(name: string): string | null {
        const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
        return match ? match[2] : null;
    }
</script>

<button onclick={handleClick}>
    {@render children?.()}
</button>
```

### API Route for Tracking

```typescript
// src/pages/api/track.ts
import type { APIRoute } from 'astro';
import { trackEvent } from '@/lib/optimizely/tracking';

export const POST: APIRoute = async ({ request }) => {
    try {
        const { userId, eventKey, eventTags } = await request.json();

        if (!userId || !eventKey) {
            return new Response(
                JSON.stringify({ error: 'Missing required fields' }),
                { status: 400 }
            );
        }

        await trackEvent(userId, eventKey, {}, eventTags);

        return new Response(
            JSON.stringify({ success: true }),
            { status: 200 }
        );
    } catch (error) {
        console.error('Tracking error:', error);
        return new Response(
            JSON.stringify({ error: 'Tracking failed' }),
            { status: 500 }
        );
    }
};
```

## Setting Up Experiments in Optimizely

### CMS Content Experiment Setup

1. **Create Flag in Optimizely:**
   - Flag Key: `cms_{contentKey}` (e.g., `cms_hero-homepage`)
   - Type: Experiment

2. **Add Variations:**
   - Control: Default (no variables)
   - Treatment: Add `contentKey` variable pointing to variant content

3. **Configure Targeting:**
   - Audiences based on user attributes
   - Traffic allocation

4. **Link to CMS Content:**
   - Create variant content in Optimizely CMS
   - Use the variant's content key in the flag variable

### Example Flag Configuration

```json
{
  "key": "cms_hero-homepage",
  "variations": [
    {
      "key": "control",
      "variables": {}
    },
    {
      "key": "variant_a",
      "variables": {
        "contentKey": "hero-homepage-variant-a"
      }
    },
    {
      "key": "variant_b",
      "variables": {
        "contentKey": "hero-homepage-variant-b"
      }
    }
  ],
  "trafficAllocation": [
    { "variation": "control", "weight": 34 },
    { "variation": "variant_a", "weight": 33 },
    { "variation": "variant_b", "weight": 33 }
  ]
}
```

## Debugging Experiments

### Debug Mode

```typescript
// src/lib/optimizely/debug.ts

import type { AstroGlobal } from 'astro';
import { createUserContext } from './user-context';
import { getFxClient } from './fx-client';

/**
 * Get debug information for experiments
 */
export async function getExperimentDebugInfo(
    Astro: AstroGlobal,
    flagKeys: string[]
): Promise<Record<string, any>> {
    const client = await getFxClient();
    const userContext = await createUserContext(Astro);

    if (!userContext) {
        return { error: 'No user context' };
    }

    const decisions: Record<string, any> = {};

    for (const flagKey of flagKeys) {
        const decision = userContext.decide(flagKey, {
            includeReasons: true, // Include decision reasons
        });

        decisions[flagKey] = {
            enabled: decision.enabled,
            variationKey: decision.variationKey,
            variables: decision.variables,
            reasons: decision.reasons,
        };
    }

    return {
        userId: userContext.getUserId(),
        attributes: userContext.getAttributes(),
        decisions,
    };
}
```

### Debug Endpoint

```typescript
// src/pages/api/debug/experiments.ts
import type { APIRoute } from 'astro';
import { getExperimentDebugInfo } from '@/lib/optimizely/debug';

export const GET: APIRoute = async (context) => {
    // Only allow in development
    if (import.meta.env.PROD) {
        return new Response('Not available', { status: 404 });
    }

    const flags = context.url.searchParams.get('flags')?.split(',') ?? [];

    const debugInfo = await getExperimentDebugInfo(context, flags);

    return new Response(
        JSON.stringify(debugInfo, null, 2),
        {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        }
    );
};
```

### Visual Debug Panel

```astro
---
// _ExperimentDebug.astro (development only)
import { getExperimentDebugInfo } from '@/lib/optimizely/debug';

const showDebug = import.meta.env.DEV && Astro.url.searchParams.get('debug') === 'fx';

let debugInfo = null;
if (showDebug) {
    debugInfo = await getExperimentDebugInfo(Astro, [
        'cms_hero-homepage',
        'new_checkout_flow',
    ]);
}
---

{showDebug && debugInfo && (
    <div class="fixed bottom-4 right-4 max-w-md p-4 bg-base-300 rounded-lg shadow-xl text-xs z-50">
        <h3 class="font-bold mb-2">FX Debug</h3>
        <pre class="overflow-auto max-h-64">
            {JSON.stringify(debugInfo, null, 2)}
        </pre>
    </div>
)}
```

## File Structure

```
src/lib/optimizely/
├── fx-client.ts           # SDK initialization
├── user-context.ts        # User ID and attributes
├── variant-resolver.ts    # Content variant resolution
├── feature-flags.ts       # Simple feature flag helpers
├── tracking.ts            # Event tracking
└── debug.ts               # Debug utilities

src/pages/api/
├── track.ts               # Event tracking endpoint
└── debug/
    └── experiments.ts     # Debug endpoint (dev only)
```

## Best Practices

1. **Cookie Consent:** Ensure user ID cookie complies with privacy regulations
2. **Server-Side Decisions:** Make decisions server-side for SEO and performance
3. **Graceful Degradation:** Always handle SDK unavailability
4. **Caching:** Consider caching decisions for repeated requests
5. **Logging:** Log decisions for debugging but avoid PII
6. **Testing:** Test both control and variant paths
