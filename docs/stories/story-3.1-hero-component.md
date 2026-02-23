---
id: story-3.1
epic: 3
title: Hero Component
status: draft
priority: critical
points: 8
assignee: ''
tags: [component, hero, cms-integration, design-first]
created: 2025-12-11
---

# Story 3.1: Hero Component

## User Story

As a **content editor**,
I want **a full-width hero section with flexible backgrounds and text options**,
So that **I can create impactful above-the-fold experiences**.

## Requirements Covered

- **FR10**: Hero supports image/video backgrounds, configurable height, text placement, overlay tint
- **UX**: Section 8.4 (Hero Section pattern)
- **ADR**: ADR-004 (Component Registry), ADR-011 (Content Type Definitions), ADR-013 (GraphQL Fragments)

## CMS Content Type Properties

Based on the Visual Builder CMS Integration Guide and Prism Homepage design (ADR-014), Hero uses these properties:

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Heading` | `string` | Main heading | Yes |
| `SubHeading` | `string` | Subtitle | Yes |
| `Body` | `string` (html) | Rich text content | Yes |
| `Image` | `contentReference` | Background image | Yes |
| `Video` | `contentReference` | Background video | Yes |
| `Links` | `array` (link) | CTA buttons with style variants | Yes |

**Note:** The Homepage Hero uses a side-by-side layout (Hero + Image in columns) rather than background media. Stats (like "50M+ customers") are handled by a separate Stats component placed below Hero in the same column via Visual Builder.

## Acceptance Criteria

### AC 3.1.1: Content Type Definition

**Given** the Hero component folder
**When** the content type is defined
**Then** `Hero.opti-type.json` contains all required properties
**And** `compositionBehaviors` includes `["sectionEnabled", "elementEnabled"]`
**And** properties match the CMS schema from the integration guide

### AC 3.1.2: Style Definition

**Given** the Hero component folder
**When** the style is defined
**Then** `DefaultHero.opti-style.json` defines display template settings
**And** settings include `height`, `textPlacement`, `overlayTint`
**And** `contentType` is set to `"Hero"`

### AC 3.1.3: GraphQL Fragments

**Given** the Hero component folder
**When** fragments are defined
**Then** `hero.graphql` contains the base fragment
**And** `hero.dam.graphql` contains the DAM-enriched fragment
**And** both include `Body { html }` for rich text
**And** fragments are added to `allComponents.graphql`

### AC 3.1.4: CMS Component Rendering

**Given** Hero content from the CMS via Visual Builder
**When** the Hero component renders in a Column
**Then** `_Components.astro` routes to `Hero.astro`
**And** the hero displays with data from GraphQL fragment
**And** `data-epi-block-id` attribute is set for CMS editing

### AC 3.1.5: Display Settings Applied

**Given** Hero with display settings
**When** the Hero renders
**Then** height is applied (small: 50vh, medium: 70vh, large: 90vh)
**And** text placement is applied (left, center, right)
**And** overlay tint is applied (0-100 mapped to opacity)

### AC 3.1.6: Background Media

**Given** Hero with Image or Video
**When** the Hero renders
**Then** video takes priority over image if both are set
**And** video autoplays muted and loops
**And** image uses object-cover for responsive sizing
**And** gradient fallback when no media provided

### AC 3.1.7: CTA Links

**Given** Hero with Links array
**When** the Hero renders
**Then** links render as buttons with their specified style class
**And** supported styles: `btn-dark`, `btn-outline-dark`, `btn-prism`
**And** link targets are respected (_blank for external)

### AC 3.1.8: Mobile Responsive

**Given** a mobile viewport
**When** the Hero renders
**Then** heading reduces to 48px (from 64px desktop)
**And** CTA buttons stack vertically
**And** content remains readable with proper spacing

### AC 3.1.9: Design Preview

**Given** the design preview route
**When** navigating to `/design`
**Then** Hero variants display with hardcoded demo props
**And** all height and placement combinations are visible
**And** design can be reviewed without CMS connection

## Technical Notes

### File Structure

```
src/cms/components/HeroComponent/
├── Hero.astro              # CMS component (renders from GraphQL)
├── Hero.opti-type.json     # Content type definition
├── DefaultHero.opti-style.json  # Style definition
├── hero.graphql            # Base GraphQL fragment
└── hero.dam.graphql        # DAM-enriched fragment

