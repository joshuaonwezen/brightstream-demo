---
name: visual-builder-compositions
description: Build Visual Builder compositions (Section, Row, Column) for Optimizely CMS experiences. Use when creating page templates, experiences, layout containers, or working with compositionGrids. Essential for understanding how Visual Builder structures content.
---

# Visual Builder Compositions

Build and understand Optimizely Visual Builder compositions - the layout system that enables drag-and-drop page building in the CMS.

## When to Use This Skill

**Use this skill when:**
- Creating or modifying Section, Row, or Column compositions
- Building Experience or BlankExperience templates
- Understanding the compositionGrids data structure
- Implementing display settings for layout control
- Debugging Visual Builder rendering issues
- Creating new page types that support Visual Builder

## Visual Builder Architecture

### Composition Hierarchy

```
Experience / Page
└── compositionGrids[]                    (array of grids)
    └── Section                           (full-width container)
        ├── displaySettings               (background, padding, etc.)
        └── grids[]                       (rows within section)
            └── Row                       (horizontal grouping)
                ├── displaySettings       (gap, alignment, mode)
                └── nodes[]               (columns/items)
                    └── Column            (vertical container)
                        ├── displaySettings (span, padding)
                        └── nodes[]       (components)
                            └── Component (actual content)
                                ├── component (data)
                                └── displaySettings
```

### Data Flow Example

```typescript
// Experience query returns this structure:
{
  compositionGrids: [
    {
      key: "section-1",
      displaySettings: [{ key: "background", value: "primary" }],
      grids: [
        {
          key: "row-1",
          displaySettings: [{ key: "columns", value: "3" }],
          nodes: [
            {
              key: "col-1",
              displaySettings: [{ key: "span", value: "4" }],
              nodes: [
                {
                  key: "hero-1",
                  component: { /* HeroFragment data */ },
                  displaySettings: [{ key: "height", value: "large" }]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```

## Section Composition

Sections are full-width containers that hold rows. They control page-level layout.

### Section Content Type

```json
{
  "key": "Section",
  "displayName": "Section",
  "description": "A full-width page section container",
  "baseType": "component",
  "compositionBehaviors": ["nodeEnabled"],
  "properties": {}
}
```

**Note:** Sections typically have no content properties - they're pure layout containers.

### Section Style Template

```json
{
  "key": "DefaultSection",
  "displayName": "Default Section",
  "contentType": "Section",
  "isDefault": true,
  "settings": [
    {
      "key": "background",
      "displayName": "Background",
      "type": "select",
      "choices": [
        { "displayName": "White", "value": "white" },
        { "displayName": "Light Gray", "value": "gray" },
        { "displayName": "Primary", "value": "primary" },
        { "displayName": "Dark", "value": "dark" }
      ],
      "defaultValue": "white"
    },
    {
      "key": "paddingY",
      "displayName": "Vertical Padding",
      "type": "select",
      "choices": [
        { "displayName": "None", "value": "none" },
        { "displayName": "Small", "value": "small" },
        { "displayName": "Medium", "value": "medium" },
        { "displayName": "Large", "value": "large" }
      ],
      "defaultValue": "medium"
    },
    {
      "key": "container",
      "displayName": "Container Width",
      "type": "select",
      "choices": [
        { "displayName": "Full Width", "value": "full" },
        { "displayName": "Contained", "value": "contained" },
        { "displayName": "Narrow", "value": "narrow" }
      ],
      "defaultValue": "contained"
    }
  ]
}
```

### Section Astro Component

```astro
---
import type { DisplaySettingsFragment } from '../../../../__generated/sdk';
import Row from '../RowComposition/Row.astro';
import { isEditContext } from '../../shared/utils.ts';

const isCmsEdit = isEditContext(Astro.url);

export interface Props {
    nodeKey: string;
    displaySettings: DisplaySettingsFragment[];
    grids: any[]; // Row data
    contentPayload: any;
}

const { nodeKey, displaySettings, grids, contentPayload } = Astro.props;

// Parse display settings
const settings = Object.fromEntries(
    displaySettings?.map(s => [s.key, s.value]) ?? []
);

// Background classes
const backgroundClasses = {
    white: 'bg-base-100',
    gray: 'bg-base-200',
    primary: 'bg-primary text-primary-content',
    dark: 'bg-neutral text-neutral-content',
}[settings.background as string] ?? 'bg-base-100';

// Padding classes
const paddingClasses = {
    none: 'py-0',
    small: 'py-8 md:py-12',
    medium: 'py-12 md:py-16 lg:py-20',
    large: 'py-16 md:py-24 lg:py-32',
}[settings.paddingY as string] ?? 'py-12 md:py-16 lg:py-20';

// Container classes
const containerClasses = {
    full: 'w-full',
    contained: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    narrow: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8',
}[settings.container as string] ?? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
---

<section
    data-epi-block-id={isCmsEdit ? nodeKey : undefined}
    class:list={['section', backgroundClasses, paddingClasses]}
>
    <div class={containerClasses}>
        {grids?.map((row) => (
            <Row
                nodeKey={row.key}
                displaySettings={row.displaySettings}
                nodes={row.nodes}
                contentPayload={contentPayload}
            />
        ))}
    </div>
</section>
```

