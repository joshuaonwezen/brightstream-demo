---
id: story-3.12
epic: 3
title: Stats Component
status: draft
priority: high
points: 3
assignee: ''
tags: [component, stats, cms, visual-builder]
created: 2025-12-11
---

# Story 3.12: Stats Component

## User Story

As a **content editor**,
I want **a reusable stats/metrics row component**,
So that **I can display key figures like customer counts, countries served, or pricing highlights anywhere on the site**.

## Requirements Covered

- **ADR-014**: Homepage Visual Builder Structure (stats below Hero)
- **ADR-004**: Component Registry Pattern
- **ADR-011**: Content Type Definitions

## CMS Content Type Properties

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Items` | `array` (StatItem) | Array of stat items | Yes |

**StatItem Properties:**

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Value` | `string` | The metric value (e.g., "50M+", "$0", "200+") | Yes |
| `Label` | `string` | Description label (e.g., "customers", "hidden fees") | Yes |

## Acceptance Criteria

### AC 3.12.1: Content Type Definition

**Given** the Stats component folder
**When** the content type is defined
**Then** `Stats.opti-type.json` contains Items array property
**And** `compositionBehaviors` includes `["elementEnabled"]`
**And** StatItem inline type has Value and Label properties

### AC 3.12.2: Rendering

**Given** Stats with Items array
**When** the Stats component renders
**Then** each stat displays value prominently (bold, larger text)
**And** label displays below value in muted text
**And** stats are horizontally arranged with consistent spacing

### AC 3.12.3: Responsive Layout

**Given** Stats on mobile viewport
**When** the component renders
**Then** stats remain horizontal but with reduced spacing
**And** text sizes adjust appropriately for mobile

### AC 3.12.4: Dark Section Support

**Given** Stats inside a dark section (sectionColor: "secondary")
**When** the component renders
**Then** value text is white
**And** label text is white/60 opacity

## Technical Notes

### File Structure

```
src/cms/components/StatsComponent/
├── Stats.astro              # CMS component
├── Stats.opti-type.json     # Content type definition
├── DefaultStats.opti-style.json  # Style definition
├── stats.graphql            # GraphQL fragment
└── stats.dam.graphql        # DAM-enriched fragment

src/design/components/
└── Stats.astro              # Pure design component (already exists)
```

### Content Type Definition

```json
// src/cms/components/StatsComponent/Stats.opti-type.json
{
    "key": "Stats",
    "displayName": "Stats",
    "description": "Horizontal row of key metrics and figures",
    "baseType": "component",
    "sortOrder": 55,
    "compositionBehaviors": ["elementEnabled"],
    "properties": {
        "Items": {
            "type": "array",
            "displayName": "Stat Items",
            "localized": true,
            "group": "Content",
            "sortOrder": 10,
            "minItems": 1,
            "maxItems": 6,
            "items": {
                "type": "object",
                "properties": {
                    "Value": {
                        "type": "string",
                        "format": "shortString",
                        "displayName": "Value",
                        "required": true
                    },
                    "Label": {
                        "type": "string",
                        "format": "shortString",
                        "displayName": "Label",
                        "required": true
                    }
                }
            }
        }
    }
}
```

### Style Definition

```json
// src/cms/components/StatsComponent/DefaultStats.opti-style.json
{
    "key": "DefaultStats",
    "displayName": "Stats - Default",
    "contentType": "Stats",
    "isDefault": true,
    "settings": {
        "alignment": {
            "displayName": "Alignment",
            "editor": "DropDown",
            "sortOrder": 10,
            "choices": {
                "left": { "displayName": "Left", "sortOrder": 10 },
                "center": { "displayName": "Center", "sortOrder": 20 }
            }
        },
        "size": {
            "displayName": "Size",
            "editor": "DropDown",
            "sortOrder": 20,
            "choices": {
                "default": { "displayName": "Default", "sortOrder": 10 },
                "large": { "displayName": "Large", "sortOrder": 20 }
            }
        }
    }
}
```

### GraphQL Fragment

```graphql
# src/cms/components/StatsComponent/stats.graphql
fragment Stats on Stats {
    Items {
        Value
        Label
    }
}
```

### Design Component (Already Exists)

The design component at `src/design/components/Stats.astro` should be verified to match:

