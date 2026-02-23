---
id: story-2.1
epic: 2
title: CMS Client Setup
status: done
priority: critical
points: 3
assignee: 'Amelia (Dev Agent)'
tags: [cms, graphql, optimizely, integration]
created: 2025-12-11
completed: 2025-12-11
---

# Story 2.1: CMS Client Setup

## User Story

As a **developer**,
I want **a configured GraphQL client that connects to Optimizely Graph**,
So that **I can fetch content from the CMS**.

## Requirements Covered

- **ADR**: ADR-005 (GraphQL Client Strategy)
- **NFR8**: API key server-side only

## Acceptance Criteria

### AC 2.1.1: Client Initialization

**Given** the Optimizely Graph single key environment variable is set
**When** `getCmsClient()` is called
**Then** a configured GraphClient instance is returned

### AC 2.1.2: Environment Variable Usage

**Given** the CMS client
**When** it initializes
**Then** it uses `OPTIMIZELY_GRAPH_SINGLE_KEY` from environment variables
**And** the API key is never exposed to client-side code

### AC 2.1.3: Preview Mode Toggle

**Given** the CMS client
**When** preview mode is requested
**Then** a client configured for preview/draft content is returned

### AC 2.1.4: Content by Path

**Given** a valid CMS path (e.g., "/personal-banking")
**When** `getContentByPath(path, locale, preview)` is called
**Then** the content for that path is returned from the CMS

### AC 2.1.5: Content by ID

**Given** a valid content ID
**When** `getContentById(id, locale, preview)` is called
**Then** the content with that ID is returned from the CMS

### AC 2.1.6: Preview Content Access

**Given** preview mode is enabled
**When** content is fetched
**Then** draft/unpublished content is returned from the CMS

## Technical Notes

### CMS Client (src/lib/cms/client.ts)

```typescript
import { GraphClient } from '@optimizely/cms-sdk';

let client: GraphClient | null = null;
let previewClient: GraphClient | null = null;

/**
 * Get the CMS GraphQL client
 * @param previewMode - Whether to fetch draft content
 */
export function getCmsClient(previewMode = false): GraphClient {
  const key = import.meta.env.OPTIMIZELY_GRAPH_SINGLE_KEY;

  if (!key) {
    throw new Error('OPTIMIZELY_GRAPH_SINGLE_KEY environment variable is required');
  }

  if (previewMode) {
    if (!previewClient) {
      previewClient = new GraphClient({
        singleKey: key,
        preview: true,
      });
    }
    return previewClient;
  }

  if (!client) {
    client = new GraphClient({
      singleKey: key,
    });
  }

  return client;
}

/**
 * Fetch content by URL path
 */
export async function getContentByPath(
  path: string,
  locale?: string,
  preview = false
) {
  const client = getCmsClient(preview);

  try {
    const response = await client.request({
      query: GET_CONTENT_BY_PATH,
      variables: {
        path,
        locale: locale || 'en',
      },
    });

    return response?.Content?.items?.[0] || null;
  } catch (error) {
    console.error('Error fetching content by path:', error);
    return null;
  }
}

/**
 * Fetch content by ID
 */
export async function getContentById(
  id: string,
  locale?: string,
  preview = false
) {
  const client = getCmsClient(preview);

  try {
    const response = await client.request({
      query: GET_CONTENT_BY_ID,
      variables: {
        id,
        locale: locale || 'en',
      },
    });

    return response?.Content?.items?.[0] || null;
  } catch (error) {
    console.error('Error fetching content by ID:', error);
    return null;
  }
}

// GraphQL Queries
const GET_CONTENT_BY_PATH = `
  query GetContentByPath($path: String!, $locale: String!) {
    Content(
      where: {
        _metadata: { url: { default: { eq: $path } } }
      }
      locale: $locale
    ) {
      items {
        _metadata {
          key
          displayName
          types
          url {
            default
          }
        }
        ... on IExperience {
          compositionGrids {
            key
            displayName
            nodes {
              key
              displayName
              nodeType
              ... on CompositionNode {
                displaySettings {
                  key
                  value
                }
              }
            }
          }
        }
      }
    }
  }
