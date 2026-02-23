---
id: story-3.3
epic: 3
title: Grid Component
status: draft
priority: high
points: 3
assignee: ''
tags: [component, grid, cms, visual-builder]
created: 2025-12-11
---

# Story 3.3: Grid Component

## User Story

As a **content editor**,
I want **multi-column grid layouts that can contain nested components**,
So that **I can arrange Cards and other content in visually appealing ways**.

## Requirements Covered

- **FR12**: Grid supports nested components (Cards) with responsive layouts
- **ADR-004**: Component Registry Pattern (recursive rendering)
- **ADR-011**: Content Type Definitions

## CMS Content Type Definition

### Grid.opti-type.json

```json
{
    "key": "Grid",
    "displayName": "Grid",
    "description": "Container grid for nested components like Cards",
    "baseType": "component",
    "sortOrder": 30,
    "compositionBehaviors": ["sectionEnabled"],
    "properties": {
        "RichText": {
            "type": "string",
            "format": "html",
            "displayName": "Header Content",
            "localized": true,
            "group": "Content",
            "sortOrder": 10
        },
        "Items": {
            "type": "array",
            "displayName": "Grid Items",
            "localized": true,
            "group": "Content",
            "sortOrder": 20,
            "items": {
                "type": "content",
                "allowedTypes": ["Card", "Image", "Text"]
            }
        }
    }
}
```

### DefaultGrid.opti-style.json

```json
{
    "key": "DefaultGrid",
    "displayName": "Grid - Default",
    "contentType": "Grid",
    "isDefault": true,
    "settings": {
        "columns": {
            "displayName": "Columns",
            "editor": "DropDown",
            "sortOrder": 10,
            "choices": {
                "2": { "displayName": "2 Columns", "sortOrder": 10 },
                "3": { "displayName": "3 Columns", "sortOrder": 20 },
                "4": { "displayName": "4 Columns", "sortOrder": 30 }
            }
        },
        "gap": {
            "displayName": "Gap Size",
            "editor": "DropDown",
            "sortOrder": 20,
            "choices": {
                "small": { "displayName": "Small", "sortOrder": 10 },
                "medium": { "displayName": "Medium", "sortOrder": 20 },
                "large": { "displayName": "Large", "sortOrder": 30 }
            }
        }
    }
}
```

## CMS Property Reference

| Property | Type | Description | Required |
|----------|------|-------------|----------|
| `RichText` | `string` (html) | Header content above grid | No |
| `Items` | `array` (content) | Nested components (Cards, etc.) | Yes |

**Display Settings:**
- `columns`: `2`, `3` (default), `4`
- `gap`: `small`, `medium` (default), `large`

**Note:** Grid is the primary container for Card arrays on Homepage features section. Items can be any component type (typically Cards).

## Acceptance Criteria

### AC 3.3.1: Content Type Definition

**Given** the Grid component needs to be created
**When** `Grid.opti-type.json` is pushed to CMS
**Then** the content type appears in Visual Builder
**And** RichText and Items properties are editable

### AC 3.3.2: Style Definition

**Given** the Grid component
**When** `DefaultGrid.opti-style.json` is pushed to CMS
**Then** editors can select column count (2, 3, 4)
**And** editors can select gap size

### AC 3.3.3: GraphQL Fragment

**Given** the Grid content type exists
**When** querying for Grid data
**Then** `grid.graphql` fragment returns Items with nested component fragments

### AC 3.3.4: Nested Component Rendering

**Given** Grid Items contain Card components
**When** the Grid renders
**Then** each Card is rendered via the `_Components.astro` switcher

### AC 3.3.5: Column Layout

**Given** display setting `columns` is set
**When** the Grid renders on desktop
**Then** Items display in that many columns

### AC 3.3.6: Gap Sizes

**Given** display setting `gap` is set
**When** the Grid renders
**Then** `small` = 16px, `medium` = 24px, `large` = 32px

### AC 3.3.7: Mobile Responsive

**Given** a mobile viewport
**When** the Grid renders
**Then** Items stack in a single column

## Technical Notes

### File Structure

```
src/cms/components/GridComponent/
├── Grid.astro              # CMS component
├── Grid.opti-type.json     # Content type definition
├── DefaultGrid.opti-style.json  # Style definition
├── grid.graphql            # Base GraphQL fragment
└── grid.dam.graphql        # DAM-enriched fragment
```

### GraphQL Fragment (grid.graphql)

**IMPORTANT:** Grid requires special handling because it recursively renders components.

```graphql
fragment Grid on Grid {
    RichText {
        html
    }
    Items {
        ...AllComponentsExceptGrid
    }
}
```

**Note:** Grid fragment uses `AllComponentsExceptGrid` to avoid circular dependencies. Grid is added separately in `AllComponents`.

