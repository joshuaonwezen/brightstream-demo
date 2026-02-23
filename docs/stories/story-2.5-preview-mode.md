---
id: story-2.5
epic: 2
title: Preview Mode
status: done
priority: high
points: 3
assignee: 'Amelia (Dev Agent)'
tags: [cms, preview, draft-content, api]
created: 2025-12-11
completed: 2025-12-11
---

# Story 2.5: Preview Mode

## User Story

As a **content editor**,
I want **to preview unpublished content before it goes live**,
So that **I can review changes before publishing**.

## Requirements Covered

- **FR8**: Preview mode validates secret and displays draft content
- **FR9**: Visual indicator shows when in preview mode
- **NFR6**: Preview mode cookie expires after 1 hour
- **ADR**: ADR-006 (Preview Mode Implementation)

## Acceptance Criteria

### AC 2.5.1: Enter Preview Mode

**Given** a valid preview secret
**When** a POST request is made to `/api/preview` with the secret and path
**Then** a preview cookie is set with 1-hour expiry
**And** the user is redirected to the specified path

### AC 2.5.2: Invalid Secret Rejection

**Given** an invalid preview secret
**When** a POST request is made to `/api/preview`
**Then** a 401 Unauthorized response is returned
**And** no cookie is set

### AC 2.5.3: Preview Banner Display

**Given** preview mode is active (cookie set)
**When** any page renders
**Then** a yellow preview banner is displayed at the top of the page
**And** the banner shows "Preview Mode" text
**And** an "Exit" link is displayed

### AC 2.5.4: Draft Content Fetching

**Given** preview mode is active
**When** a page renders
**Then** the CMS client fetches preview/draft content

### AC 2.5.5: Exit Preview Mode

**Given** the "Exit" link is clicked
**When** the request completes
**Then** the preview cookie is deleted
**And** the user is redirected to the homepage
**And** subsequent pages show published content only

### AC 2.5.6: Cookie Security

**Given** the preview cookie
**When** it is set
**Then** it is httpOnly (not accessible via JavaScript)
**And** it is secure (HTTPS only in production)
**And** it has a 1-hour max age

## Technical Notes

### Preview API Endpoint (src/pages/api/preview.ts)

```typescript
import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  try {
    const body = await request.json();
    const { secret, path } = body;

    // Validate secret
    const previewSecret = import.meta.env.OPTIMIZELY_PREVIEW_SECRET;

    if (!previewSecret || secret !== previewSecret) {
      return new Response(
        JSON.stringify({ error: 'Invalid preview secret' }),
        {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // Set preview cookie
    cookies.set('opti-preview', 'true', {
      path: '/',
      httpOnly: true,
      secure: import.meta.env.PROD,
      sameSite: 'lax',
      maxAge: 60 * 60, // 1 hour
    });

    // Redirect to the specified path or homepage
    return redirect(path || '/', 302);
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Invalid request body' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};

export const DELETE: APIRoute = async ({ cookies, redirect }) => {
  // Delete preview cookie
  cookies.delete('opti-preview', { path: '/' });

  // Redirect to homepage
  return redirect('/', 302);
};

// Also support GET for easy exit link
export const GET: APIRoute = async ({ url, cookies, redirect }) => {
  const action = url.searchParams.get('action');

  if (action === 'exit') {
    cookies.delete('opti-preview', { path: '/' });
    return redirect('/', 302);
  }

  return new Response(
    JSON.stringify({ error: 'Invalid action' }),
    {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};
```

### Preview Banner Component (src/components/ui/PreviewBanner.astro)

```astro
---
// This component is only rendered when preview mode is active
---

<div class="fixed top-0 left-0 right-0 bg-warning text-warning-content text-center py-2 z-[100] shadow-md">
  <div class="flex items-center justify-center gap-4">
    <span class="flex items-center gap-2">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
      <strong>Preview Mode</strong>
      <span class="hidden sm:inline">— You are viewing unpublished content</span>
    </span>
    <a
      href="/api/preview?action=exit"
      class="btn btn-sm btn-ghost border border-warning-content/30 hover:bg-warning-content/10"
    >
      Exit Preview
    </a>
  </div>
</div>

<!-- Add padding to body to account for fixed banner -->
<style>
  :global(body) {
    padding-top: 44px;
  }
</style>
```

### Layout Integration

In `Layout.astro`, conditionally render the preview banner:

```astro
---
import PreviewBanner from '../components/ui/PreviewBanner.astro';

const isPreview = Astro.cookies.get('opti-preview')?.value === 'true';
---

<html>
  <body>
    {isPreview && <PreviewBanner />}
    <!-- rest of layout -->
  </body>
</html>
```

