---
id: story-2.4
epic: 2
title: Catch-All Page Router
status: done
priority: critical
points: 5
assignee: 'Amelia (Dev Agent)'
tags: [cms, routing, pages, ssr]
created: 2025-12-11
completed: 2025-12-11
---

# Story 2.4: Catch-All Page Router

## User Story

As a **content editor**,
I want **pages to render automatically based on their CMS URL path**,
So that **I can create new pages without code changes**.

## Requirements Covered

- **FR6**: Catch-all page router renders pages based on CMS paths
- **FR7**: 404 page displays for undefined paths
- **ADR**: ADR-009 (Catch-All Page Routing)

## Acceptance Criteria

### AC 2.4.1: CMS Path Rendering

**Given** a URL path that exists in the CMS (e.g., `/personal-banking`)
**When** a user navigates to that path
**Then** the page content is fetched from the CMS by path
**And** the page renders using the Layout component

### AC 2.4.2: Composition Rendering

**Given** a page with compositionGrids data
**When** the page renders
**Then** all compositionGrids are rendered as Sections
**And** the composition hierarchy renders correctly

### AC 2.4.3: SEO Meta Tags

**Given** a page with seoSettings from CMS
**When** the page renders
**Then** the `<title>` tag contains the SEO title
**And** the `<meta name="description">` contains the SEO description

### AC 2.4.4: 404 for Missing Content

**Given** a URL path that does not exist in the CMS
**When** a user navigates to that path
**Then** a 404 page is displayed with Mosaic Bank styling

### AC 2.4.5: Homepage Rendering

**Given** the homepage path (`/`)
**When** a user navigates to the root URL
**Then** the homepage content is fetched and rendered correctly

### AC 2.4.6: Preview Mode Support

**Given** preview mode is active (cookie set)
**When** a page is rendered
**Then** draft/unpublished content is fetched and displayed

## Technical Notes

### Catch-All Page (src/pages/[...page].astro)

```astro
---
import Layout from '../layouts/Layout.astro';
import Section from '../components/compositions/Section.astro';
import { getContentByPath } from '../lib/cms/client';

// Get the page path from URL
const { page } = Astro.params;
const path = '/' + (page || '');

// Get locale and preview mode
const locale = Astro.currentLocale || 'en';
const isPreview = Astro.cookies.get('opti-preview')?.value === 'true';

// Fetch content from CMS
const content = await getContentByPath(path, locale, isPreview);

// 404 if no content found
if (!content) {
  return Astro.redirect('/404');
}

// Extract page data
const { compositionGrids, seoSettings, _metadata } = content;

// SEO defaults
const title = seoSettings?.title || _metadata?.displayName || 'Mosaic Bank';
const description = seoSettings?.description || 'Building Your Financial Future, Piece by Piece';
---

<Layout title={title} description={description}>
  {compositionGrids?.map(section => (
    <Section section={section} locale={locale} />
  ))}
</Layout>
```

### 404 Page (src/pages/404.astro)

```astro
---
import Layout from '../layouts/Layout.astro';
---

<Layout title="Page Not Found" description="The page you're looking for doesn't exist.">
  <div class="min-h-[60vh] flex items-center justify-center">
    <div class="text-center px-4">
      <h1 class="text-9xl font-heading font-bold text-primary opacity-20">404</h1>
      <h2 class="text-heading-1 font-heading text-primary mt-4">Page Not Found</h2>
      <p class="text-body-lg text-neutral-500 mt-4 max-w-md mx-auto">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div class="mt-8 flex gap-4 justify-center">
        <a href="/" class="btn btn-primary">
          Go Home
        </a>
        <a href="/personal-banking" class="btn btn-outline">
          Explore Banking
        </a>
      </div>
    </div>
  </div>
</Layout>
```

### Page Content Query

The CMS client needs to fetch full page data including compositions:

```graphql
query GetPageByPath($path: String!, $locale: String!) {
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
        seoSettings {
          title
          description
        }
        compositionGrids {
          key
          displayName
          displaySettings {
            key
            value
          }
          grids {
            key
            displaySettings {
              key
              value
            }
            nodes {
              key
              displaySettings {
                key
                value
              }
              nodes {
                _metadata {
                  key
                  types
                }
                # Component fields...
              }
            }
          }
        }
      }
    }
  }
}
```