## Row Composition

Rows are horizontal containers that hold columns. They control column layout and spacing.

### Row Content Type

```json
{
  "key": "Row",
  "displayName": "Row",
  "description": "A horizontal row container for columns",
  "baseType": "component",
  "compositionBehaviors": ["nodeEnabled"],
  "properties": {}
}
```

### Row Style Template

```json
{
  "key": "DefaultRow",
  "displayName": "Default Row",
  "contentType": "Row",
  "isDefault": true,
  "settings": [
    {
      "key": "columns",
      "displayName": "Column Layout",
      "type": "select",
      "choices": [
        { "displayName": "1 Column", "value": "1" },
        { "displayName": "2 Columns", "value": "2" },
        { "displayName": "3 Columns", "value": "3" },
        { "displayName": "4 Columns", "value": "4" },
        { "displayName": "6 Columns", "value": "6" }
      ],
      "defaultValue": "3"
    },
    {
      "key": "gap",
      "displayName": "Column Gap",
      "type": "select",
      "choices": [
        { "displayName": "None", "value": "none" },
        { "displayName": "Small", "value": "small" },
        { "displayName": "Medium", "value": "medium" },
        { "displayName": "Large", "value": "large" }
      ],
      "defaultValue": "medium"
    },
    {
      "key": "verticalAlign",
      "displayName": "Vertical Alignment",
      "type": "select",
      "choices": [
        { "displayName": "Top", "value": "start" },
        { "displayName": "Center", "value": "center" },
        { "displayName": "Bottom", "value": "end" },
        { "displayName": "Stretch", "value": "stretch" }
      ],
      "defaultValue": "stretch"
    },
    {
      "key": "mode",
      "displayName": "Display Mode",
      "type": "select",
      "choices": [
        { "displayName": "Grid", "value": "grid" },
        { "displayName": "Carousel", "value": "carousel" }
      ],
      "defaultValue": "grid"
    }
  ]
}
```

### Row Astro Component

```astro
---
import type { DisplaySettingsFragment } from '../../../../__generated/sdk';
import Column from '../ColumnComposition/Column.astro';
import RowCarousel from './_RowCarousel.svelte';
import { isEditContext } from '../../shared/utils.ts';

const isCmsEdit = isEditContext(Astro.url);

export interface Props {
    nodeKey: string;
    displaySettings: DisplaySettingsFragment[];
    nodes: any[]; // Column data
    contentPayload: any;
}

const { nodeKey, displaySettings, nodes, contentPayload } = Astro.props;

// Parse display settings
const settings = Object.fromEntries(
    displaySettings?.map(s => [s.key, s.value]) ?? []
);

const mode = settings.mode as string ?? 'grid';
const isCarousel = mode === 'carousel';

// Grid classes
const columnClasses = {
    '1': 'grid-cols-1',
    '2': 'grid-cols-1 md:grid-cols-2',
    '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    '4': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    '6': 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
}[settings.columns as string] ?? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

// Gap classes
const gapClasses = {
    none: 'gap-0',
    small: 'gap-4',
    medium: 'gap-6 lg:gap-8',
    large: 'gap-8 lg:gap-12',
}[settings.gap as string] ?? 'gap-6 lg:gap-8';

// Alignment classes
const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
}[settings.verticalAlign as string] ?? 'items-stretch';
---

{isCarousel && !isCmsEdit ? (
    <!-- Carousel mode: Use Svelte component for interactivity -->
    <RowCarousel
        client:visible
        nodeKey={nodeKey}
        nodes={nodes}
        contentPayload={contentPayload}
    />
) : (
    <!-- Grid mode: Static Astro rendering -->
    <div
        data-epi-block-id={isCmsEdit ? nodeKey : undefined}
        class:list={['row grid', columnClasses, gapClasses, alignClasses]}
    >
        {nodes?.map((column) => (
            <Column
                nodeKey={column.key}
                displaySettings={column.displaySettings}
                nodes={column.nodes}
                contentPayload={contentPayload}
            />
        ))}
    </div>
)}
```

