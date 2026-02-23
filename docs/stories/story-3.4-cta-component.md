---
id: story-3.4
epic: 3
title: CallToAction Component
status: draft
priority: high
points: 3
assignee: ''
tags: [component, cta, cms, visual-builder]
created: 2025-12-11
---

# Story 3.4: CallToAction Component

## User Story

As a **content editor**,
I want **conversion-focused sections with prominent buttons**,
So that **I can drive user actions effectively**.

## Requirements Covered

- **FR15**: CallToAction supports headline, body, multiple buttons, background options
- **UX**: Section 8.4 (Call to Action Section pattern)
- **ADR-004**: Component Registry Pattern
- **ADR-011**: Content Type Definitions

## CMS Content Type Definition

### CallToAction.opti-type.json

```json
{
    "key": "CallToAction",
    "displayName": "Call To Action",
    "description": "Conversion-focused section with headline, body, and CTA buttons",
    "baseType": "component",
    "sortOrder": 40,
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
        "Body": {
            "type": "string",
            "format": "html",
            "displayName": "Body",
            "localized": true,
            "group": "Content",
            "sortOrder": 20
        },
        "Links": {
            "type": "array",
            "displayName": "CTA Links",
            "localized": true,
            "group": "Content",
            "sortOrder": 30,
            "items": {
                "type": "component",
                "contentType": "link"
            }
        }
    }
}
```

### DefaultCallToAction.opti-style.json

```json
{
    "key": "DefaultCallToAction",
    "displayName": "Call To Action - Default",
    "contentType": "CallToAction",
    "isDefault": true,
    "settings": {
        "backgroundColor": {
            "displayName": "Background Color",
            "editor": "DropDown",
            "sortOrder": 10,
            "choices": {
                "base_100": { "displayName": "White", "sortOrder": 10 },
                "primary": { "displayName": "Primary (Navy)", "sortOrder": 20 },
                "secondary": { "displayName": "Secondary (Gold)", "sortOrder": 30 },
                "accent": { "displayName": "Accent (Teal)", "sortOrder": 40 }
            }
        },
        "textAlign": {
            "displayName": "Text Alignment",
            "editor": "DropDown",
            "sortOrder": 20,
            "choices": {
                "center": { "displayName": "Center", "sortOrder": 10 },
                "left": { "displayName": "Left", "sortOrder": 20 }
            }
        }
    }
}
```

## CMS Property Reference

| Property | Type | Description | Required |
|----------|------|-------------|----------|
| `Heading` | `string` | CTA heading | Yes |
| `Body` | `string` (html) | CTA body text | No |
| `Links` | `array` (link) | CTA buttons | No |

**Display Settings:**
- `backgroundColor`: `base_100`, `primary`, `secondary`, `accent`
- `textAlign`: `center` (default), `left`

## Acceptance Criteria

### AC 3.4.1: Content Type Definition

**Given** the CallToAction component needs to be created
**When** `CallToAction.opti-type.json` is pushed to CMS
**Then** the content type appears in Visual Builder
**And** Heading, Body, and Links properties are editable

### AC 3.4.2: Style Definition

**Given** the CallToAction component
**When** `DefaultCallToAction.opti-style.json` is pushed to CMS
**Then** editors can select Background Color
**And** editors can select Text Alignment

### AC 3.4.3: GraphQL Fragment

**Given** the CallToAction content type exists
**When** querying for CallToAction data
**Then** `calltoaction.graphql` fragment returns all properties

### AC 3.4.4: Background Colors

**Given** display setting `backgroundColor` is set
**When** the CallToAction renders
**Then** `base_100` shows white background
**And** `primary` shows navy background with white text
**And** `secondary` shows gold background with dark text
**And** `accent` shows teal background with dark text

### AC 3.4.5: Button Contrast

**Given** `backgroundColor` is `primary` (navy)
**When** the CallToAction renders
**Then** buttons use gold styling for proper contrast

### AC 3.4.6: Center Alignment

**Given** `textAlign` is `center` or not set
**When** the CallToAction renders
**Then** content is center-aligned

### AC 3.4.7: Mobile Responsive

**Given** a mobile viewport
**When** the CallToAction renders
**Then** padding reduces appropriately
**And** buttons stack vertically if multiple

## Technical Notes

### File Structure

```
src/cms/components/CallToActionComponent/
├── CallToAction.astro              # CMS component
├── CallToAction.opti-type.json     # Content type definition
├── DefaultCallToAction.opti-style.json  # Style definition
├── calltoaction.graphql            # Base GraphQL fragment
└── calltoaction.dam.graphql        # DAM-enriched fragment
```