### CMS Client Preview Check

In the catch-all page router:

```astro
---
const isPreview = Astro.cookies.get('opti-preview')?.value === 'true';
const content = await getContentByPath(path, locale, isPreview);
---
```

### Environment Variable

```env
# Secret for entering preview mode
OPTIMIZELY_PREVIEW_SECRET=your-secret-here
```

### Preview URL Format

When Optimizely CMS triggers preview, it sends:

```
POST /api/preview
Content-Type: application/json

{
  "secret": "your-preview-secret",
  "path": "/personal-banking"
}
```

## Tasks/Subtasks

### Task 1: Create Preview API Endpoint [AC 2.5.1, AC 2.5.2]
- [ ] Create `src/pages/api/preview.ts`
- [ ] Implement POST handler
- [ ] Validate secret against `OPTIMIZELY_PREVIEW_SECRET`
- [ ] Return 401 for invalid secret
- [ ] Set preview cookie on valid secret
- [ ] Redirect to requested path

### Task 2: Implement Cookie Security [AC 2.5.6]
- [ ] Set httpOnly: true
- [ ] Set secure: true in production
- [ ] Set sameSite: 'lax'
- [ ] Set maxAge: 3600 (1 hour)
- [ ] Set path: '/'

### Task 3: Implement Exit Preview [AC 2.5.5]
- [ ] Implement DELETE handler
- [ ] Implement GET handler with ?action=exit
- [ ] Delete cookie on exit
- [ ] Redirect to homepage

### Task 4: Create Preview Banner [AC 2.5.3]
- [ ] Create `src/components/ui/PreviewBanner.astro`
- [ ] Style with warning/yellow background
- [ ] Add eye icon and "Preview Mode" text
- [ ] Add "Exit Preview" link
- [ ] Position fixed at top with high z-index

### Task 5: Integrate Banner in Layout [AC 2.5.3]
- [ ] Import PreviewBanner in Layout.astro
- [ ] Check `opti-preview` cookie value
- [ ] Conditionally render banner when cookie is set
- [ ] Add body padding when banner is shown

### Task 6: Verify Draft Content [AC 2.5.4]
- [ ] Confirm CMS client receives preview flag
- [ ] Verify draft content is fetched
- [ ] Test published vs preview content difference

## Dev Notes

### Architecture Context
- Preview mode enables content editors to see unpublished changes
- Cookie-based approach works with SSR
- API endpoint validates secret to prevent unauthorized access

### Security Requirements
- Preview secret must be kept private
- Cookie must be httpOnly to prevent XSS access
- Secure flag required for production

### Preview Flow
1. CMS sends POST to /api/preview with secret + path
2. API validates secret, sets cookie, redirects
3. Layout detects cookie, shows banner
4. Page router passes preview=true to CMS client
5. CMS returns draft content

### Testing Approach
- Test invalid secret rejection
- Test cookie creation and expiry
- Test banner display/hide
- Test exit functionality

## Dependencies

- **Blocked by**: Story 2.1 (CMS Client), Story 1.5 (Layout)
- **Blocks**: None
- **Can parallel with**: Story 2.4 (Page Router), Story 2.6 (Registry)

## Definition of Done

- [x] `src/pages/api/preview.ts` created with POST, DELETE, GET handlers
- [x] POST validates secret before setting cookie
- [x] Cookie is httpOnly, secure, 1-hour expiry
- [x] Invalid secret returns 401
- [x] PreviewBanner component shows when cookie is set
- [x] Banner has "Exit Preview" link
- [x] Exit clears cookie and redirects
- [x] Layout conditionally renders banner
- [x] CMS client uses preview mode when cookie is set

---

## Dev Agent Record

### Implementation Plan
Implemented preview mode with:
1. API endpoint for entering/exiting preview
2. Secure cookie handling
3. Visual banner indicator
4. Layout integration

### Debug Log
No issues encountered.

### Completion Notes
Implemented full preview mode:
- POST `/api/preview` - Enter with secret validation
- GET `/api/preview?action=exit` - Exit preview
- DELETE `/api/preview` - Alternative exit
- PreviewBanner with eye icon and exit button
- Layout adds `preview-mode` class and padding

---

## File List
- `src/pages/api/preview.ts` - Preview API endpoint
- `src/components/ui/PreviewBanner.astro` - Preview indicator
- `src/layouts/Layout.astro` - Modified for preview support

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Implemented preview mode with API and banner | Amelia (Dev Agent) |
