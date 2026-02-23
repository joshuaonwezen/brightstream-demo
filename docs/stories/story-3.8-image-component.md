---
id: story-3.8
epic: 3
title: Image Component
status: draft
priority: high
points: 2
assignee: ''
tags: [component, image, optimization, lazy-loading]
created: 2025-12-11
---

# Story 3.8: Image Component

## User Story

As a **content editor**,
I want **optimized images with lazy loading**,
So that **pages load quickly while displaying high-quality visuals**.

## Requirements Covered

- **FR17**: Image component optimized with Astro, supports lazy loading
- **NFR2**: Performance - optimized assets

## Acceptance Criteria

### AC 3.8.1: Basic Rendering

**Given** Image content from the CMS with an image URL
**When** the Image component renders
**Then** the image displays with the specified alt text

### AC 3.8.2: Astro Optimization

**Given** an image URL
**When** the Image component renders
**Then** the image uses Astro's built-in image optimization
**And** appropriate formats (WebP/AVIF) are served when supported

### AC 3.8.3: Lazy Loading

**Given** an image component
**When** the page loads
**Then** lazy loading is enabled by default
**And** images below the fold don't load until approaching viewport

### AC 3.8.4: Aspect Ratio 16:9

**Given** aspectRatio setting of "16:9"
**When** the Image renders
**Then** the image container maintains 16:9 aspect ratio
**And** the image uses object-fit: cover

### AC 3.8.5: Aspect Ratio 4:3

**Given** aspectRatio setting of "4:3"
**When** the Image renders
**Then** the image container maintains 4:3 aspect ratio

### AC 3.8.6: Aspect Ratio 1:1

**Given** aspectRatio setting of "1:1"
**When** the Image renders
**Then** the image container maintains square aspect ratio

### AC 3.8.7: Natural Aspect Ratio

**Given** no aspectRatio setting
**When** the Image renders
**Then** the image displays at its natural aspect ratio

### AC 3.8.8: Loading Placeholder

**Given** an image is loading
**When** before the image fully loads
**Then** a gray placeholder with the correct aspect ratio is shown

### AC 3.8.9: Object Fit Options

**Given** objectFit setting of "contain"
**When** the Image renders
**Then** the image uses object-fit: contain instead of cover

## Technical Notes

### Design Component (src/design/components/Image.astro)

```astro
---
import { Image as AstroImage } from 'astro:assets';
import type { ImageProps } from '../types';

const {
  src,
  alt,
  aspectRatio,
  objectFit = 'cover',
  lazy = true,
} = Astro.props as ImageProps;

// Aspect ratio classes
const aspectRatioClasses: Record<string, string> = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '3:2': 'aspect-[3/2]',
};

// Object fit classes
const objectFitClasses: Record<string, string> = {
  cover: 'object-cover',
  contain: 'object-contain',
};

// Build container classes
const containerClasses = aspectRatio
  ? `relative overflow-hidden ${aspectRatioClasses[aspectRatio] || ''}`
  : '';

// Build image classes
const imageClasses = [
  'w-full h-full',
  objectFitClasses[objectFit] || objectFitClasses.cover,
].join(' ');

// Check if external URL or local
const isExternal = src?.startsWith('http') || src?.startsWith('//');
---

{aspectRatio ? (
  <div class={containerClasses}>
    {isExternal ? (
      <img
        src={src}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        class={`${imageClasses} absolute inset-0`}
      />
    ) : (
      <AstroImage
        src={src}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        class={`${imageClasses} absolute inset-0`}
        width={800}
        height={aspectRatio === '16:9' ? 450 : aspectRatio === '4:3' ? 600 : 800}
      />
    )}

    <!-- Loading placeholder -->
    <div class="absolute inset-0 bg-base-200 animate-pulse -z-10"></div>
  </div>
) : (
  <div class="relative">
    {isExternal ? (
      <img
        src={src}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        class={objectFitClasses[objectFit]}
      />
    ) : (
      <AstroImage
        src={src}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        class={objectFitClasses[objectFit]}
      />
    )}
  </div>
)}

<style>
  /* Fade in animation when image loads */
  img {
    opacity: 0;
    transition: opacity 0.3s ease-in;
  }

  img[src] {
    opacity: 1;
  }

  /* Placeholder animation */
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  .animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
</style>
```

### CMS Wrapper (src/components/cms/Image.astro)

```astro
---
import ImageDesign from '../../design/components/Image.astro';
import { mapImageContent } from '../../lib/cms/mappers/image';

interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;
const props = mapImageContent(content);
---

<ImageDesign {...props} />
```

### Mapper (src/lib/cms/mappers/image.ts)