### GraphQL Fragment (calltoaction.graphql)

```graphql
fragment CallToAction on CallToAction {
    Heading
    Body {
        html
    }
    Links {
        ...LinkUrl
    }
}
```

### CMS Component (src/cms/components/CallToActionComponent/CallToAction.astro)

```astro
---
import type { ContentPayload } from '../../../graphql/shared/ContentPayload';
import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';
import CallToActionDesign from '../../../design/components/CallToAction.astro';

export interface Props {
    data: any;
    contentPayload: ContentPayload;
}

const { data, contentPayload } = Astro.props;
const dictionary = getDictionaryFromDisplaySettings(data.displaySettings);

const props = {
    heading: data.Heading || '',
    body: data.Body?.html || undefined,
    links: (data.Links || []).map((link: any) => ({
        text: link.text || '',
        href: link.url?.default || '#',
        style: 'primary',
        external: link.target === '_blank',
    })),
    background: dictionary['backgroundColor'] || 'base_100',
    textAlign: dictionary['textAlign'] || 'center',
};
---

<CallToActionDesign {...props} data-epi-block-id={data._metadata?.key} />
```

### Design Component (src/design/components/CallToAction.astro)

```astro
---
import type { CallToActionProps } from '../types';
import Button from './Button.astro';

const {
  heading,
  body,
  links = [],
  background = 'default',
} = Astro.props as CallToActionProps;

// Background classes
const backgroundClasses: Record<string, string> = {
  default: 'bg-base-100 text-base-content',
  primary: 'bg-primary text-primary-content',
  secondary: 'bg-secondary text-secondary-content',
  accent: 'bg-accent text-accent-content',
};

// Button style based on background for contrast
const getButtonStyle = (linkStyle: string | undefined, bg: string) => {
  // On primary (navy) background, use gold buttons
  if (bg === 'primary' && (!linkStyle || linkStyle === 'primary')) {
    return 'secondary'; // Gold
  }
  // On secondary (gold) background, use navy buttons
  if (bg === 'secondary' && (!linkStyle || linkStyle === 'primary')) {
    return 'primary'; // Navy
  }
  return linkStyle || 'primary';
};

const bgClass = backgroundClasses[background] || backgroundClasses.default;
---

<section class={`py-16 md:py-24 ${bgClass}`}>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-heading-1 md:text-display-2 font-heading font-bold">
      {heading}
    </h2>

    {body && (
      <p class="mt-4 text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
        {body}
      </p>
    )}

    {links.length > 0 && (
      <div class="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        {links.map((link, index) => (
          <Button
            text={link.text}
            href={link.href}
            style={getButtonStyle(link.style, background)}
            size="lg"
            external={link.external}
          />
        ))}
      </div>
    )}
  </div>
</section>
```

### CMS Wrapper (src/components/cms/CallToAction.astro)

```astro
---
import CallToActionDesign from '../../design/components/CallToAction.astro';
import { mapCallToActionContent } from '../../lib/cms/mappers/cta';

interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;
const props = mapCallToActionContent(content);
---

<CallToActionDesign {...props} />
```

### Mapper (src/lib/cms/mappers/cta.ts)

