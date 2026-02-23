---
id: story-3.2
epic: 3
title: Card Component
status: draft
priority: critical
points: 5
assignee: ''
tags: [component, card, cms, visual-builder]
created: 2025-12-11
---

# Story 3.2: Card Component

## User Story

As a **content editor**,
I want **flexible card components with multiple layout options**,
So that **I can showcase products, features, and services in various formats**.

## Requirements Covered

- **FR11**: Card supports 5 layout variants
- **UX**: Section 8.3 (Card Patterns)
- **ADR-004**: Component Registry Pattern
- **ADR-011**: Content Type Definitions

## CMS Content Type Definition

### Card.opti-type.json

```json
{
    "key": "Card",
    "displayName": "Card",
    "description": "Flexible card component with multiple layout options",
    "baseType": "component",
    "sortOrder": 20,
    "compositionBehaviors": ["sectionEnabled", "elementEnabled"],
    "properties": {
        "Heading": {
            "type": "string",
            "format": "shortString",
            "displayName": "Heading",
            "localized": true,
            "required": true,
            "group": "Content",
            "sortOrder": 10,
            "indexingType": "searchable"
        },
        "SubHeading": {
            "type": "string",
            "format": "shortString",
            "displayName": "Sub Heading",
            "localized": true,
            "group": "Content",
            "sortOrder": 20
        },
        "Body": {
            "type": "string",
            "format": "html",
            "displayName": "Body",
            "localized": true,
            "group": "Content",
            "sortOrder": 30
        },
        "DisplayAs": {
            "type": "string",
            "format": "selectOne",
            "displayName": "Display As",
            "localized": false,
            "group": "Layout",
            "sortOrder": 40,
            "enum": ["textBelowCard", "textAboveCard", "textOnLeft", "textOnRight", "hover"]
        },
        "Asset": {
            "type": "contentReference",
            "displayName": "Card Image",
            "allowedTypes": ["Image"],
            "group": "Media",
            "sortOrder": 50
        },
        "Links": {
            "type": "array",
            "displayName": "Links",
            "localized": true,
            "group": "Content",
            "sortOrder": 60,
            "items": {
                "type": "component",
                "contentType": "link"
            }
        }
    }
}
```

### DefaultCard.opti-style.json

```json
{
    "key": "DefaultCard",
    "displayName": "Card - Default",
    "contentType": "Card",
    "isDefault": true,
    "settings": {
        "cardStyle": {
            "displayName": "Card Style",
            "editor": "DropDown",
            "sortOrder": 10,
            "choices": {
                "elevated": { "displayName": "Elevated (Shadow)", "sortOrder": 10 },
                "outlined": { "displayName": "Outlined (Border)", "sortOrder": 20 },
                "flat": { "displayName": "Flat (No Shadow)", "sortOrder": 30 }
            }
        },
        "hoverEffect": {
            "displayName": "Hover Effect",
            "editor": "DropDown",
            "sortOrder": 20,
            "choices": {
                "subtle": { "displayName": "Lift Effect", "sortOrder": 10 },
                "zoom": { "displayName": "Image Zoom", "sortOrder": 20 },
                "none": { "displayName": "None", "sortOrder": 30 }
            }
        }
    }
}
```

## CMS Property Reference

| Property | Type | Description | Required |
|----------|------|-------------|----------|
| `Heading` | `string` | Card title | Yes |
| `SubHeading` | `string` | Card subtitle | No |
| `Body` | `string` (html) | Card content | No |
| `DisplayAs` | `enum` | Layout variant | No (default: textBelowCard) |
| `Asset` | `contentReference` | Card image | No |
| `Links` | `array` (link) | Action links | No |

**DisplayAs Options:**
- `textBelowCard` - Image above, text below (default)
- `textAboveCard` - Text above, image below
- `textOnLeft` - Text left, image right (horizontal)
- `textOnRight` - Image left, text right (horizontal)
- `hover` - Text overlays image with gradient

## Acceptance Criteria

### AC 3.2.1: Content Type Definition

**Given** the Card component needs to be created
**When** `Card.opti-type.json` is pushed to CMS
**Then** the content type appears in Visual Builder
**And** all properties are editable in the CMS UI

### AC 3.2.2: Style Definition

**Given** the Card component
**When** `DefaultCard.opti-style.json` is pushed to CMS
**Then** editors can select Card Style (elevated/outlined/flat)
**And** editors can select Hover Effect (subtle/zoom/none)

### AC 3.2.3: GraphQL Fragment