## Column Composition

Columns are vertical containers that hold components. They control span width and internal layout.

### Column Content Type

```json
{
  "key": "Column",
  "displayName": "Column",
  "description": "A column container for components",
  "baseType": "component",
  "compositionBehaviors": ["nodeEnabled"],
  "properties": {}
}
```

### Column Style Template

```json
{
  "key": "DefaultColumn",
  "displayName": "Default Column",
  "contentType": "Column",
  "isDefault": true,
  "settings": [
    {
      "key": "span",
      "displayName": "Column Span",
      "type": "select",
      "choices": [
        { "displayName": "Auto", "value": "auto" },
        { "displayName": "1/12", "value": "1" },
        { "displayName": "2/12", "value": "2" },
        { "displayName": "3/12 (Quarter)", "value": "3" },
        { "displayName": "4/12 (Third)", "value": "4" },
        { "displayName": "6/12 (Half)", "value": "6" },
        { "displayName": "8/12 (Two-Thirds)", "value": "8" },
        { "displayName": "12/12 (Full)", "value": "12" }
      ],
      "defaultValue": "auto"
    },
    {
      "key": "padding",
      "displayName": "Internal Padding",
      "type": "select",
      "choices": [
        { "displayName": "None", "value": "none" },
        { "displayName": "Small", "value": "small" },
        { "displayName": "Medium", "value": "medium" }
      ],
      "defaultValue": "none"
    }
  ]
}
```

### Column Astro Component

```astro
---
import type { DisplaySettingsFragment } from '../../../../__generated/sdk';
import ComponentRenderer from '../../shared/ComponentRenderer.astro';
import { isEditContext } from '../../shared/utils.ts';

const isCmsEdit = isEditContext(Astro.url);

export interface Props {
    nodeKey: string;
    displaySettings: DisplaySettingsFragment[];
    nodes: any[]; // Component data
    contentPayload: any;
}

const { nodeKey, displaySettings, nodes, contentPayload } = Astro.props;

// Parse display settings
const settings = Object.fromEntries(
    displaySettings?.map(s => [s.key, s.value]) ?? []
);

// Span classes (for 12-column grid)
const spanClasses = {
    auto: '',
    '1': 'col-span-1',
    '2': 'col-span-2',
    '3': 'col-span-3',
    '4': 'col-span-4',
    '6': 'col-span-6',
    '8': 'col-span-8',
    '12': 'col-span-12',
}[settings.span as string] ?? '';

// Padding classes
const paddingClasses = {
    none: '',
    small: 'p-2',
    medium: 'p-4',
}[settings.padding as string] ?? '';
---

<div
    data-epi-block-id={isCmsEdit ? nodeKey : undefined}
    class:list={['column', spanClasses, paddingClasses]}
>
    {nodes?.map((node) => (
        <ComponentRenderer
            nodeKey={node.key}
            component={node.component}
            displaySettings={node.displaySettings}
            displayTemplateKey={node.displayTemplateKey}
            contentPayload={contentPayload}
        />
    ))}
</div>
```

## Component Renderer

The Component Renderer dynamically renders the correct component based on type.

### ComponentRenderer.astro

```astro
---
import type { DisplaySettingsFragment } from '../../../__generated/sdk';

// Import all components
import Hero from '../components/HeroComponent/Hero.astro';
import Card from '../components/CardComponent/Card.astro';
import Button from '../components/ButtonComponent/Button.astro';
import Text from '../components/TextComponent/Text.astro';
import Grid from '../components/GridComponent/Grid.astro';
// ... import all other components

// Component registry
const componentMap: Record<string, any> = {
    Hero,
    Card,
    Button,
    Text,
    Grid,
    // ... register all components
};

export interface Props {
    nodeKey: string;
    component: any;
    displaySettings: DisplaySettingsFragment[];
    displayTemplateKey: string;
    contentPayload: any;
}

const { nodeKey, component, displaySettings, displayTemplateKey, contentPayload } = Astro.props;

// Get component type from metadata
const types = component?._metadata?.types ?? [];
const componentType = types.find((t: string) => componentMap[t]);

// Get the component to render
const Component = componentType ? componentMap[componentType] : null;
---

{Component ? (
    <Component
        key={nodeKey}
        data={component}
        displaySettings={displaySettings}
        displayTemplateKey={displayTemplateKey}
        contentPayload={contentPayload}
    />
) : (
    import.meta.env.DEV && (
        <div class="p-4 bg-warning/20 border border-warning rounded">
            <p class="text-sm">Unknown component type: {types.join(', ')}</p>
        </div>
    )
)}
```

