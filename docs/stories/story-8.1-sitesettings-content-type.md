---
id: story-8.1
epic: 8
title: Create SiteSettings Content Type
status: completed
priority: high
points: 3
assignee: ''
tags: [cms, content-type, site-settings, infrastructure]
created: 2026-01-06
---

# Story 8.1: Create SiteSettings Content Type

## User Story

As a **developer**,
I want **a SiteSettings content type with Optimizely integration properties and header navigation links**,
So that **CMS editors can configure site-wide settings without code changes**.

## Background

Currently, the site has hardcoded values for:
- Web Experimentation project ID in `Layout.astro`
- Header navigation links in `Header.astro` (was using site tree query)

This story creates the CMS content type foundation that will store these configurable values.

## Requirements

### In Scope
- SiteSettings content type definition using `@optimizely/cms-sdk`
- Settings property group (OptimizelyWebProjectId, OdpPublicKey)
- Content property group (HeaderNavigationLinks)
- Push content type to CMS

### Out of Scope
- GraphQL query (Story 8.2)
- Creating content in CMS (Story 8.3)
- Script injection logic (Stories 8.4, 8.5)

## Technical Approach

### Content Type Definition

Created `src/cms/components/SiteSettingsComponent/SiteSettings.types.ts`:

```typescript
import { contentType } from '@optimizely/cms-sdk';

export const SiteSettingsContentType = contentType({
  key: 'SiteSettings',
  displayName: 'Site Settings',
  description: 'Global site configuration for Optimizely integrations and header navigation',
  baseType: '_component',
  sortOrder: 100,
  properties: {
    // Settings Group - Optimizely Integration Keys
    OptimizelyWebProjectId: {
      type: 'string',
      format: 'shortString',
      displayName: 'Optimizely Web Project ID',
      description: 'Project ID for Web Experimentation (A/B testing). Found in Optimizely Web dashboard.',
      group: 'settings',
      sortOrder: 10,
    },
    OdpPublicKey: {
      type: 'string',
      format: 'shortString',
      displayName: 'ODP Public Key',
      description: 'Public key for Optimizely Data Platform tracking. Do not include the private key portion.',
      group: 'settings',
      sortOrder: 20,
    },
    // Content Group - Header Navigation Links
    HeaderNavigationLinks: {
      type: 'array',
      displayName: 'Header Navigation Links',
      description: 'Main navigation links displayed in the site header',
      group: 'content',
      sortOrder: 30,
      items: { type: 'link' },
    },
  },
});
```

### Property Groups

| Group | Properties | Purpose |
|-------|------------|---------|
| `settings` | OptimizelyWebProjectId, OdpPublicKey | Optimizely integration keys |
| `content` | HeaderNavigationLinks | Header navigation links |

### Why `_component` baseType?

Using `_component` because it's the supported base type for non-page content types in Optimizely CMS SaaS.

## Acceptance Criteria

### AC 8.1.1: Content Type Definition Created ✅

**Given** the CMS SDK is available
**When** I create the SiteSettings content type definition
**Then** the file exists at `src/cms/components/SiteSettingsComponent/SiteSettings.types.ts`
**And** it exports `SiteSettingsContentType`
**And** all 3 properties are defined with correct types

### AC 8.1.2: Settings Properties Defined ✅

**Given** the SiteSettings content type
**When** I review the Settings group
**Then** `OptimizelyWebProjectId` is a string property
**And** `OdpPublicKey` is a string property
**And** both properties are optional (no `required: true`)

### AC 8.1.3: HeaderNavigationLinks Property Defined ✅

**Given** the SiteSettings content type
**When** I review the Content group
**Then** `HeaderNavigationLinks` is an array of links

### AC 8.1.4: Content Type Pushed to CMS ✅

**Given** the content type definition is complete
**When** I run `npm run cms:push`
**Then** the command completes successfully
**And** SiteSettings content type appears in Optimizely CMS
**And** editors can see all 3 properties organized in groups

### AC 8.1.5: Content Item Can Be Created ✅

**Given** SiteSettings content type exists in CMS
**When** I create a new SiteSettings content item
**Then** I can enter values for all properties
**And** I can save the content item

## Implementation Notes

- Used `_component` baseType (not `_element` which is unsupported)
- Used existing property groups (`settings`, `content`) instead of custom groups
- Content type successfully pushed to CMS

## Definition of Done

- [x] `SiteSettings.types.ts` created with all properties
- [x] Content type uses `_component` baseType
- [x] Settings group has 2 string properties
- [x] Content group has 1 link array property (HeaderNavigationLinks)
- [x] `npm run cms:push` succeeds
- [x] Content type visible in CMS admin
- [x] Can create SiteSettings content item in CMS