src/design/components/
└── Hero.astro              # Pure design component
```

### Content Type Definition

```json
// src/cms/components/HeroComponent/Hero.opti-type.json
{
    "key": "Hero",
    "displayName": "Hero",
    "description": "Full-width hero section with background media and CTAs",
    "baseType": "component",
    "sortOrder": 10,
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
        "Image": {
            "type": "contentReference",
            "displayName": "Background Image",
            "allowedTypes": ["Image"],
            "group": "Media",
            "sortOrder": 40
        },
        "Video": {
            "type": "contentReference",
            "displayName": "Background Video",
            "allowedTypes": ["Video"],
            "group": "Media",
            "sortOrder": 50
        },
        "Links": {
            "type": "array",
            "displayName": "CTA Links",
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

### Style Definition

```json
// src/cms/components/HeroComponent/DefaultHero.opti-style.json
{
    "key": "DefaultHero",
    "displayName": "Hero - Default",
    "contentType": "Hero",
    "isDefault": true,
    "settings": {
        "height": {
            "displayName": "Height",
            "editor": "DropDown",
            "sortOrder": 10,
            "choices": {
                "small": { "displayName": "Small (50vh)", "sortOrder": 10 },
                "medium": { "displayName": "Medium (70vh)", "sortOrder": 20 },
                "large": { "displayName": "Large (90vh)", "sortOrder": 30 }
            }
        },
        "textPlacement": {
            "displayName": "Text Placement",
            "editor": "DropDown",
            "sortOrder": 20,
            "choices": {
                "left": { "displayName": "Left", "sortOrder": 10 },
                "center": { "displayName": "Center", "sortOrder": 20 },
                "right": { "displayName": "Right", "sortOrder": 30 }
            }
        },
        "overlayTint": {
            "displayName": "Overlay Tint",
            "editor": "DropDown",
            "sortOrder": 30,
            "choices": {
                "0": { "displayName": "None (0%)", "sortOrder": 10 },
                "25": { "displayName": "Light (25%)", "sortOrder": 20 },
                "50": { "displayName": "Medium (50%)", "sortOrder": 30 },
                "75": { "displayName": "Dark (75%)", "sortOrder": 40 }
            }
        }
    }
}
```

### GraphQL Fragments

```graphql
# src/cms/components/HeroComponent/hero.graphql
fragment Hero on Hero {
    Heading
    SubHeading
    Body {
        html
    }
    Image {
        ...ContentUrl
    }
    Video {
        ...ContentUrl
    }
    Links {
        ...LinkUrl
    }
}
```

```graphql
# src/cms/components/HeroComponent/hero.dam.graphql
fragment Hero on Hero {
    Heading
    SubHeading
    Body {
        html
    }
    Image {
        ...ContentUrl
        ...ContentReferenceItem
    }
    Video {
        ...ContentUrl
        ...ContentReferenceItem
    }
    Links {
        ...LinkUrl
    }
}
```

### CMS Component

```astro
<!-- src/cms/components/HeroComponent/Hero.astro -->
---
import type {
    HeroFragment,
    DisplaySettingsFragment,
} from '../../../../__generated/sdk';
import type { ContentPayload } from '../../../graphql/shared/ContentPayload';
import { isEditContext } from '../../shared/utils';
import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';

const isCmsEdit = isEditContext(Astro.url);

export interface Props {
    key: string;
    component: HeroFragment;
    displaySettings: DisplaySettingsFragment[];
    displayTemplateKey: string;
    contentPayload: ContentPayload;
}

const { key, component: data, displaySettings, contentPayload } = Astro.props;
const settings = getDictionaryFromDisplaySettings(displaySettings);

// Map display settings to styles
const height = settings['height'] || 'medium';
const textPlacement = settings['textPlacement'] || 'center';
const overlayTint = parseInt(settings['overlayTint'] || '50', 10);

const heightClasses: Record<string, string> = {
    small: 'min-h-[50vh]',
    medium: 'min-h-[70vh]',
    large: 'min-h-[90vh]',
};

const placementClasses: Record<string, string> = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
};

const backgroundImage = data.Image?.url?.default;
const backgroundVideo = data.Video?.url?.default;
---

<section
    class={`relative overflow-hidden ${heightClasses[height]} flex`}
    data-epi-block-id={isCmsEdit && key || undefined}
>
    <!-- Background -->
    {backgroundVideo ? (
        <video
            class="absolute inset-0 w-full h-full object-cover"
            autoplay
            muted
            loop
            playsinline
        >
            <source src={backgroundVideo} type="video/mp4" />
        </video>
    ) : backgroundImage ? (
        <img
            src={backgroundImage}
            alt=""
            class="absolute inset-0 w-full h-full object-cover"
            loading="eager"
        />
    ) : (
        <div class="absolute inset-0 bg-gradient-to-br from-primary to-primary-focus"></div>
    )}

    <!-- Overlay -->
    <div
        class="absolute inset-0 bg-black"
        style={`opacity: ${overlayTint / 100}`}
    ></div>

    <!-- Content -->
    <div class={`relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center ${placementClasses[textPlacement]}`}>
        <div class="max-w-3xl">
            {data.Heading && (
                <h1 class="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight">
                    {data.Heading}
                </h1>
            )}

            {data.SubHeading && (
                <p class="mt-4 text-xl md:text-2xl text-white/90 font-medium">
                    {data.SubHeading}
                </p>
            )}

            {data.Body?.html && (
                <div class="mt-6 text-lg text-white/80 max-w-2xl" set:html={data.Body.html}></div>
            )}

            {data.Links && data.Links.length > 0 && (
                <div class="mt-8 flex flex-col sm:flex-row gap-4">
                    {data.Links.map((link, index) => (
                        <a
                            href={link?.url?.default || '#'}
                            target={link?.target || undefined}
                            class={`btn ${index === 0 ? 'btn-secondary' : 'btn-outline btn-secondary'}`}
                        >
                            {link?.text}
                        </a>
                    ))}
                </div>
            )}
        </div>
    </div>
</section>
```

### Design Component

```astro
<!-- src/design/components/Hero.astro -->
---
import type { HeroProps } from '../types';

export interface Props extends HeroProps {}

const {
    heading,
    subHeading,
    body,
    backgroundImage,
    backgroundVideo,
    links = [],
    height = 'medium',
    textPlacement = 'center',
    overlayOpacity = 50,
} = Astro.props;

const heightClasses: Record<string, string> = {
    small: 'min-h-[50vh]',
    medium: 'min-h-[70vh]',
    large: 'min-h-[90vh]',
};

const placementClasses: Record<string, string> = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
};
---

<section class={`relative overflow-hidden ${heightClasses[height]} flex`}>
    <!-- Background -->
    {backgroundVideo ? (
        <video
            class="absolute inset-0 w-full h-full object-cover"
            autoplay
            muted
            loop
            playsinline
        >
            <source src={backgroundVideo} type="video/mp4" />
        </video>
    ) : backgroundImage ? (
        <img
            src={backgroundImage}
            alt=""
            class="absolute inset-0 w-full h-full object-cover"
            loading="eager"
        />
    ) : (
        <div class="absolute inset-0 bg-gradient-to-br from-primary to-primary-focus"></div>
    )}

    <!-- Overlay -->
    <div
        class="absolute inset-0 bg-black"
        style={`opacity: ${overlayOpacity / 100}`}
    ></div>

    <!-- Content -->
    <div class={`relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center ${placementClasses[textPlacement]}`}>
        <div class="max-w-3xl">
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight">
                {heading}
            </h1>

            {subHeading && (
                <p class="mt-4 text-xl md:text-2xl text-white/90 font-medium">
                    {subHeading}
                </p>
            )}

            {body && (
                <div class="mt-6 text-lg text-white/80 max-w-2xl" set:html={body}></div>
            )}

            {links.length > 0 && (
                <div class="mt-8 flex flex-col sm:flex-row gap-4">
                    {links.map((link, index) => (
                        <a
                            href={link.href}
                            target={link.external ? '_blank' : undefined}
                            class={`btn ${index === 0 ? 'btn-secondary' : 'btn-outline btn-secondary'}`}
                        >
                            {link.text}
                        </a>
                    ))}
                </div>
            )}
        </div>
    </div>
</section>
```

## Tasks/Subtasks

### Task 1: Create Component Folder Structure
- [ ] Create `src/cms/components/HeroComponent/` directory
- [ ] Ensure `src/design/components/` exists

### Task 2: Create Content Type Definition [AC 3.1.1]
- [ ] Create `Hero.opti-type.json`
- [ ] Define all properties (Heading, SubHeading, Body, Image, Video, Links)
- [ ] Set `compositionBehaviors: ["sectionEnabled", "elementEnabled"]`
- [ ] Set property groups and sort orders

### Task 3: Create Style Definition [AC 3.1.2]
- [ ] Create `DefaultHero.opti-style.json`
- [ ] Define height settings (small, medium, large)
- [ ] Define textPlacement settings (left, center, right)
- [ ] Define overlayTint settings (0, 25, 50, 75)

### Task 4: Create GraphQL Fragments [AC 3.1.3]
- [ ] Create `hero.graphql` with base fragment
- [ ] Create `hero.dam.graphql` with DAM metadata
- [ ] Add `...Hero` to `AllComponentsExceptGrid` in `allComponents.graphql`
- [ ] Ensure `Body { html }` is included

### Task 5: Push to CMS and Generate Types
- [ ] Run `yarn type:push Hero`
- [ ] Run `yarn style:push DefaultHero`
- [ ] Wait 10-15 seconds for Graph sync
- [ ] Run `yarn codegen`
- [ ] Verify `HeroFragment` type exists in `__generated/sdk.ts`

### Task 6: Create CMS Component [AC 3.1.4, AC 3.1.5]
- [ ] Create `Hero.astro` in CMS component folder
- [ ] Import and use `HeroFragment` type
- [ ] Map display settings to style classes
- [ ] Add `data-epi-block-id` for CMS editing

### Task 7: Implement Background Media [AC 3.1.6]
- [ ] Video takes priority if both set
- [ ] Video: autoplay, muted, loop, playsinline
- [ ] Image: object-cover, loading="eager"
- [ ] Gradient fallback

### Task 8: Implement CTA Links [AC 3.1.7]
- [ ] Map Links array to buttons
- [ ] Support style property: `btn-dark`, `btn-outline-dark`, `btn-prism`
- [ ] Default to `btn-dark` if style not specified
- [ ] Respect link targets

### Task 9: Mobile Responsive [AC 3.1.8]
- [ ] Heading: text-4xl md:text-5xl lg:text-6xl
- [ ] Button stack: flex-col sm:flex-row
- [ ] Verify spacing on mobile

### Task 10: Create Design Component [AC 3.1.9]
- [ ] Create `src/design/components/Hero.astro`
- [ ] Accept simple props (not GraphQL types)
- [ ] Match CMS component visual output

### Task 11: Add to Component Registry
- [ ] Add Hero case to `_Components.astro` switcher
- [ ] Verify routing works with `__typename === 'Hero'`

### Task 12: Add to Design Gallery
- [ ] Update `/design` page with Hero variants
- [ ] Show height variations
- [ ] Show text placement variations
- [ ] Use hardcoded demo props

### Task 13: Validation
- [ ] Run `yarn codegen` - no errors
- [ ] Run `npm run build` - builds successfully
- [ ] Test in Visual Builder (when CMS available)
- [ ] Test all display setting combinations
- [ ] Test mobile responsiveness

## Dev Notes

### Architecture Context
- Hero is the first component integrated with Visual Builder
- Establishes pattern for all subsequent components
- Design component enables iteration without CMS
- CMS component consumes GraphQL fragment types

### Component Creation Workflow
1. Create `.opti-type.json` and `.opti-style.json`
2. Create GraphQL fragments (`.graphql` + `.dam.graphql`)
3. Add to `allComponents.graphql`
4. Push to CMS: `yarn type:push Hero && yarn style:push DefaultHero`
5. Wait 10-15 seconds for Graph sync
6. Generate types: `yarn codegen`
7. Create Astro component using generated types
8. Add to `_Components.astro` registry

### Testing Approach
- Visual testing in design gallery first
- Test CMS integration once Visual Builder is connected
- Verify all display settings map correctly
- Test responsive behavior

## Dependencies

- **Blocked by**: Story 2.2 (Visual Builder Compositions - provides _Components.astro)
- **Blocks**: Story 4.1 (Homepage needs Hero)
- **Can parallel with**: Other Epic 3 components (once pattern established)

## Definition of Done

- [ ] `Hero.opti-type.json` created with all properties
- [ ] `DefaultHero.opti-style.json` created with display settings
- [ ] `hero.graphql` and `hero.dam.graphql` created
- [ ] Fragments added to `allComponents.graphql`
- [ ] Content type and style pushed to CMS
- [ ] `yarn codegen` generates `HeroFragment` type
- [ ] CMS component renders with GraphQL data
- [ ] Design component renders with simple props
- [ ] All display settings work (height, textPlacement, overlayTint)
- [ ] Video and image backgrounds work
- [ ] CTA links render correctly
- [ ] Mobile responsive
- [ ] Added to `_Components.astro` registry
- [ ] Displayed in `/design` gallery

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
| 2025-12-11 | Updated story to align with Visual Builder CMS Integration Guide | Winston (Architect) |
| 2025-12-11 | Updated CTA button styles to match Prism design (btn-dark, btn-outline-dark, btn-prism) | Winston (Architect) |
| 2025-12-11 | Removed Stats property - now handled by separate Stats component (Story 3.12) | Winston (Architect) |
