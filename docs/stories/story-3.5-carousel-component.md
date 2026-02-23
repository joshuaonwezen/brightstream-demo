---
id: story-3.5
epic: 3
title: Carousel Component (Svelte)
status: draft
priority: high
points: 5
assignee: ''
tags: [component, carousel, svelte, cms, visual-builder]
created: 2025-12-11
---

# Story 3.5: Carousel Component (Svelte)

## User Story

As a **content editor**,
I want **sliding content sections for testimonials and product highlights**,
So that **I can showcase multiple items in an engaging way**.

## Requirements Covered

- **FR13**: Carousel supports auto-play, navigation dots/arrows, touch/swipe, keyboard navigation
- **ADR-002**: Svelte islands with `client:visible`
- **ADR-004**: Component Registry Pattern
- **ADR-011**: Content Type Definitions
- **UX**: Section 8.5 (Carousel pattern)

## CMS Content Type Definition

### Carousel.opti-type.json

```json
{
    "key": "Carousel",
    "displayName": "Carousel",
    "description": "Sliding content carousel for testimonials and highlights",
    "baseType": "component",
    "sortOrder": 50,
    "compositionBehaviors": ["sectionEnabled", "elementEnabled"],
    "properties": {
        "Heading": {
            "type": "string",
            "format": "shortString",
            "displayName": "Heading",
            "localized": true,
            "group": "Content",
            "sortOrder": 10,
            "indexingType": "searchable"
        },
        "Link": {
            "type": "component",
            "contentType": "link",
            "displayName": "Heading Link",
            "localized": false,
            "group": "Content",
            "sortOrder": 20
        },
        "Items": {
            "type": "array",
            "displayName": "Carousel Items",
            "localized": true,
            "group": "Content",
            "sortOrder": 30,
            "items": {
                "type": "content",
                "allowedTypes": ["Testimonial", "Card", "Image"]
            }
        }
    }
}
```

### DefaultCarousel.opti-style.json

```json
{
    "key": "DefaultCarousel",
    "displayName": "Carousel - Default",
    "contentType": "Carousel",
    "isDefault": true,
    "settings": {
        "autoPlay": {
            "displayName": "Auto Play",
            "editor": "DropDown",
            "sortOrder": 10,
            "choices": {
                "yes": { "displayName": "Yes", "sortOrder": 10 },
                "no": { "displayName": "No", "sortOrder": 20 }
            }
        },
        "showDots": {
            "displayName": "Show Navigation Dots",
            "editor": "DropDown",
            "sortOrder": 20,
            "choices": {
                "yes": { "displayName": "Yes", "sortOrder": 10 },
                "no": { "displayName": "No", "sortOrder": 20 }
            }
        },
        "showArrows": {
            "displayName": "Show Navigation Arrows",
            "editor": "DropDown",
            "sortOrder": 30,
            "choices": {
                "yes": { "displayName": "Yes", "sortOrder": 10 },
                "no": { "displayName": "No", "sortOrder": 20 }
            }
        }
    }
}
```

## CMS Property Reference

| Property | Type | Description | Required |
|----------|------|-------------|----------|
| `Heading` | `string` | Section heading | No |
| `Link` | `component` (link) | Optional heading link | No |
| `Items` | `array` (content) | Nested components (Testimonial, Card, Image) | Yes |

**Display Settings:**
- `autoPlay`: `yes` (default), `no`
- `showDots`: `yes` (default), `no`
- `showArrows`: `yes` (default), `no`

**Note:** The Carousel uses the `Items` array for nested components. For testimonials, add Testimonial components. For product highlights, add Card or Image components. This follows the same nested component pattern as Grid.

## Acceptance Criteria

### AC 3.5.1: Content Type Definition

**Given** the Carousel component needs to be created
**When** `Carousel.opti-type.json` is pushed to CMS
**Then** the content type appears in Visual Builder
**And** Heading, Link, and Items properties are editable

### AC 3.5.2: Style Definition

**Given** the Carousel component
**When** `DefaultCarousel.opti-style.json` is pushed to CMS
**Then** editors can toggle Auto Play
**And** editors can toggle Show Dots
**And** editors can toggle Show Arrows

### AC 3.5.3: GraphQL Fragment

**Given** the Carousel content type exists
**When** querying for Carousel data
**Then** `carousel.graphql` fragment returns all properties

### AC 3.5.4: Auto-Play

**Given** display setting `autoPlay` is `yes`
**When** the carousel is visible
**Then** slides automatically advance every 5 seconds

### AC 3.5.5: Pause on Hover

**Given** auto-play is active
**When** user hovers over the carousel
**Then** auto-play pauses

### AC 3.5.6: Navigation Dots