### CMS Component (src/cms/components/GridComponent/Grid.astro)

```astro
---
import type { ContentPayload } from '../../../graphql/shared/ContentPayload';
import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';
import Components from '../_Components.astro';

export interface Props {
    data: any;
    contentPayload: ContentPayload;
}

const { data, contentPayload } = Astro.props;
const dictionary = getDictionaryFromDisplaySettings(data.displaySettings);

const columns = dictionary['columns'] || '3';
const gap = dictionary['gap'] || 'medium';

// Column classes based on count
const columnClasses: Record<string, string> = {
    '2': 'grid-cols-1 md:grid-cols-2',
    '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    '4': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
};

// Gap classes
const gapClasses: Record<string, string> = {
    small: 'gap-4',
    medium: 'gap-6',
    large: 'gap-8',
};

const gridClasses = [
    'grid',
    columnClasses[columns] || columnClasses['3'],
    gapClasses[gap] || gapClasses.medium,
].join(' ');

const items = data.Items || [];
---

<div data-epi-block-id={data._metadata?.key}>
    {data.RichText?.html && (
        <div class="prose prose-neutral max-w-none mb-8" set:html={data.RichText.html} />
    )}

    <div class={gridClasses}>
        {items.map((item: any) => (
            <Components data={item} contentPayload={contentPayload} />
        ))}
    </div>
</div>
```

### allComponents.graphql Integration

```graphql
# Grid must be separate to avoid circular reference
fragment AllComponents on _IComponent {
    ...AllComponentsExceptGrid
    ...Grid
}

fragment AllComponentsExceptGrid on _IComponent {
    ...Text
    ...Button
    ...Card
    ...Hero
    ...Image
    ...Video
    ...Carousel
    ...Collapse
    ...CallToAction
    ...Paragraph
    ...Divider
    # DO NOT add Grid here - it's in AllComponents
}
```

### Design Component (src/design/components/Grid.astro)

```astro
---
import type { GridProps } from '../types';

const {
  items = [],
  columns = 3,
  gap = 'medium',
  variant = 'standard',
} = Astro.props as GridProps;

// Column classes based on count
const columnClasses: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
};

// Gap classes
const gapClasses: Record<string, string> = {
  small: 'gap-4',
  medium: 'gap-6',
  large: 'gap-8',
};

// Build grid classes
const gridClasses = [
  'grid',
  columnClasses[columns] || columnClasses[3],
  gapClasses[gap] || gapClasses.medium,
].join(' ');

// Bento variant special styling
const isBento = variant === 'bento';
---

<div class={gridClasses}>
  {items.map((item, index) => (
    <div class={isBento && index === 0 ? 'md:col-span-2 md:row-span-2' : ''}>
      <slot name={`item-${index}`}>
        {/* Default slot content if no named slot provided */}
        <div class="h-full">
          {item}
        </div>
      </slot>
    </div>
  ))}
  {/* Default slot for direct children */}
  <slot />
</div>

<style>
  /* Bento variant first item special sizing */
  .bento-first {
    @apply md:col-span-2 md:row-span-2;
  }
</style>
```

### CMS Wrapper (src/components/cms/Grid.astro)

```astro
---
import GridDesign from '../../design/components/Grid.astro';
import { getComponent } from '../../lib/cms/registry';

interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;

// Extract grid settings
const columns = content.displaySettings?.columns || content.columns || 3;
const gap = content.displaySettings?.gap || content.gap || 'medium';
const variant = content.displaySettings?.variant || content.variant || 'standard';

// Get child items (could be cards, images, etc.)
const items = content.items || content.children || content.nodes || [];
---

<GridDesign columns={columns} gap={gap} variant={variant} items={items}>
  {items.map(async (item: any, index: number) => {
    const contentType = item._metadata?.types?.[0];
    const Component = getComponent(contentType);

    if (Component) {
      return (
        <div slot={`item-${index}`}>
          <Component content={item} locale={locale} />
        </div>
      );
    }

    return (
      <div slot={`item-${index}`} class="p-4 bg-base-200 rounded">
        Unknown: {contentType}
      </div>
    );
  })}
</GridDesign>
```

### Responsive Behavior Table

| Screen Size | 1 Col | 2 Col | 3 Col | 4 Col | 6 Col |
|-------------|-------|-------|-------|-------|-------|
| Mobile (<640px) | 1 | 1 | 1 | 1 | 2 |
| Tablet (640-1024px) | 1 | 2 | 2 | 2 | 3 |
| Desktop (>1024px) | 1 | 2 | 3 | 4 | 6 |

### Bento Layout Visual

