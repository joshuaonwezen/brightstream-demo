---
id: story-8.2
epic: 8
title: Create SiteSettings GraphQL Query & SDK Method
status: completed
priority: high
points: 2
assignee: ''
tags: [graphql, sdk, site-settings, infrastructure]
created: 2026-01-06
---

# Story 8.2: Create SiteSettings GraphQL Query & SDK Method

## User Story

As a **developer**,
I want **a GraphQL query to fetch SiteSettings**,
So that **Layout.astro and Header.astro can access CMS configuration at render time**.

## Background

Story 8.1 creates the SiteSettings content type. This story creates the data access layer - a GraphQL query and SDK method to fetch the settings from CMS.

## Requirements

### In Scope
- GraphQL query to fetch SiteSettings content
- SDK method `getSiteSettings()` in `getSdk.ts`
- TypeScript interface for SiteSettings response
- Handle missing SiteSettings gracefully (return null)

### Out of Scope
- Creating content in CMS (Story 8.3)
- Consuming the query in Layout/Header (Stories 8.4, 8.5)

## Technical Approach

### GraphQL Query

Created `src/graphql/queries/getSiteSettings.graphql`:

```graphql
query GetSiteSettings($loc: [Locales]) {
  SiteSettings(
    locale: $loc
    orderBy: { _metadata: { lastModified: DESC } }
    limit: 1
  ) {
    items {
      OptimizelyWebProjectId
      OdpPublicKey
      HeaderNavigationLinks {
        text
        url
      }
    }
  }
}
```

### SDK Method

Added to `src/graphql/getSdk.ts`:

```typescript
// Query constant
const GET_SITE_SETTINGS_QUERY = `
  query GetSiteSettings($loc: [Locales]) {
    SiteSettings(
      locale: $loc
      orderBy: { _metadata: { lastModified: DESC } }
      limit: 1
    ) {
      items {
        OptimizelyWebProjectId
        OdpPublicKey
        HeaderNavigationLinks { text, url }
      }
    }
  }
`;

// Interface
export interface SiteSettingsLink {
  text?: string;
  url?: string;
}

export interface SiteSettings {
  OptimizelyWebProjectId?: string;
  OdpPublicKey?: string;
  HeaderNavigationLinks?: SiteSettingsLink[];
}

// SDK method
async getSiteSettings(variables: { loc?: string }): Promise<SiteSettings | null> {
  const response = await graphqlRequest<{
    SiteSettings: { items: SiteSettings[] };
  }>({
    query: GET_SITE_SETTINGS_QUERY,
    variables: {
      loc: variables.loc ? [variables.loc] : undefined,
    },
    preview,
    ctx,
    previewToken,
  });

  return response?.SiteSettings?.items?.[0] ?? null;
}
```

### Why Single Global Query?

- No domain filtering (per requirements - single global SiteSettings)
- `limit: 1` ensures only one result
- `orderBy: lastModified DESC` gets most recent if multiple exist
- Returns `null` if no SiteSettings exists (graceful degradation)

## Acceptance Criteria

### AC 8.2.1: GraphQL Query Created ✅

**Given** the SiteSettings content type exists in CMS
**When** I create the GraphQL query
**Then** the query file exists at `src/graphql/queries/getSiteSettings.graphql`
**And** the query fetches all SiteSettings properties
**And** the query uses `limit: 1` for single result

### AC 8.2.2: SDK Method Added ✅

**Given** the GraphQL query is defined
**When** I add the SDK method
**Then** `getSiteSettings()` method exists in `src/graphql/getSdk.ts`
**And** it accepts optional locale parameter
**And** it returns `SiteSettings | null`

### AC 8.2.3: TypeScript Interfaces Defined ✅

**Given** the SDK method is added
**When** I review the interfaces
**Then** `SiteSettings` interface is exported
**And** `SiteSettingsLink` interface is exported
**And** all properties are optional (nullable)

### AC 8.2.4: Query Returns Expected Data ✅

**Given** a SiteSettings content item exists in CMS
**When** I call `sdk.getSiteSettings({ loc: 'en' })`
**Then** I receive the configured values
**And** HeaderNavigationLinks contain `text` and `url` properties

### AC 8.2.5: Query Handles Missing Content ✅

**Given** no SiteSettings content exists in CMS
**When** I call `sdk.getSiteSettings({ loc: 'en' })`
**Then** I receive `null`
**And** no errors are thrown

## Implementation Notes

- Query file created at `src/graphql/queries/getSiteSettings.graphql`
- SDK method integrated into existing `getOptimizelySdk()` factory
- Interfaces exported from `getSdk.ts`

## Definition of Done

- [x] GraphQL query file created
- [x] SDK method `getSiteSettings()` implemented
- [x] TypeScript interfaces exported
- [x] Query tested with existing content (returns data)
- [x] Query tested with no content (returns null)
- [x] No TypeScript errors in SDK file