**Given** display setting `showDots` is `yes`
**When** the carousel renders
**Then** navigation dots appear below the carousel
**And** the current slide dot is highlighted (gold color)

### AC 3.5.7: Navigation Arrows

**Given** display setting `showArrows` is `yes`
**When** the carousel renders
**Then** left and right arrow buttons appear on the sides

### AC 3.5.8: Touch/Swipe Support

**Given** a touch device
**When** the user swipes left or right
**Then** the carousel navigates to the next/previous slide

### AC 3.5.9: Keyboard Navigation

**Given** the carousel is focused
**When** arrow keys are pressed
**Then** left/right arrows navigate slides

### AC 3.5.10: Accessibility

**Given** the carousel component
**When** it renders
**Then** ARIA attributes are set correctly

## Technical Notes

### File Structure

```
src/cms/components/CarouselComponent/
├── Carousel.astro              # CMS component wrapper
├── Carousel.opti-type.json     # Content type definition
├── DefaultCarousel.opti-style.json  # Style definition
├── carousel.graphql            # Base GraphQL fragment
└── carousel.dam.graphql        # DAM-enriched fragment
```

### GraphQL Fragment (carousel.graphql)

**IMPORTANT:** Carousel requires special handling because it recursively renders components, similar to Grid.

```graphql
fragment Carousel on Carousel {
    Heading
    Link {
        ...LinkUrl
    }
    Items {
        ...Testimonial
        ...Card
        ...Image
    }
}
```

**Note:** Carousel fragment includes specific component fragments for its allowed types. If Carousel needs to support more component types, add their fragments here.

### CMS Component (src/cms/components/CarouselComponent/Carousel.astro)

```astro
---
import type { ContentPayload } from '../../../graphql/shared/ContentPayload';
import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';
import CarouselDesign from '../../../design/components/Carousel.svelte';

export interface Props {
    data: any;
    contentPayload: ContentPayload;
}

const { data, contentPayload } = Astro.props;
const dictionary = getDictionaryFromDisplaySettings(data.displaySettings);

// Map Items array - items are nested components (Testimonial, Card, Image)
// The Carousel.svelte handles rendering based on item type
const items = (data.Items || []).map((item: any) => {
    const typename = item.__typename;

    // For Testimonial components
    if (typename === 'Testimonial') {
        return {
            type: 'testimonial',
            quote: item.Quote?.html || '',
            authorName: item.AuthorName || '',
            authorRole: item.AuthorRole || '',
            authorImage: item.AuthorImage?.url?.default || undefined,
        };
    }

    // For Card components
    if (typename === 'Card') {
        return {
            type: 'card',
            heading: item.Heading || '',
            body: item.Body?.html || '',
            image: item.Asset?.url?.default || undefined,
        };
    }

    // For Image components
    if (typename === 'Image') {
        return {
            type: 'image',
            src: item.Asset?.url?.default || '',
            alt: item.AltText || '',
        };
    }

    return { type: 'unknown' };
});

const props = {
    heading: data.Heading || undefined,
    items,
    autoPlay: dictionary['autoPlay'] !== 'no',
    showDots: dictionary['showDots'] !== 'no',
    showArrows: dictionary['showArrows'] !== 'no',
    autoPlayInterval: 5000,
};
---

<CarouselDesign
    client:visible
    {...props}
    data-epi-block-id={data._metadata?.key}
/>
```

### Design Component (src/design/components/Carousel.svelte)