`;

const GET_CONTENT_BY_ID = `
  query GetContentById($id: String!, $locale: String!) {
    Content(
      where: {
        _metadata: { key: { eq: $id } }
      }
      locale: $locale
    ) {
      items {
        _metadata {
          key
          displayName
          types
        }
      }
    }
  }
`;
```

### GraphQL Query Expansion

The queries above are simplified. The actual implementation will need to:

1. Query for page/experience content with full composition data
2. Recursively fetch nested composition nodes (Section > Row > Column > Component)
3. Include component-specific fields based on content type

Consider creating a fragment-based query builder for different content types.

### Environment Variables

```env
# Required for CMS content fetching
OPTIMIZELY_GRAPH_SINGLE_KEY=your-single-key-here
```

## Tasks/Subtasks

### Task 1: Create CMS Client Module [AC 2.1.1, AC 2.1.2]
- [x] Create `src/lib/cms/client.ts`
- [x] Import GraphClient from @optimizely/cms-sdk
- [x] Implement `getCmsClient()` with singleton pattern
- [x] Read `OPTIMIZELY_GRAPH_SINGLE_KEY` from environment
- [x] Throw error if key is missing

### Task 2: Implement Preview Mode [AC 2.1.3]
- [x] Create separate preview client instance
- [x] Configure preview client with `preview: true`
- [x] Implement `getCmsClient(previewMode)` parameter

### Task 3: Implement Content By Path [AC 2.1.4]
- [x] Create `getContentByPath(path, locale, preview)` function
- [x] Write GraphQL query for path-based content fetch
- [x] Handle compositionGrids for Experience types
- [x] Return null on error (with console logging)

### Task 4: Implement Content By ID [AC 2.1.5]
- [x] Create `getContentById(id, locale, preview)` function
- [x] Write GraphQL query for ID-based content fetch
- [x] Return null on error (with console logging)

### Task 5: Verify Preview Content [AC 2.1.6]
- [x] Test that preview mode returns draft content
- [x] Verify published client doesn't return drafts

### Task 6: Security Validation [AC 2.1.2]
- [x] Confirm API key not in client bundle (check build output)
- [x] Verify `import.meta.env` used correctly for server-only access

## Dev Notes

### Architecture Context
- GraphQL client is the bridge between Astro and Optimizely Graph
- Singleton pattern prevents multiple client instantiations
- Preview mode uses same endpoint but different query parameter

### Security Requirements
- API key MUST be server-side only
- Use `import.meta.env.OPTIMIZELY_GRAPH_SINGLE_KEY` (not `process.env`)
- Never import this module in client-side code

### Testing Approach
- Manual testing with CMS connection
- Verify queries return expected data structure
- Test preview mode separately

## Dependencies

- **Blocked by**: Story 1.1 (Project Initialization)
- **Blocks**: Story 2.2 (Compositions), Story 2.4 (Page Router)
- **Can parallel with**: Story 2.3 (Display Settings)

## Definition of Done

- [x] `src/lib/cms/client.ts` created with all functions
- [x] `getCmsClient()` returns valid GraphClient
- [x] `getContentByPath()` fetches content by URL
- [x] `getContentById()` fetches content by ID
- [x] Preview mode fetches draft content
- [x] API key is server-side only (not in client bundle)
- [x] Error handling for missing env var
- [x] Error handling for failed queries

---

## Dev Agent Record

### Implementation Plan
Created a custom CMS client instead of using @optimizely/cms-sdk directly due to the SDK being in early alpha. The client wraps fetch calls to Optimizely Graph with proper authentication via Basic auth using the single key.

### Debug Log
- Used custom CmsClient class instead of GraphClient from SDK (alpha limitations)
- Created separate SDK wrapper in `src/graphql/getSdk.ts` for cleaner API

### Completion Notes
Implemented full CMS client with:
- Singleton pattern for client instances
- Preview mode support with separate client instance
- Content fetching by path and ID
- Full composition tree GraphQL fragments
- Error handling with console logging

---

## File List
- `src/lib/cms/client.ts` - CMS GraphQL client
- `src/graphql/getSdk.ts` - SDK wrapper with typed methods
- `src/graphql/shared/ContentPayload.ts` - Content context type
- `src/graphql/shared/displaySettingsHelpers.ts` - Display settings utilities

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Implemented CMS client with all required functions | Amelia (Dev Agent) |