## Experience / Page Template

Experiences are the top-level containers that content editors work with.

### BlankExperience Content Type

```json
{
  "key": "BlankExperience",
  "displayName": "Blank Experience",
  "description": "A blank canvas for building pages with Visual Builder",
  "baseType": "experience",
  "properties": {
    "SeoSettings": {
      "type": "component",
      "displayName": "SEO Settings",
      "allowedTypes": ["PageSeoSettingsProperty"]
    },
    "PageAdminSettings": {
      "type": "component",
      "displayName": "Admin Settings",
      "allowedTypes": ["PageAdminSettingsProperty"]
    }
  }
}
```

### Experience Page Renderer

```astro
---
// [...page].astro - Catch-all route for CMS pages
import Layout from '@/layouts/Layout.astro';
import Section from '@/cms/compositions/SectionComposition/Section.astro';
import { getExperienceByPath } from '@/lib/cms/client';
import { isEditContext } from '@/cms/shared/utils';

const path = Astro.url.pathname;
const isPreview = Astro.url.searchParams.get('preview') === 'true';
const locale = Astro.url.searchParams.get('locale') ?? 'en';

// Fetch experience data
const experience = await getExperienceByPath(path, { locale, preview: isPreview });

if (!experience) {
    return Astro.redirect('/404');
}

const { compositionGrids, SeoSettings } = experience;

const contentPayload = {
    locale,
    isPreview,
    path,
};
---

<Layout
    title={SeoSettings?.Title ?? 'Mosaic Bank'}
    description={SeoSettings?.Description}
>
    {compositionGrids?.map((section) => (
        <Section
            nodeKey={section.key}
            displaySettings={section.displaySettings}
            grids={section.grids}
            contentPayload={contentPayload}
        />
    ))}
</Layout>
```

## GraphQL Queries for Experiences

### Experience Query Fragment

```graphql
fragment ExperienceContent on BlankExperience {
    _metadata {
        ...PageUrl
        displayName
        key
    }
    SeoSettings {
        ...PageSeoSettingsProperty
    }
    compositionGrids {
        key
        displaySettings {
            ...DisplaySettings
        }
        grids {
            key
            displaySettings {
                ...DisplaySettings
            }
            nodes {
                key
                displaySettings {
                    ...DisplaySettings
                }
                nodes {
                    key
                    displayTemplateKey
                    displaySettings {
                        ...DisplaySettings
                    }
                    component {
                        _metadata {
                            types
                        }
                        ...AllComponents
                    }
                }
            }
        }
    }
}
```

## Display Settings Processing

### Utility Functions

```typescript
// src/cms/shared/displaySettings.ts

import type { DisplaySettingsFragment } from '../../__generated/sdk';

/**
 * Convert display settings array to object
 */
export function parseDisplaySettings(
    settings: DisplaySettingsFragment[] | null | undefined
): Record<string, string> {
    if (!settings) return {};
    return Object.fromEntries(
        settings.map(s => [s.key, s.value])
    );
}

/**
 * Get a single display setting with default
 */
export function getDisplaySetting(
    settings: DisplaySettingsFragment[] | null | undefined,
    key: string,
    defaultValue: string = ''
): string {
    const parsed = parseDisplaySettings(settings);
    return parsed[key] ?? defaultValue;
}

/**
 * Build Tailwind classes from display settings mapping
 */
export function buildClasses(
    settings: Record<string, string>,
    mappings: Record<string, Record<string, string>>
): string {
    const classes: string[] = [];

    for (const [settingKey, classMap] of Object.entries(mappings)) {
        const value = settings[settingKey];
        if (value && classMap[value]) {
            classes.push(classMap[value]);
        }
    }

    return classes.join(' ');
}

// Example usage:
// const settings = parseDisplaySettings(displaySettings);
// const classes = buildClasses(settings, {
//     background: { white: 'bg-white', dark: 'bg-neutral' },
//     padding: { small: 'p-4', large: 'p-8' },
// });
```

## Common Patterns

### Bento Grid Layout

For complex layouts like Bento grids, use custom Row styles:

```json
{
  "key": "BentoRow",
  "displayName": "Bento Grid Row",
  "contentType": "Row",
  "isDefault": false,
  "settings": [
    {
      "key": "layout",
      "displayName": "Bento Layout",
      "type": "select",
      "choices": [
        { "displayName": "2x2 Feature", "value": "2x2-feature" },
        { "displayName": "1-2-1 Stack", "value": "1-2-1" },
        { "displayName": "Masonry", "value": "masonry" }
      ],
      "defaultValue": "2x2-feature"
    }
  ]
}
```

