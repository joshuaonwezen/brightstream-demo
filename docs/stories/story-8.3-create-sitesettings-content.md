---
id: story-8.3
epic: 8
title: Create Initial SiteSettings Content in CMS
status: completed
priority: high
points: 1
assignee: ''
tags: [cms, content, site-settings, configuration]
created: 2026-01-06
---

# Story 8.3: Create Initial SiteSettings Content in CMS

## User Story

As a **CMS editor**,
I want **to create a SiteSettings content item with initial configuration**,
So that **site settings are available for the frontend to consume**.

## Background

Stories 8.1 and 8.2 create the content type and data access layer. This story creates the initial SiteSettings content via the Content Management API with current values, ensuring no regression when subsequent stories switch to CMS-driven configuration.

## Requirements

### In Scope
- Create SiteSettings content item via CMS API
- Configure Web Experimentation project ID (current value: `4756594529927168`)
- Configure header navigation links
- Document the CMS location

### Out of Scope
- ODP Public Key (can be left empty for now)
- Script injection (Stories 8.4, 8.5)

## Technical Approach

### Content Creation Script

Created `.scratch/create-site-settings.ts` to create content via CMS Content Management API:

```typescript
const payload = {
  key: contentKey,
  contentType: 'SiteSettings',
  displayName: 'Site Settings',
  container: CONTAINER_KEY,
  locale: 'en',
  OptimizelyWebProjectId: '4756594529927168',
  OdpPublicKey: '',
  HeaderNavigationLinks: [
    { text: 'Personal Banking', url: '/en/personal-banking' },
    { text: 'Business Banking', url: '/business-banking' },
    { text: 'Wealth Management', url: '/wealth-management' },
    { text: 'About', url: '/about' },
  ],
};
```

### Initial Values

#### Settings Group

| Property | Value | Source |
|----------|-------|--------|
| OptimizelyWebProjectId | `4756594529927168` | Layout.astro (was line 43) |
| OdpPublicKey | (empty) | To be configured later |

#### Content Group - HeaderNavigationLinks

| Text | URL |
|------|-----|
| Personal Banking | /en/personal-banking |
| Business Banking | /business-banking |
| Wealth Management | /wealth-management |
| About | /about |

## Acceptance Criteria

### AC 8.3.1: SiteSettings Content Created ✅

**Given** the Content Management API is available
**When** I run the creation script
**Then** a SiteSettings content item is created in CMS
**And** the API returns 201 Created

### AC 8.3.2: Web Experimentation ID Configured ✅

**Given** the SiteSettings content is created
**When** I check the properties
**Then** OptimizelyWebProjectId equals `4756594529927168`
**And** it matches the previous hardcoded value

### AC 8.3.3: Header Navigation Links Configured ✅

**Given** the SiteSettings content is created
**When** I check HeaderNavigationLinks
**Then** it contains 4 navigation links
**And** the links match the top-level site pages

### AC 8.3.4: Location Documented ✅

**Given** SiteSettings content is created
**When** I review project documentation
**Then** the CMS location is documented in CLAUDE.md
**And** future editors know where to find settings

## Implementation Notes

- Content created via CMS Content Management API (not manual CMS entry)
- Script located at `.scratch/create-site-settings.ts`
- Content key: `f7896e0330314f60a3596343903c1628`
- Content created as draft (publish via CMS UI)

### Verification Query

After publishing, test with:
```typescript
const settings = await sdk.getSiteSettings({ loc: 'en' });
console.log(settings?.OptimizelyWebProjectId); // Should be "4756594529927168"
console.log(settings?.HeaderNavigationLinks?.length); // Should be 4
```

## Definition of Done

- [x] SiteSettings content item created via API
- [x] OptimizelyWebProjectId set to `4756594529927168`
- [x] HeaderNavigationLinks populated with 4 links
- [x] CMS location documented in CLAUDE.md