```svelte
<script lang="ts">
  import type { CarouselProps, CarouselItem } from '../types';

  let {
    items = [],
    autoPlay = true,
    autoPlayInterval = 5000,
    showDots = true,
    showArrows = true,
  }: CarouselProps = $props();

  let currentIndex = $state(0);
  let isPaused = $state(false);
  let touchStartX = $state(0);
  let touchEndX = $state(0);

  // Auto-play logic
  $effect(() => {
    if (!autoPlay || isPaused || items.length <= 1) return;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % items.length;
    }, autoPlayInterval);

    return () => clearInterval(interval);
  });

  function goTo(index: number) {
    currentIndex = index;
  }

  function next() {
    currentIndex = (currentIndex + 1) % items.length;
  }

  function prev() {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') {
      prev();
    } else if (event.key === 'ArrowRight') {
      next();
    }
  }

  function handleTouchStart(event: TouchEvent) {
    touchStartX = event.touches[0].clientX;
  }

  function handleTouchEnd(event: TouchEvent) {
    touchEndX = event.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        next();
      } else {
        prev();
      }
    }
  }
</script>

<div
  class="relative overflow-hidden"
  role="region"
  aria-roledescription="carousel"
  aria-label="Carousel"
  onmouseenter={() => isPaused = true}
  onmouseleave={() => isPaused = false}
  onkeydown={handleKeydown}
  ontouchstart={handleTouchStart}
  ontouchend={handleTouchEnd}
  tabindex="0"
>
  <!-- Slides Container -->
  <div
    class="flex transition-transform duration-500 ease-out"
    style={`transform: translateX(-${currentIndex * 100}%)`}
    aria-live={autoPlay && !isPaused ? 'off' : 'polite'}
  >
    {#each items as item, index}
      <div
        class="w-full flex-shrink-0 px-4"
        role="group"
        aria-roledescription="slide"
        aria-label={`Slide ${index + 1} of ${items.length}`}
      >
        <!-- Testimonial Item -->
        {#if item.type === 'testimonial'}
          <div class="bg-base-200 rounded-xl p-8 md:p-12 text-center max-w-3xl mx-auto">
            {#if item.authorImage}
              <img
                src={item.authorImage}
                alt={item.authorName || ''}
                class="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
              />
            {/if}

            <blockquote class="text-lg md:text-xl text-neutral-700 italic">
              "{@html item.quote}"
            </blockquote>

            {#if item.authorName}
              <div class="mt-6">
                <p class="font-semibold text-primary">{item.authorName}</p>
                {#if item.authorRole}
                  <p class="text-sm text-neutral-500">{item.authorRole}</p>
                {/if}
              </div>
            {/if}
          </div>

        <!-- Card Item -->
        {:else if item.type === 'card'}
          <div class="bg-base-100 rounded-xl shadow-lg overflow-hidden max-w-md mx-auto">
            {#if item.image}
              <img src={item.image} alt="" class="w-full h-48 object-cover" />
            {/if}
            <div class="p-6">
              <h3 class="font-heading font-semibold text-lg">{item.heading}</h3>
              {#if item.body}
                <div class="mt-2 text-neutral-600">{@html item.body}</div>
              {/if}
            </div>
          </div>

        <!-- Image Item -->
        {:else if item.type === 'image'}
          <div class="max-w-4xl mx-auto">
            <img src={item.src} alt={item.alt || ''} class="w-full rounded-lg" />
          </div>

        <!-- Unknown Item Type -->
        {:else}
          <div class="p-4 bg-warning text-warning-content rounded">
            Unknown carousel item type
          </div>
        {/if}
      </div>
    {/each}
  </div>

  <!-- Navigation Arrows -->
  {#if showArrows && items.length > 1}
    <button
      onclick={prev}
      class="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center transition-colors"
      aria-label="Previous slide"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <button
      onclick={next}
      class="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center transition-colors"
      aria-label="Next slide"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  {/if}

  <!-- Navigation Dots -->
  {#if showDots && items.length > 1}
    <div class="flex justify-center gap-2 mt-6">
      {#each items as _, index}
        <button
          onclick={() => goTo(index)}
          class={`w-3 h-3 rounded-full transition-colors ${
            index === currentIndex
              ? 'bg-secondary'
              : 'bg-neutral-300 hover:bg-neutral-400'
          }`}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={index === currentIndex ? 'true' : undefined}
        />
      {/each}
    </div>
  {/if}
</div>
```

### CMS Wrapper (src/components/cms/Carousel.astro)

```astro
---
import CarouselDesign from '../../design/components/Carousel.svelte';
import { mapCarouselContent } from '../../lib/cms/mappers/carousel';

interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;
const props = mapCarouselContent(content);
---

<CarouselDesign
  client:visible
  {...props}
/>
```

### Mapper (src/lib/cms/mappers/carousel.ts)

```typescript
import type { CarouselProps, CarouselItem } from '../../../design/types';

export function mapCarouselContent(cmsContent: any): CarouselProps {
  return {
    items: mapItems(cmsContent.items || cmsContent.slides || cmsContent.testimonials || []),
    autoPlay: cmsContent.displaySettings?.autoPlay ?? true,
    autoPlayInterval: cmsContent.displaySettings?.autoPlayInterval || 5000,
    showDots: cmsContent.displaySettings?.showDots ?? true,
    showArrows: cmsContent.displaySettings?.showArrows ?? true,
  };
}

function mapItems(cmsItems: any[]): CarouselItem[] {
  return cmsItems.map(item => ({
    content: item.content || item.quote || item.text || '',
    author: item.author || item.name || undefined,
    role: item.role || item.title || item.position || undefined,
    image: item.image?.url || item.avatar?.url || item.photo?.url || undefined,
  }));
}
```

## Tasks/Subtasks

### Task 1: Create Content Type Definition [AC 3.5.1]
- [ ] Create `src/cms/components/CarouselComponent/Carousel.opti-type.json`
- [ ] Define properties: Heading, Link, Items (array of content)
- [ ] Configure Items allowedTypes: ["Testimonial", "Card", "Image"]
- [ ] Set compositionBehaviors: ["sectionEnabled", "elementEnabled"]
- [ ] Push to CMS: `yarn type:push Carousel`