### URL Handling

| URL | Path Variable | CMS Query Path |
|-----|--------------|----------------|
| `/` | `undefined` or `''` | `/` |
| `/personal-banking` | `personal-banking` | `/personal-banking` |
| `/about` | `about` | `/about` |
| `/nested/path` | `nested/path` | `/nested/path` |

### Preview Mode Check

```typescript
// Check for preview cookie
const isPreview = Astro.cookies.get('opti-preview')?.value === 'true';

// Pass to CMS client
const content = await getContentByPath(path, locale, isPreview);
```

## Tasks/Subtasks

### Task 1: Create Catch-All Route [AC 2.4.1]
- [ ] Create `src/pages/[...page].astro`
- [ ] Extract path from `Astro.params.page`
- [ ] Handle root path (`/`) when page is undefined
- [ ] Import Layout and Section components

### Task 2: Implement CMS Fetch [AC 2.4.1, AC 2.4.2]
- [ ] Import `getContentByPath` from CMS client
- [ ] Get locale from `Astro.currentLocale`
- [ ] Check preview cookie for draft mode
- [ ] Fetch content by constructed path

### Task 3: Implement 404 Handling [AC 2.4.4]
- [ ] Create `src/pages/404.astro`
- [ ] Style 404 page with Mosaic Bank theme
- [ ] Add "Go Home" and "Explore Banking" buttons
- [ ] Redirect to /404 when content is null

### Task 4: Implement SEO Meta Tags [AC 2.4.3]
- [ ] Extract seoSettings from content
- [ ] Extract displayName from _metadata
- [ ] Pass title and description to Layout

### Task 5: Render Compositions [AC 2.4.2]
- [ ] Extract compositionGrids from content
- [ ] Map over grids and render Section components
- [ ] Pass locale to Section for child components

### Task 6: Homepage Support [AC 2.4.5]
- [ ] Test root URL path mapping
- [ ] Verify `/` maps to CMS path `/`
- [ ] Confirm homepage content renders

### Task 7: Preview Mode Support [AC 2.4.6]
- [ ] Read `opti-preview` cookie
- [ ] Pass preview flag to `getContentByPath`
- [ ] Verify draft content fetched when in preview

## Dev Notes

### Architecture Context
- Catch-all route handles all CMS-managed pages
- SSR mode ensures content is fetched on each request
- Preview mode enables content editor workflow

### URL Path Mapping
| Browser URL | Astro params.page | CMS Query Path |
|-------------|------------------|----------------|
| `/` | undefined | `/` |
| `/personal-banking` | `personal-banking` | `/personal-banking` |
| `/a/b/c` | `a/b/c` | `/a/b/c` |

### Testing Approach
- Test with mock CMS data first
- Verify 404 for non-existent paths
- Test preview mode separately

## Dependencies

- **Blocked by**: Story 2.1 (CMS Client), Story 2.2 (Compositions), Story 1.5 (Layout)
- **Blocks**: Epic 4 (Demo Pages need routing)
- **Can parallel with**: Story 2.5 (Preview Mode)

## Definition of Done

- [x] `src/pages/[...page].astro` created
- [x] Pages render from CMS content by path
- [x] Homepage (`/`) renders correctly
- [x] Nested paths render correctly
- [x] 404 page shows for missing content
- [x] SEO meta tags populated from CMS
- [x] Preview mode fetches draft content
- [x] Layout component wraps all pages
- [x] Compositions render within pages

---

## Dev Agent Record

### Implementation Plan
Created catch-all route with CMS integration:
1. Extract path from Astro params
2. Fetch experience by path via SDK
3. Redirect to 404 if not found
4. Render composition hierarchy

### Debug Log
No issues encountered.

### Completion Notes
Implemented:
- Catch-all route `[...page].astro` handles all CMS paths
- Preview page for direct CMS preview with key/version params
- 404 page with Prism Bank styling
- SEO meta tags from BlankExperienceSeoSettings

---

## File List
- `src/pages/[...page].astro` - Catch-all CMS router
- `src/pages/404.astro` - Not found page
- `src/pages/preview.astro` - Direct preview route

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Implemented catch-all router and 404 page | Amelia (Dev Agent) |