```typescript
import type { CallToActionProps, LinkProps } from '../../../design/types';

export function mapCallToActionContent(cmsContent: any): CallToActionProps {
  return {
    heading: cmsContent.heading || cmsContent.title || '',
    body: cmsContent.body?.html || cmsContent.body || cmsContent.description || undefined,
    links: mapLinks(cmsContent.links || cmsContent.buttons || []),
    background: cmsContent.displaySettings?.background || cmsContent.background || 'default',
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

### Visual Reference

**Primary Background (Navy):**
```
┌─────────────────────────────────────────────────────────────┐
│  ████████████████████████████████████████████████████████   │
│  ██                                                    ██   │
│  ██    Open an Account Today                           ██   │
│  ██    Start your journey to financial freedom         ██   │
│  ██                                                    ██   │
│  ██    [Get Started - Gold]    [Learn More]            ██   │
│  ██                                                    ██   │
│  ████████████████████████████████████████████████████████   │
└─────────────────────────────────────────────────────────────┘
```

### Button Contrast Rules

| Background | Primary Button | Secondary Button |
|------------|---------------|------------------|
| Default (white) | Gold | Navy |
| Primary (navy) | Gold | Outline white |
| Secondary (gold) | Navy | Outline dark |
| Accent (teal) | Navy | Outline dark |

## Tasks/Subtasks

### Task 1: Create Content Type Definition [AC 3.4.1]
- [ ] Create `src/cms/components/CallToActionComponent/CallToAction.opti-type.json`
- [ ] Define properties: Heading, Body, Links
- [ ] Set compositionBehaviors: ["sectionEnabled", "elementEnabled"]
- [ ] Push to CMS: `yarn type:push CallToAction`

### Task 2: Create Style Definition [AC 3.4.2]
- [ ] Create `src/cms/components/CallToActionComponent/DefaultCallToAction.opti-style.json`
- [ ] Define backgroundColor setting: base_100, primary, secondary, accent
- [ ] Define textAlign setting: center, left
- [ ] Push to CMS: `yarn style:push DefaultCallToAction`

### Task 3: Create GraphQL Fragments [AC 3.4.3]
- [ ] Create `src/cms/components/CallToActionComponent/calltoaction.graphql`
- [ ] Create `src/cms/components/CallToActionComponent/calltoaction.dam.graphql`
- [ ] Add CallToAction to AllComponentsExceptGrid in `allComponents.graphql`
- [ ] Run codegen: `yarn codegen`

### Task 4: Create Design Component
- [ ] Create `src/design/components/CallToAction.astro`
- [ ] Implement all 4 background variants
- [ ] Implement button contrast logic
- [ ] Apply center alignment and padding

### Task 5: Create CMS Component
- [ ] Create `src/cms/components/CallToActionComponent/CallToAction.astro`
- [ ] Map display settings to backgroundColor and textAlign
- [ ] Add `data-epi-block-id` for CMS editing

### Task 6: Add to Component Registry
- [ ] Import CallToAction in `_Components.astro`
- [ ] Add CallToAction case to switcher

### Task 7: Add to Design Gallery
- [ ] Add all 4 background variants to `/design` page
- [ ] Show button contrast examples

### Task 8: Validation
- [ ] Test component renders in Visual Builder
- [ ] Test all 4 backgroundColor options
- [ ] Test button contrast on each background
- [ ] Test mobile responsiveness (button stacking)

## Dev Notes

### Architecture Context
- CTA sections drive conversion
- Used on Homepage and all pages as final section
- Background color sets tone (navy = trust, gold = action)
- Button contrast handled by design component

### Button Contrast Matrix
| Background | Primary Button | Outline Button |
|------------|---------------|----------------|
| base_100 (white) | Gold (#D4AF37) | Navy border |
| primary (navy) | Gold | White outline |
| secondary (gold) | Navy | Dark outline |
| accent (teal) | Navy | Dark outline |

### CLI Sync Workflow
```bash
yarn type:push CallToAction
yarn style:push DefaultCallToAction
# Wait 10-15 seconds
yarn codegen
```

### Testing Approach
- Test all background variants
- Verify button contrast meets WCAG 2.1 AA
- Test mobile button stacking

## Dependencies

- **Blocked by**: Story 2.2 (Visual Builder Compositions), Story 3.7 (Button component)
- **Blocks**: Story 4.1-4.4 (Pages use CTAs)
- **Can parallel with**: Other Epic 3 components

## Definition of Done

- [ ] `CallToAction.opti-type.json` created and pushed to CMS
- [ ] `DefaultCallToAction.opti-style.json` created and pushed to CMS
- [ ] `calltoaction.graphql` fragment created
- [ ] CallToAction added to `allComponents.graphql`
- [ ] `src/cms/components/CallToActionComponent/CallToAction.astro` created
- [ ] `src/design/components/CallToAction.astro` created
- [ ] CallToAction added to `_Components.astro` registry
- [ ] Four background options work correctly
- [ ] Button colors adjust for contrast on each background
- [ ] Content center-aligned (or left per setting)
- [ ] Multiple buttons supported
- [ ] Mobile responsive (padding, button stacking)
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
- src/cms/components/CallToActionComponent/CallToAction.astro
- src/cms/components/CallToActionComponent/CallToAction.opti-type.json
- src/cms/components/CallToActionComponent/DefaultCallToAction.opti-style.json
- src/cms/components/CallToActionComponent/calltoaction.graphql
- src/cms/components/CallToActionComponent/calltoaction.dam.graphql
- src/design/components/CallToAction.astro

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Updated story to specify CMS content type, style definition, and Visual Builder integration | Winston (Architect) |