```typescript
import type { ImageProps } from '../../../design/types';

export function mapImageContent(cmsContent: any): ImageProps {
  return {
    src: cmsContent.image?.url || cmsContent.src || cmsContent.url || '',
    alt: cmsContent.image?.alt || cmsContent.alt || cmsContent.title || '',
    aspectRatio: cmsContent.displaySettings?.aspectRatio || undefined,
    objectFit: cmsContent.displaySettings?.objectFit || 'cover',
    lazy: cmsContent.displaySettings?.lazy ?? true,
  };
}
```

### Aspect Ratio Visual Reference

```
16:9 (Video):
┌────────────────────────┐
│                        │
│                        │
└────────────────────────┘

4:3 (Photo):
┌──────────────────┐
│                  │
│                  │
│                  │
└──────────────────┘

1:1 (Square):
┌────────────┐
│            │
│            │
│            │
└────────────┘
```

### Performance Considerations

- External images (http/https) use native `<img>` with lazy loading
- Local images use Astro's `<Image>` component for optimization
- WebP/AVIF generated automatically for local images
- Placeholder shown during load with pulse animation
- `decoding="async"` for non-blocking decode

## Tasks/Subtasks

### Task 1: Create Design Component [AC 3.8.1]
- [ ] Create `src/design/components/Image.astro`
- [ ] Import ImageProps from types
- [ ] Import Image from 'astro:assets' for local optimization

### Task 2: Implement Lazy Loading [AC 3.8.3]
- [ ] Default loading="lazy"
- [ ] Support eager loading option
- [ ] Add decoding="async"

### Task 3: Implement Aspect Ratios [AC 3.8.4, AC 3.8.5, AC 3.8.6, AC 3.8.7]
- [ ] 16:9: aspect-video
- [ ] 4:3: aspect-[4/3]
- [ ] 1:1: aspect-square
- [ ] 3:2: aspect-[3/2]
- [ ] No ratio: natural dimensions

### Task 4: Implement Object Fit [AC 3.8.9]
- [ ] cover: object-cover (default)
- [ ] contain: object-contain
- [ ] Position image correctly in container

### Task 5: Implement Loading Placeholder [AC 3.8.8]
- [ ] Gray background placeholder
- [ ] Pulse animation while loading
- [ ] Same aspect ratio as final image

### Task 6: Handle External URLs
- [ ] Detect http/https URLs
- [ ] Use native `<img>` for external
- [ ] Use Astro Image for local files

### Task 7: Astro Optimization [AC 3.8.2]
- [ ] Use Astro's built-in Image component
- [ ] Generate WebP/AVIF when supported
- [ ] Set appropriate width/height

### Task 8: Create CMS Wrapper
- [ ] Create `src/components/cms/Image.astro`
- [ ] Create `src/lib/cms/mappers/image.ts`
- [ ] Map CMS image fields to design props

### Task 9: Add to Design Gallery
- [ ] Show all aspect ratio options
- [ ] Show cover vs contain
- [ ] Show lazy loading in action

## Dev Notes

### Architecture Context
- Image component is used by Hero, Card, and other components
- External URLs (from CMS CDN) use native img
- Local images use Astro optimization

### Performance Considerations
- Lazy loading by default for below-fold images
- Eager loading for hero images (above fold)
- Placeholder prevents layout shift

### External vs Local Images
```typescript
const isExternal = src?.startsWith('http') || src?.startsWith('//');
// External: <img src={src} />
// Local: <AstroImage src={src} />
```

### Testing Approach
- Test lazy loading with scroll
- Test all aspect ratios visually
- Test placeholder animation
- Test external URL handling

## Dependencies

- **Blocked by**: Story 1.1 (Astro setup)
- **Blocks**: Story 3.1 (Hero uses images), Story 3.2 (Cards use images)
- **Can parallel with**: Other Epic 3 components

## Definition of Done

- [ ] `src/design/components/Image.astro` created
- [ ] `src/components/cms/Image.astro` wrapper created
- [ ] `src/lib/cms/mappers/image.ts` transforms CMS data
- [ ] Lazy loading works by default
- [ ] Four aspect ratio options work (16:9, 4:3, 1:1, 3:2)
- [ ] Natural aspect ratio when not specified
- [ ] Object-fit cover and contain work
- [ ] Loading placeholder with animation
- [ ] External URLs supported
- [ ] Local images optimized via Astro
- [ ] Component displayed in `/design` gallery

---

## Dev Agent Record

### Implementation Plan
<!-- Dev agent will document approach here -->

### Debug Log
<!-- Dev agent will log issues/solutions here -->

### Completion Notes
<!-- Dev agent will summarize implementation here -->

---

## File List
<!-- Files created/modified during implementation -->

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