Standard 3-column:
```
┌───┬───┬───┐
│ 1 │ 2 │ 3 │
├───┼───┼───┤
│ 4 │ 5 │ 6 │
└───┴───┴───┘
```

Bento variant:
```
┌───────┬───┐
│       │ 2 │
│   1   ├───┤
│       │ 3 │
├───┬───┼───┤
│ 4 │ 5 │ 6 │
└───┴───┴───┘
```

## Tasks/Subtasks

### Task 1: Create Content Type Definition [AC 3.3.1]
- [ ] Create `src/cms/components/GridComponent/Grid.opti-type.json`
- [ ] Define properties: RichText, Items
- [ ] Set compositionBehaviors: ["sectionEnabled"]
- [ ] Push to CMS: `yarn type:push Grid`

### Task 2: Create Style Definition [AC 3.3.2]
- [ ] Create `src/cms/components/GridComponent/DefaultGrid.opti-style.json`
- [ ] Define columns setting: 2, 3, 4
- [ ] Define gap setting: small, medium, large
- [ ] Push to CMS: `yarn style:push DefaultGrid`

### Task 3: Create GraphQL Fragments [AC 3.3.3]
- [ ] Create `src/cms/components/GridComponent/grid.graphql`
- [ ] Create `src/cms/components/GridComponent/grid.dam.graphql`
- [ ] Use `AllComponentsExceptGrid` for Items (avoid circular ref)
- [ ] Add Grid separately in `AllComponents` fragment
- [ ] Run codegen: `yarn codegen`

### Task 4: Create CMS Component [AC 3.3.4]
- [ ] Create `src/cms/components/GridComponent/Grid.astro`
- [ ] Render Items via `_Components.astro` switcher
- [ ] Map display settings to columns and gap classes
- [ ] Add `data-epi-block-id` for CMS editing

### Task 5: Add to Component Registry
- [ ] Import Grid in `_Components.astro`
- [ ] Add Grid case to switcher

### Task 6: Create Design Component
- [ ] Create `src/design/components/Grid.astro`
- [ ] Implement column classes (2, 3, 4)
- [ ] Implement gap classes (small, medium, large)
- [ ] Mobile responsive (single column)

### Task 7: Add to Design Gallery
- [ ] Add all column variants to `/design` page
- [ ] Show Grid with Card items

### Task 8: Validation
- [ ] Test component renders in Visual Builder
- [ ] Test nested Card rendering
- [ ] Test columns display setting
- [ ] Test gap display setting
- [ ] Test mobile responsiveness

## Dev Notes

### Architecture Context
- Grid is the primary container for Card arrays
- Used in Homepage features section with 4 Cards
- Items array can contain any component (typically Cards)
- Recursive rendering via `_Components.astro`

### GraphQL Circular Reference Prevention
Grid must be handled separately in `allComponents.graphql`:
```graphql
fragment AllComponents on _IComponent {
    ...AllComponentsExceptGrid
    ...Grid
}
```

### CLI Sync Workflow
```bash
yarn type:push Grid
yarn style:push DefaultGrid
# Wait 10-15 seconds
yarn codegen
```

### Responsive Breakpoints
| Columns | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| 2 | 1 | 2 | 2 |
| 3 | 1 | 2 | 3 |
| 4 | 1 | 2 | 4 |

### Testing Approach
- Test all column/gap combinations
- Test nested Card rendering
- Test child component rendering via switcher

## Dependencies

- **Blocked by**: Story 2.2 (Visual Builder Compositions), Story 3.2 (Card for nested content)
- **Blocks**: Story 4.1-4.4 (Pages use grids)
- **Can parallel with**: Other Epic 3 components

## Definition of Done

- [ ] `Grid.opti-type.json` created and pushed to CMS
- [ ] `DefaultGrid.opti-style.json` created and pushed to CMS
- [ ] `grid.graphql` fragment created with Items using AllComponentsExceptGrid
- [ ] Grid added to `AllComponents` fragment (separate from AllComponentsExceptGrid)
- [ ] `src/cms/components/GridComponent/Grid.astro` created
- [ ] `src/design/components/Grid.astro` created
- [ ] Grid added to `_Components.astro` registry
- [ ] Columns display setting works (2, 3, 4)
- [ ] Gap display setting works (small, medium, large)
- [ ] Mobile responsive - single column
- [ ] Nested Cards render correctly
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
- src/cms/components/GridComponent/Grid.astro
- src/cms/components/GridComponent/Grid.opti-type.json
- src/cms/components/GridComponent/DefaultGrid.opti-style.json
- src/cms/components/GridComponent/grid.graphql
- src/cms/components/GridComponent/grid.dam.graphql
- src/design/components/Grid.astro

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Updated story to specify CMS content type, style definition, and Visual Builder integration | Winston (Architect) |