**Given** the Card content type exists
**When** querying for Card data
**Then** `card.graphql` and `card.dam.graphql` fragments return all properties

### AC 3.2.4: Text Below Layout (Default)

**Given** `DisplayAs` is `textBelowCard` or not set
**When** the Card renders
**Then** the image displays above the text content

### AC 3.2.5: Text Above Layout

**Given** `DisplayAs` is `textAboveCard`
**When** the Card renders
**Then** the text content displays above the image

### AC 3.2.6: Horizontal Layouts

**Given** `DisplayAs` is `textOnLeft` or `textOnRight`
**When** the Card renders
**Then** content displays horizontally on desktop
**And** layout collapses to vertical on mobile

### AC 3.2.7: Hover (Overlay) Layout

**Given** `DisplayAs` is `hover`
**When** the Card renders
**Then** text content overlays the image with a gradient background

### AC 3.2.8: Hover Effects

**Given** display setting `hoverEffect` is set
**When** user hovers over the card
**Then** `subtle` lifts card with shadow increase
**And** `zoom` scales image to 1.05
**And** `none` shows no effect

### AC 3.2.9: Mobile Responsive

**Given** a mobile viewport with horizontal layout
**When** the Card renders
**Then** the layout switches to vertical for better mobile UX

## Technical Notes

### File Structure

```
src/cms/components/CardComponent/
├── Card.astro              # CMS component
├── Card.opti-type.json     # Content type definition
├── DefaultCard.opti-style.json  # Style definition
├── card.graphql            # Base GraphQL fragment
├── card.dam.graphql        # DAM-enriched fragment
└── CardHelper.ts           # Display settings helper
```

### GraphQL Fragment (card.graphql)

```graphql
fragment Card on Card {
    Heading
    SubHeading
    Body {
        html
    }
    DisplayAs
    Asset {
        ...ContentUrl
    }
    Links {
        ...LinkUrl
    }
}
```

### GraphQL Fragment (card.dam.graphql)

```graphql
fragment Card on Card {
    Heading
    SubHeading
    Body {
        html
    }
    DisplayAs
    Asset {
        ...ContentUrl
        ...ContentReferenceItem
    }
    Links {
        ...LinkUrl
    }
}
```

### CMS Component (src/cms/components/CardComponent/Card.astro)

```astro
---
import type { ContentPayload } from '../../../graphql/shared/ContentPayload';
import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';
import CardDesign from '../../../design/components/Card.astro';

export interface Props {
    data: any;
    contentPayload: ContentPayload;
}

const { data, contentPayload } = Astro.props;
const dictionary = getDictionaryFromDisplaySettings(data.displaySettings);

// Map CMS DisplayAs enum to design layout prop
const layoutMap: Record<string, string> = {
    textBelowCard: 'text-below',
    textAboveCard: 'text-above',
    textOnLeft: 'text-left',
    textOnRight: 'text-right',
    hover: 'overlay',
};

const props = {
    heading: data.Heading || '',
    subHeading: data.SubHeading || undefined,
    body: data.Body?.html || undefined,
    image: data.Asset?.url?.default || undefined,
    imageAlt: data.Heading || '',
    links: (data.Links || []).map((link: any) => ({
        text: link.text || '',
        href: link.url?.default || '#',
        style: 'primary',
        external: link.target === '_blank',
    })),
    layout: layoutMap[data.DisplayAs] || 'text-below',
    hoverEffect: dictionary['hoverEffect'] || 'subtle',
    cardStyle: dictionary['cardStyle'] || 'elevated',
};
---

<CardDesign {...props} data-epi-block-id={data._metadata?.key} />
```

### Design Component (src/design/components/Card.astro)