### Full-Bleed Section

```json
{
  "key": "FullBleedSection",
  "displayName": "Full Bleed Section",
  "contentType": "Section",
  "isDefault": false,
  "settings": [
    {
      "key": "container",
      "displayName": "Container",
      "type": "hidden",
      "defaultValue": "full"
    },
    {
      "key": "background",
      "displayName": "Background",
      "type": "select",
      "choices": [
        { "displayName": "Image", "value": "image" },
        { "displayName": "Video", "value": "video" },
        { "displayName": "Gradient", "value": "gradient" }
      ]
    }
  ]
}
```

## Debugging Tips

### Check Composition Structure

```astro
---
// Add to any composition component for debugging
const debugMode = import.meta.env.DEV && Astro.url.searchParams.get('debug') === 'true';
---

{debugMode && (
    <pre class="text-xs bg-base-200 p-2 rounded overflow-auto">
        {JSON.stringify({ nodeKey, displaySettings, grids: grids?.length }, null, 2)}
    </pre>
)}
```

### Visual Builder Not Rendering

1. Check `compositionBehaviors` includes `"nodeEnabled"` in content type
2. Verify style template `contentType` matches component `key`
3. Ensure GraphQL query includes all nested levels
4. Check `_metadata.types` is included for component resolution

## Related Skills

### content-api-manager
Use **content-api-manager** when you need to **modify** Visual Builder content via the CMA API:
- Update display settings (background, spacing, alignment)
- Change component properties (headings, text, images)
- Add/remove/reorder sections, rows, columns, or components
- Fix layout issues identified by cms-design-matcher

This skill (visual-builder-compositions) focuses on **understanding and rendering** the structure, while content-api-manager focuses on **writing changes** via the API.

### cms-design-matcher
Use **cms-design-matcher** to verify that CMS configuration matches visual output after making changes.

## Site Settings Integration

Visual Builder pages access **global configuration** via `SiteSettings`, which is fetched in `Layout.astro` and enables the codebase to scale across multiple brands or demo instances.

### How Site Settings Flow Through Visual Builder

```
Layout.astro (fetches SiteSettings)
├── Header.astro (receives headerLinks from SiteSettings)
├── OdpTracking.astro (receives OdpPublicKey from SiteSettings)
├── Web Experimentation script (receives OptimizelyWebProjectId)
└── <slot /> (Experience content)
    └── Section → Row → Column → Components
```

### Site Settings Properties

| Property | Purpose |
|----------|---------|
| `OptimizelyWebProjectId` | Web Experimentation project ID - enables client-side A/B testing |
| `OdpPublicKey` | ODP Tracker ID - enables customer tracking and identification |
| `HeaderNavigationLinks` | CMS-managed navigation - no code changes to update menus |

### Multi-Brand/Multi-Demo Architecture

The Site Settings pattern enables:
- **Brand-specific integrations** - Each CMS instance configures its own ODP and Web Experimentation
- **Demo flexibility** - Pre-sales can switch integration keys without code changes
- **Centralized configuration** - Global settings in one CMS location, not scattered in code

### CMS Preview Guard

Both ODP and Web Experimentation scripts are **disabled in CMS preview mode** to prevent:
- Tracking events during content editing
- Experiment variations interfering with Visual Builder preview

```astro
// Layout.astro pattern
{!isCmsPreview && optimizelyWebProjectId && (
  <script src={`https://cdn.optimizely.com/js/${optimizelyWebProjectId}.js`}></script>
)}

<OdpTracking
  odpPublicKey={siteSettings?.OdpPublicKey}
  isEnabled={!isCmsPreview}
/>
```

## File Structure

```
src/cms/
├── compositions/
│   ├── SectionComposition/
│   │   ├── Section.astro
│   │   ├── Section.opti-type.json
│   │   └── DefaultSection.opti-style.json
│   ├── RowComposition/
│   │   ├── Row.astro
│   │   ├── _RowCarousel.svelte
│   │   ├── Row.opti-type.json
│   │   └── DefaultRow.opti-style.json
│   └── ColumnComposition/
│       ├── Column.astro
│       ├── Column.opti-type.json
│       └── DefaultColumn.opti-style.json
├── components/
│   └── SiteSettingsComponent/   # Global configuration
│       ├── SiteSettings.types.ts
│       └── siteSettings.graphql
├── experiences/
│   ├── BlankExperience/
│   │   ├── BlankExperience.opti-type.json
│   │   └── blankExperience.graphql
│   └── LandingPage/
│       └── ...
└── shared/
    ├── ComponentRenderer.astro
    ├── displaySettings.ts
    └── utils.ts
```