```astro
<!-- src/design/components/Stats.astro -->
---
export interface StatItem {
  value: string;
  label: string;
}

export interface Props {
  items: StatItem[];
  alignment?: 'left' | 'center';
  size?: 'default' | 'large';
}

const { items, alignment = 'left', size = 'default' } = Astro.props;

const alignmentClasses = {
  left: 'justify-start',
  center: 'justify-center',
};

const sizeClasses = {
  default: 'text-2xl',
  large: 'text-3xl md:text-4xl',
};
---

<div class={`flex items-center gap-8 ${alignmentClasses[alignment]}`}>
  {items.map(stat => (
    <div>
      <div class={`font-bold text-shark ${sizeClasses[size]}`}>{stat.value}</div>
      <div class="text-shark/50 text-sm">{stat.label}</div>
    </div>
  ))}
</div>
```

### CMS Component

```astro
<!-- src/cms/components/StatsComponent/Stats.astro -->
---
import type { ContentPayload } from '../../../graphql/shared/ContentPayload';
import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';
import { isEditContext } from '../../shared/utils';

export interface Props {
    key: string;
    component: any;
    displaySettings: any[];
    contentPayload: ContentPayload;
}

const { key, component: data, displaySettings, contentPayload } = Astro.props;
const settings = getDictionaryFromDisplaySettings(displaySettings);
const isCmsEdit = isEditContext(Astro.url);

const alignment = settings['alignment'] || 'left';
const size = settings['size'] || 'default';

const items = (data.Items || []).map((item: any) => ({
    value: item.Value || '',
    label: item.Label || '',
}));

const alignmentClasses: Record<string, string> = {
    left: 'justify-start',
    center: 'justify-center',
};

const sizeClasses: Record<string, string> = {
    default: 'text-2xl',
    large: 'text-3xl md:text-4xl',
};
---

<div
    class={`flex items-center gap-8 ${alignmentClasses[alignment]}`}
    data-epi-block-id={isCmsEdit && key || undefined}
>
    {items.map((stat: { value: string; label: string }) => (
        <div>
            <div class={`font-bold ${sizeClasses[size]}`}>{stat.value}</div>
            <div class="opacity-50 text-sm">{stat.label}</div>
        </div>
    ))}
</div>
```

## Tasks/Subtasks

### Task 1: Create Component Folder Structure
- [ ] Create `src/cms/components/StatsComponent/` directory

### Task 2: Create Content Type Definition [AC 3.12.1]
- [ ] Create `Stats.opti-type.json`
- [ ] Define Items array with Value/Label properties
- [ ] Set `compositionBehaviors: ["elementEnabled"]`

### Task 3: Create Style Definition
- [ ] Create `DefaultStats.opti-style.json`
- [ ] Define alignment setting (left, center)
- [ ] Define size setting (default, large)

### Task 4: Create GraphQL Fragment
- [ ] Create `stats.graphql` with Items fragment
- [ ] Add `...Stats` to `AllComponentsExceptGrid` in `allComponents.graphql`

### Task 5: Push to CMS and Generate Types
- [ ] Run `yarn type:push Stats`
- [ ] Run `yarn style:push DefaultStats`
- [ ] Wait 10-15 seconds for Graph sync
- [ ] Run `yarn codegen`

### Task 6: Verify Design Component
- [ ] Verify `src/design/components/Stats.astro` exists
- [ ] Update if needed to match interface

### Task 7: Create CMS Component [AC 3.12.2, AC 3.12.3, AC 3.12.4]
- [ ] Create `Stats.astro` in CMS component folder
- [ ] Map Items array to stat items
- [ ] Apply alignment and size settings
- [ ] Add `data-epi-block-id` for CMS editing

### Task 8: Add to Component Registry
- [ ] Add Stats case to `_Components.astro` switcher

### Task 9: Add to Design Gallery
- [ ] Add Stats example to `/design` page
- [ ] Show homepage metrics example

### Task 10: Validation
- [ ] Test component renders in Visual Builder
- [ ] Test alignment settings work
- [ ] Test size settings work
- [ ] Test in dark section (text color inheritance)

## Dependencies

- **Blocked by**: Story 2.2 (Visual Builder Compositions)
- **Blocks**: Story 4.1 (Homepage - stats below Hero)
- **Can parallel with**: Other Epic 3 components

## Definition of Done

- [ ] `Stats.opti-type.json` created with Items array
- [ ] `DefaultStats.opti-style.json` created with display settings
- [ ] `stats.graphql` fragment created
- [ ] Stats added to `allComponents.graphql`
- [ ] Content type and style pushed to CMS
- [ ] CMS component renders Items correctly
- [ ] Design component matches specification
- [ ] Alignment and size settings work
- [ ] Text colors work in dark sections
- [ ] Added to `_Components.astro` registry
- [ ] Displayed in `/design` gallery

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Created Stats component story (separated from Hero) | Winston (Architect) |
