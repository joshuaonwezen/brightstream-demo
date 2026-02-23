---
id: story-3.11
epic: 3
title: Testimonial Component
status: draft
priority: high
points: 2
assignee: ''
tags: [component, testimonial, cms, visual-builder]
created: 2025-12-11
---

# Story 3.11: Testimonial Component

## User Story

As a **content editor**,
I want **dedicated testimonial content items with proper fields for quotes and attribution**,
So that **I can create professional customer testimonials for the carousel**.

## Requirements Covered

- **FR13**: Carousel testimonials with quote, author, role, and image
- **ADR-004**: Component Registry Pattern
- **ADR-011**: Content Type Definitions
- **UX**: Section 8.5 (Testimonial within Carousel)

## CMS Content Type Definition

### Testimonial.opti-type.json

```json
{
    "key": "Testimonial",
    "displayName": "Testimonial",
    "description": "Customer testimonial with quote, author name, role, and photo",
    "baseType": "component",
    "sortOrder": 55,
    "compositionBehaviors": ["elementEnabled"],
    "properties": {
        "Quote": {
            "type": "string",
            "format": "html",
            "displayName": "Quote",
            "localized": true,
            "required": true,
            "group": "Content",
            "sortOrder": 10,
            "indexingType": "searchable"
        },
        "AuthorName": {
            "type": "string",
            "format": "shortString",
            "displayName": "Author Name",
            "localized": true,
            "required": true,
            "group": "Content",
            "sortOrder": 20,
            "indexingType": "searchable"
        },
        "AuthorRole": {
            "type": "string",
            "format": "shortString",
            "displayName": "Author Role/Title",
            "localized": true,
            "group": "Content",
            "sortOrder": 30
        },
        "AuthorImage": {
            "type": "contentReference",
            "displayName": "Author Photo",
            "localized": false,
            "group": "Content",
            "sortOrder": 40,
            "allowedTypes": ["Image"]
        }
    }
}
```

### DefaultTestimonial.opti-style.json

```json
{
    "key": "DefaultTestimonial",
    "displayName": "Testimonial - Default",
    "contentType": "Testimonial",
    "isDefault": true,
    "settings": {
        "layout": {
            "displayName": "Layout",
            "editor": "DropDown",
            "sortOrder": 10,
            "choices": {
                "centered": { "displayName": "Centered", "sortOrder": 10 },
                "left_aligned": { "displayName": "Left Aligned", "sortOrder": 20 }
            }
        },
        "showQuotes": {
            "displayName": "Show Quote Marks",
            "editor": "DropDown",
            "sortOrder": 20,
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
| `Quote` | `string` (html) | The testimonial quote text | Yes |
| `AuthorName` | `string` | Name of the person giving testimonial | Yes |
| `AuthorRole` | `string` | Job title or role | No |
| `AuthorImage` | `contentReference` | Photo of the author | No |

**Display Settings:**
- `layout`: `centered` (default), `left_aligned`
- `showQuotes`: `yes` (default), `no`

**Note:** Testimonial is designed to be used inside Carousel.Items array. It can also be used standalone as an element within Visual Builder sections.

## Acceptance Criteria

### AC 3.11.1: Content Type Definition

**Given** the Testimonial component needs to be created
**When** `Testimonial.opti-type.json` is pushed to CMS
**Then** the content type appears in Visual Builder
**And** Quote, AuthorName, AuthorRole, and AuthorImage properties are editable

### AC 3.11.2: Style Definition

**Given** the Testimonial component
**When** `DefaultTestimonial.opti-style.json` is pushed to CMS
**Then** editors can select Layout (centered, left_aligned)
**And** editors can toggle Show Quote Marks

### AC 3.11.3: GraphQL Fragment

**Given** the Testimonial content type exists
**When** querying for Testimonial data
**Then** `testimonial.graphql` fragment returns all properties

### AC 3.11.4: Carousel Integration

**Given** Testimonial is added to Carousel.Items
**When** the Carousel renders
**Then** the Testimonial displays with quote, author info, and image

### AC 3.11.5: Centered Layout

**Given** display setting `layout` is `centered` or not set
**When** the Testimonial renders
**Then** content is center-aligned with author info below quote

### AC 3.11.6: Left Aligned Layout

**Given** display setting `layout` is `left_aligned`
**When** the Testimonial renders
**Then** author image appears on left with quote and info on right

### AC 3.11.7: Quote Marks

**Given** display setting `showQuotes` is `yes`
**When** the Testimonial renders
**Then** decorative quotation marks appear around the quote

## Technical Notes

### File Structure

```
src/cms/components/TestimonialComponent/
├── Testimonial.astro              # CMS component
├── Testimonial.opti-type.json     # Content type definition
├── DefaultTestimonial.opti-style.json  # Style definition
├── testimonial.graphql            # Base GraphQL fragment
└── testimonial.dam.graphql        # DAM-enriched fragment
```

### GraphQL Fragment (testimonial.graphql)

```graphql
fragment Testimonial on Testimonial {
    Quote {
        html
    }
    AuthorName
    AuthorRole
    AuthorImage {
        ...Image
    }
}
```

### GraphQL Fragment (testimonial.dam.graphql)

```graphql
fragment TestimonialDam on Testimonial {
    Quote {
        html
    }
    AuthorName
    AuthorRole
    AuthorImage {
        ...ImageDam
    }
}
```

### CMS Component (src/cms/components/TestimonialComponent/Testimonial.astro)

```astro
---
import type { ContentPayload } from '../../../graphql/shared/ContentPayload';
import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';
import TestimonialDesign from '../../../design/components/Testimonial.astro';