### Task 2: Create Style Definition [AC 3.5.2]
- [ ] Create `src/cms/components/CarouselComponent/DefaultCarousel.opti-style.json`
- [ ] Define autoPlay setting: yes, no
- [ ] Define showDots setting: yes, no
- [ ] Define showArrows setting: yes, no
- [ ] Push to CMS: `yarn style:push DefaultCarousel`

### Task 3: Create GraphQL Fragments [AC 3.5.3]
- [ ] Create `src/cms/components/CarouselComponent/carousel.graphql`
- [ ] Create `src/cms/components/CarouselComponent/carousel.dam.graphql`
- [ ] Add Carousel to AllComponentsExceptGrid in `allComponents.graphql`
- [ ] Run codegen: `yarn codegen`

### Task 4: Create Design Component (Svelte)
- [ ] Create `src/design/components/Carousel.svelte`
- [ ] Use Svelte 5 runes ($props, $state, $effect)
- [ ] Implement auto-play with pause on hover
- [ ] Implement navigation dots and arrows
- [ ] Implement touch/swipe support
- [ ] Implement keyboard navigation
- [ ] Add ARIA attributes

### Task 5: Create CMS Component
- [ ] Create `src/cms/components/CarouselComponent/Carousel.astro`
- [ ] Use `client:visible` directive for Svelte component
- [ ] Map Items to carousel items based on __typename (Testimonial, Card, Image)
- [ ] Map display settings to autoPlay, showDots, showArrows
- [ ] Add `data-epi-block-id` for CMS editing

### Task 6: Add to Component Registry
- [ ] Import Carousel in `_Components.astro`
- [ ] Add Carousel case to switcher

### Task 7: Add to Design Gallery
- [ ] Add carousel with sample testimonials
- [ ] Show auto-play, dots, and arrows

### Task 8: Validation
- [ ] Test component renders in Visual Builder
- [ ] Test autoPlay toggle works
- [ ] Test showDots toggle works
- [ ] Test showArrows toggle works
- [ ] Test pause on hover
- [ ] Test touch/swipe navigation
- [ ] Test keyboard navigation

## Dev Notes

### Architecture Context
- Carousel is a Svelte island component
- Uses `client:visible` to defer JS until visible
- Testimonials are the primary use case on Homepage
- Items array supports nested components (Testimonial, Card, Image) for flexibility
- Similar pattern to Grid component with nested children

### Svelte 5 Patterns
```typescript
let { items = [], autoPlay = true } = $props();
let currentIndex = $state(0);
$effect(() => { /* auto-play logic */ });
```

### CLI Sync Workflow
```bash
yarn type:push Carousel
yarn style:push DefaultCarousel
# Wait 10-15 seconds
yarn codegen
```

### Testing Approach
- Test auto-play timing
- Test pause on hover
- Test all navigation methods
- Test keyboard accessibility

## Dependencies

- **Blocked by**: Story 2.2 (Visual Builder Compositions), Story 1.1 (Svelte integration), Story 3.11 (Testimonial component)
- **Blocks**: Story 4.1 (Homepage testimonials)
- **Can parallel with**: Other Epic 3 components (except Testimonial which must be created first)

## Definition of Done

- [ ] `Carousel.opti-type.json` created and pushed to CMS
- [ ] `DefaultCarousel.opti-style.json` created and pushed to CMS
- [ ] `carousel.graphql` fragment created
- [ ] Carousel added to `allComponents.graphql`
- [ ] `src/cms/components/CarouselComponent/Carousel.astro` created
- [ ] `src/design/components/Carousel.svelte` created with Svelte 5 runes
- [ ] Carousel added to `_Components.astro` registry
- [ ] `client:visible` directive used for deferred loading
- [ ] Auto-play toggleable via display settings
- [ ] Navigation dots toggleable via display settings
- [ ] Navigation arrows toggleable via display settings
- [ ] Pause on hover works
- [ ] Touch swipe navigates slides
- [ ] Keyboard arrows navigate slides
- [ ] ARIA attributes for accessibility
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
- src/cms/components/CarouselComponent/Carousel.astro
- src/cms/components/CarouselComponent/Carousel.opti-type.json
- src/cms/components/CarouselComponent/DefaultCarousel.opti-style.json
- src/cms/components/CarouselComponent/carousel.graphql
- src/cms/components/CarouselComponent/carousel.dam.graphql
- src/design/components/Carousel.svelte

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Updated story to specify CMS content type, style definition, and Visual Builder integration | Winston (Architect) |
| 2025-12-11 | Changed Items from link array to nested content array (Testimonial, Card, Image). Added Story 3.11 dependency. | Winston (Architect) |