```astro
---
import type { CardProps } from '../types';
import Button from './Button.astro';

const {
  heading,
  subHeading,
  body,
  image,
  imageAlt = '',
  links = [],
  layout = 'text-below',
  hoverEffect = 'subtle',
} = Astro.props as CardProps;

// Layout classes
const isHorizontal = layout === 'text-left' || layout === 'text-right';
const isOverlay = layout === 'overlay';

// Container classes based on layout and hover
const containerClasses = [
  'group rounded-lg overflow-hidden bg-base-100',
  isHorizontal ? 'flex flex-col md:flex-row' : '',
  layout === 'text-right' ? 'md:flex-row-reverse' : '',
  hoverEffect === 'subtle' ? 'transition-all duration-150 hover:-translate-y-1 hover:shadow-lg shadow-md' : 'shadow-md',
].filter(Boolean).join(' ');

// Image classes
const imageClasses = [
  'w-full object-cover',
  isHorizontal ? 'md:w-1/2 h-48 md:h-auto' : 'h-48',
  isOverlay ? 'absolute inset-0 h-full' : '',
  hoverEffect === 'zoom' ? 'transition-transform duration-200 group-hover:scale-105' : '',
].filter(Boolean).join(' ');
---

<article class={containerClasses}>
  {isOverlay ? (
    <!-- Overlay Layout -->
    <div class="relative min-h-[300px]">
      {image && (
        <img src={image} alt={imageAlt} class={imageClasses} />
      )}
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      <div class="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 class="text-heading-3 font-heading font-semibold">{heading}</h3>
        {subHeading && <p class="text-sm opacity-80 mt-1">{subHeading}</p>}
        {body && <p class="text-sm opacity-90 mt-2 line-clamp-2">{body}</p>}
        {links.length > 0 && (
          <div class="mt-4">
            {links.map(link => (
              <Button text={link.text} href={link.href} style="outline" size="sm" />
            ))}
          </div>
        )}
      </div>
    </div>
  ) : layout === 'text-above' ? (
    <!-- Text Above Layout -->
    <>
      <div class="p-6">
        <h3 class="text-heading-3 font-heading font-semibold text-primary">{heading}</h3>
        {subHeading && <p class="text-sm text-neutral-500 mt-1">{subHeading}</p>}
        {body && <p class="text-body text-neutral-700 mt-2">{body}</p>}
        {links.length > 0 && (
          <div class="mt-4 flex flex-wrap gap-2">
            {links.map(link => (
              <Button text={link.text} href={link.href} style={link.style} size="sm" />
            ))}
          </div>
        )}
      </div>
      {image && (
        <div class="overflow-hidden">
          <img src={image} alt={imageAlt} class={imageClasses} />
        </div>
      )}
    </>
  ) : (
    <!-- Text Below (default) and Horizontal Layouts -->
    <>
      {image && (
        <div class={`overflow-hidden ${isHorizontal ? 'md:w-1/2' : ''}`}>
          <img src={image} alt={imageAlt} class={imageClasses} />
        </div>
      )}
      <div class={`p-6 ${isHorizontal ? 'md:w-1/2 flex flex-col justify-center' : ''}`}>
        <h3 class="text-heading-3 font-heading font-semibold text-primary">{heading}</h3>
        {subHeading && <p class="text-sm text-neutral-500 mt-1">{subHeading}</p>}
        {body && <p class="text-body text-neutral-700 mt-2">{body}</p>}
        {links.length > 0 && (
          <div class="mt-4 flex flex-wrap gap-2">
            {links.map(link => (
              <Button text={link.text} href={link.href} style={link.style} size="sm" />
            ))}
          </div>
        )}
      </div>
    </>
  )}
</article>
```

### CMS Wrapper (src/components/cms/Card.astro)

```astro
---
import CardDesign from '../../design/components/Card.astro';
import { mapCardContent } from '../../lib/cms/mappers/card';

interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;
const props = mapCardContent(content);
---

<CardDesign {...props} />
```

### Mapper (src/lib/cms/mappers/card.ts)

```typescript
import type { CardProps, LinkProps } from '../../../design/types';

export function mapCardContent(cmsContent: any): CardProps {
  return {
    heading: cmsContent.heading || cmsContent.title || '',
    subHeading: cmsContent.subHeading || cmsContent.subtitle || undefined,
    body: cmsContent.body?.html || cmsContent.body || cmsContent.description || undefined,
    image: cmsContent.image?.url || cmsContent.thumbnail?.url || undefined,
    imageAlt: cmsContent.image?.alt || cmsContent.heading || '',
    links: mapLinks(cmsContent.links || cmsContent.buttons || []),
    layout: cmsContent.displaySettings?.layout || 'text-below',
    hoverEffect: cmsContent.displaySettings?.hoverEffect || 'subtle',
  };
}

function mapLinks(cmsLinks: any[]): LinkProps[] {
  return cmsLinks.map(link => ({
    text: link.text || link.label || '',
    href: link.href || link.url || '#',
    style: link.style || 'primary',
    external: link.target === '_blank',
  }));
}
```

### Layout Visual Reference

**Text Below (default):**
```
┌─────────────────────┐
│      [Image]        │
├─────────────────────┤
│  Heading            │
│  Body text          │
│  [Button]           │
└─────────────────────┘
```