export interface Props {
    data: any;
    contentPayload: ContentPayload;
}

const { data, contentPayload } = Astro.props;
const dictionary = getDictionaryFromDisplaySettings(data.displaySettings);

const props = {
    quote: data.Quote?.html || '',
    authorName: data.AuthorName || '',
    authorRole: data.AuthorRole || undefined,
    authorImage: data.AuthorImage?.url?.default || undefined,
    layout: dictionary['layout'] || 'centered',
    showQuotes: dictionary['showQuotes'] !== 'no',
};
---

<TestimonialDesign {...props} data-epi-block-id={data._metadata?.key} />
```

### Design Component (src/design/components/Testimonial.astro)

```astro
---
import type { TestimonialProps } from '../types';

const {
  quote,
  authorName,
  authorRole,
  authorImage,
  layout = 'centered',
  showQuotes = true,
} = Astro.props as TestimonialProps;

const isCentered = layout === 'centered';
---

<div class={`testimonial ${isCentered ? 'text-center' : 'flex items-start gap-6'}`}>
  {/* Left-aligned layout: image on left */}
  {!isCentered && authorImage && (
    <img
      src={authorImage}
      alt={authorName}
      class="w-16 h-16 rounded-full object-cover flex-shrink-0"
    />
  )}

  <div class={isCentered ? '' : 'flex-1'}>
    {/* Centered layout: image above quote */}
    {isCentered && authorImage && (
      <img
        src={authorImage}
        alt={authorName}
        class="w-16 h-16 rounded-full object-cover mx-auto mb-4"
      />
    )}

    {/* Quote */}
    <blockquote class={`text-lg md:text-xl text-neutral-700 ${isCentered ? '' : ''}`}>
      {showQuotes && <span class="text-secondary text-4xl font-serif leading-none">"</span>}
      <span class="italic" set:html={quote} />
      {showQuotes && <span class="text-secondary text-4xl font-serif leading-none">"</span>}
    </blockquote>

    {/* Author info */}
    <div class={`mt-4 ${isCentered ? '' : ''}`}>
      <p class="font-semibold text-primary">{authorName}</p>
      {authorRole && (
        <p class="text-sm text-neutral-500">{authorRole}</p>
      )}
    </div>
  </div>
</div>
```

### TypeScript Types (src/design/types.ts)

```typescript
export interface TestimonialProps {
  quote: string;
  authorName: string;
  authorRole?: string;
  authorImage?: string;
  layout?: 'centered' | 'left_aligned';
  showQuotes?: boolean;
}
```

### Visual Reference

**Centered Layout:**
```
         ┌─────────────────────────────────────┐
         │              [Avatar]               │
         │                                     │
         │    "This is the testimonial quote   │
         │     that spans multiple lines."     │
         │                                     │
         │           John Smith                │
         │         CEO, Acme Corp              │
         └─────────────────────────────────────┘
```

**Left Aligned Layout:**
```
         ┌─────────────────────────────────────┐
         │  [Avatar]   "This is the            │
         │             testimonial quote that  │
         │             spans multiple lines."  │
         │                                     │
         │             John Smith              │
         │             CEO, Acme Corp          │
         └─────────────────────────────────────┘
```

## Tasks/Subtasks

### Task 1: Create Content Type Definition [AC 3.11.1]
- [ ] Create `src/cms/components/TestimonialComponent/Testimonial.opti-type.json`
- [ ] Define properties: Quote, AuthorName, AuthorRole, AuthorImage
- [ ] Set compositionBehaviors: ["elementEnabled"]
- [ ] Push to CMS: `yarn type:push Testimonial`

### Task 2: Create Style Definition [AC 3.11.2]
- [ ] Create `src/cms/components/TestimonialComponent/DefaultTestimonial.opti-style.json`
- [ ] Define layout setting: centered, left_aligned
- [ ] Define showQuotes setting: yes, no
- [ ] Push to CMS: `yarn style:push DefaultTestimonial`

### Task 3: Create GraphQL Fragments [AC 3.11.3]
- [ ] Create `src/cms/components/TestimonialComponent/testimonial.graphql`
- [ ] Create `src/cms/components/TestimonialComponent/testimonial.dam.graphql`
- [ ] Add Testimonial to carousel.graphql Items fragment
- [ ] Run codegen: `yarn codegen`

### Task 4: Create Design Component
- [ ] Create `src/design/components/Testimonial.astro`
- [ ] Implement centered layout
- [ ] Implement left-aligned layout
- [ ] Implement quote marks toggle
- [ ] Add TestimonialProps to types.ts

### Task 5: Create CMS Component
- [ ] Create `src/cms/components/TestimonialComponent/Testimonial.astro`
- [ ] Map CMS properties to design props
- [ ] Add `data-epi-block-id` for CMS editing

### Task 6: Integration with Carousel
- [ ] Verify Testimonial works in Carousel.Items array
- [ ] Test rendering inside Carousel slides

### Task 7: Add to Design Gallery
- [ ] Add centered testimonial variant to `/design` page
- [ ] Add left-aligned testimonial variant
- [ ] Show with and without quote marks

### Task 8: Validation
- [ ] Test component renders in Visual Builder
- [ ] Test layout options work
- [ ] Test quote marks toggle
- [ ] Test inside Carousel
- [ ] Test author image displays correctly

## Dev Notes

### Architecture Context
- Testimonial is a child component designed for Carousel
- Can also be used standalone in Visual Builder sections
- Uses `elementEnabled` behavior (not section)
- Image uses contentReference to Image type for DAM integration

### Carousel Integration
Carousel.Items allows Testimonial, Card, and Image types:
```json
"Items": {
    "type": "array",
    "items": {
        "type": "content",
        "allowedTypes": ["Testimonial", "Card", "Image"]
    }
}
```

The Carousel CMS component maps Testimonial items:
```typescript
if (typename === 'Testimonial') {
    return {
        type: 'testimonial',
        quote: item.Quote?.html || '',
        authorName: item.AuthorName || '',
        authorRole: item.AuthorRole || '',
        authorImage: item.AuthorImage?.url?.default || undefined,
    };
}
```

### CLI Sync Workflow
```bash
yarn type:push Testimonial
yarn style:push DefaultTestimonial
# Wait 10-15 seconds
yarn codegen
```

### Testing Approach
- Test both layout options
- Test with/without author image
- Test with/without author role
- Test inside Carousel slides
- Verify proper quote HTML rendering

## Dependencies

- **Blocked by**: Story 2.2 (Visual Builder Compositions), Story 3.6 (Image component for AuthorImage reference)
- **Blocks**: Story 3.5 (Carousel uses Testimonial), Story 4.1 (Homepage testimonials section)
- **Can parallel with**: Other Epic 3 components (except Carousel)

## Definition of Done

- [ ] `Testimonial.opti-type.json` created and pushed to CMS
- [ ] `DefaultTestimonial.opti-style.json` created and pushed to CMS
- [ ] `testimonial.graphql` fragment created
- [ ] Testimonial added to `carousel.graphql` Items fragment
- [ ] `src/cms/components/TestimonialComponent/Testimonial.astro` created
- [ ] `src/design/components/Testimonial.astro` created
- [ ] TestimonialProps added to design types
- [ ] Centered layout works correctly
- [ ] Left-aligned layout works correctly
- [ ] Quote marks toggle works
- [ ] Author image displays correctly
- [ ] Works inside Carousel.Items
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
- src/cms/components/TestimonialComponent/Testimonial.astro
- src/cms/components/TestimonialComponent/Testimonial.opti-type.json
- src/cms/components/TestimonialComponent/DefaultTestimonial.opti-style.json
- src/cms/components/TestimonialComponent/testimonial.graphql
- src/cms/components/TestimonialComponent/testimonial.dam.graphql
- src/design/components/Testimonial.astro
- src/design/types.ts (add TestimonialProps)
- src/cms/components/CarouselComponent/carousel.graphql (add Testimonial fragment)

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Created story for dedicated Testimonial component to support Carousel testimonials section | Winston (Architect) |