**Overlay (hover):**
```
┌─────────────────────┐
│  [Image with        │
│   gradient overlay] │
│                     │
│  Heading            │
│  [Button]           │
└─────────────────────┘
```

**Horizontal (textOnLeft):**
```
┌───────────────────────────────────┐
│  Heading       │    [Image]       │
│  Body text     │                  │
│  [Button]      │                  │
└───────────────────────────────────┘
```

## Tasks/Subtasks

### Task 1: Create Content Type Definition [AC 3.2.1]
- [ ] Create `src/cms/components/CardComponent/Card.opti-type.json`
- [ ] Define all properties: Heading, SubHeading, Body, DisplayAs, Asset, Links
- [ ] Set compositionBehaviors: ["sectionEnabled", "elementEnabled"]
- [ ] Push to CMS: `yarn type:push Card`

### Task 2: Create Style Definition [AC 3.2.2]
- [ ] Create `src/cms/components/CardComponent/DefaultCard.opti-style.json`
- [ ] Define cardStyle setting: elevated, outlined, flat
- [ ] Define hoverEffect setting: subtle, zoom, none
- [ ] Push to CMS: `yarn style:push DefaultCard`

### Task 3: Create GraphQL Fragments [AC 3.2.3]
- [ ] Create `src/cms/components/CardComponent/card.graphql`
- [ ] Create `src/cms/components/CardComponent/card.dam.graphql`
- [ ] Add Card to AllComponentsExceptGrid in `allComponents.graphql`
- [ ] Run codegen: `yarn codegen`

### Task 4: Create Design Component
- [ ] Create `src/design/components/Card.astro`
- [ ] Implement all 5 DisplayAs layouts
- [ ] Implement hover effects
- [ ] Apply rounded corners and shadow

### Task 5: Create CMS Component
- [ ] Create `src/cms/components/CardComponent/Card.astro`
- [ ] Map CMS DisplayAs enum to design layout prop
- [ ] Map display settings to cardStyle and hoverEffect
- [ ] Add `data-epi-block-id` for CMS editing

### Task 6: Add to Component Registry
- [ ] Import Card in `_Components.astro`
- [ ] Add Card case to switcher

### Task 7: Add to Design Gallery
- [ ] Add all 5 layout variants to `/design` page
- [ ] Show all hover effects

### Task 8: Validation
- [ ] Test component renders in Visual Builder
- [ ] Test all 5 DisplayAs layouts
- [ ] Test cardStyle and hoverEffect display settings
- [ ] Test mobile responsiveness
- [ ] Test in Grid component Items array

## Dev Notes

### Architecture Context
- Card is the most versatile component
- Used in Grid Items for feature grids
- DisplayAs property controls layout variant directly
- Display settings control styling (cardStyle, hoverEffect)

### CLI Sync Workflow
```bash
# 1. Create files
# 2. Push to CMS
yarn type:push Card
yarn style:push DefaultCard
# 3. Wait 10-15 seconds for Graph sync
# 4. Generate types
yarn codegen
```

### Testing Approach
- Visual testing of all 5 layouts
- Test hover effects on desktop
- Test mobile collapse for horizontal layouts
- Test within Grid component

## Dependencies

- **Blocked by**: Story 2.2 (Visual Builder Compositions), Story 3.7 (Button component)
- **Blocks**: Story 4.1-4.4 (All pages use cards)
- **Can parallel with**: Most other Epic 3 components

## Definition of Done

- [ ] `Card.opti-type.json` created and pushed to CMS
- [ ] `DefaultCard.opti-style.json` created and pushed to CMS
- [ ] `card.graphql` and `card.dam.graphql` fragments created
- [ ] Card added to `allComponents.graphql`
- [ ] `src/cms/components/CardComponent/Card.astro` created
- [ ] `src/design/components/Card.astro` created with all layouts
- [ ] Card added to `_Components.astro` registry
- [ ] Five DisplayAs variants work correctly
- [ ] Display settings (cardStyle, hoverEffect) apply correctly
- [ ] Horizontal layouts collapse to vertical on mobile
- [ ] Card works within Grid Items array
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
- src/cms/components/CardComponent/Card.astro
- src/cms/components/CardComponent/Card.opti-type.json
- src/cms/components/CardComponent/DefaultCard.opti-style.json
- src/cms/components/CardComponent/card.graphql
- src/cms/components/CardComponent/card.dam.graphql
- src/design/components/Card.astro

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Updated story to specify CMS content type, style definition, and Visual Builder integration | Winston (Architect) |
