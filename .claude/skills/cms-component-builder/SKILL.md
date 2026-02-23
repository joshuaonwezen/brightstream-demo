---
name: cms-component-builder
description: Build Optimizely CMS components for Astro v5. Use when creating/modifying components, pages, experiences, or working with GraphQL fragments, .types.ts, or content type definitions (project)
---

# CMS Component Builder

Build production-ready Optimizely CMS components with proper GraphQL integration, daisyUI styling, and TypeScript type safety.

## When to Use This Skill

**ALWAYS use this skill when the user asks to:**
- Create a new component, page, or experience (e.g., "create a testimonial component", "add a new page type")
- Create or modify `.types.ts` files (content type + display template definitions)
- Create or modify GraphQL fragments (`.graphql` files)
- Add components to `allComponents.graphql` or similar aggregation files
- Debug component rendering issues
- Fix GraphQL type errors related to components
- Push/sync content types or styles to the CMS
- Understand how the component system works

## Critical Instructions

**YOU MUST FOLLOW THESE STEPS IN ORDER:**

1. **READ THE GUIDES FIRST** - This skill includes comprehensive guides that YOU MUST reference:
   - `CONTENTTYPE-GUIDE.md` - For understanding content type properties and patterns
   - `STYLE-GUIDE.md` - For understanding display template settings
   - `GRAPHQL-PATTERNS.md` - For creating `.graphql` files

2. **EXAMINE EXISTING COMPONENTS** - Always look at similar existing components as examples before creating new ones. Check `src/cms/components/` for patterns.

3. **CREATE ALL REQUIRED FILES** - A complete component needs **3 files minimum**:
   - `.astro` - Component template with TypeScript
   - `.types.ts` - Content type + display template using `@optimizely/cms-sdk`
   - `.graphql` - GraphQL fragment

4. **INTEGRATE PROPERLY** - After creating files:
   - Add fragment to `src/cms/components/allComponents.graphql`
   - Push to CMS: `npm run cms:push`
   - Wait 10-15 seconds for Optimizely Graph sync
   - Generate types: `npm run codegen`

## Quick Start Example

Creating a new "Testimonial" component:

```bash
# 1. Create component directory
mkdir -p src/cms/components/TestimonialComponent

# 2. Create required files
src/cms/components/TestimonialComponent/
├── Testimonial.astro              # Component template
├── Testimonial.types.ts           # Content type + display template (SDK)
└── testimonial.graphql            # GraphQL fragment
```

## Required Files Explained

Every component needs **at least 3 files**:

### 1. `.astro` - Component Template

**IMPORTANT**: Always follow the pattern from existing components like `Button.astro`

```typescript
---
import type {
    TestimonialFragment,
    DisplaySettingsFragment,
} from '../../../../__generated/sdk';
import type { ContentPayload } from '../../../graphql/shared/ContentPayload';
import { isEditContext } from '../../shared/utils.ts';

const isCmsEdit = isEditContext(Astro.url);

export interface Props {
    key: string;
    data: TestimonialFragment;
    displaySettings: DisplaySettingsFragment[];
    displayTemplateKey: string;
    contentPayload: ContentPayload;
}

const { key, data, displaySettings, displayTemplateKey, contentPayload } = Astro.props as Props;

// Your styling logic here - reference STYLE-GUIDE.md
const componentClass = 'component-testimonial';
---

<div data-epi-block-id={isCmsEdit && key || undefined} class={componentClass}>
    <div class="card bg-base-100 shadow-xl">
        <div class="card-body">
            <p class="text-lg italic" set:html={data.Quote?.html}></p>
            <div class="card-actions justify-end">
                <p class="font-bold">{data.Author}</p>
            </div>
        </div>
    </div>
</div>
```

**Key Points:**
- Import types from `__generated/sdk` (NOT from `@/graphql/__generated/graphql`)
- Include ALL required props: `key`, `data`, `displaySettings`, `displayTemplateKey`, `contentPayload`
- Use `data-epi-block-id` for CMS editing context
- Use `set:html` for rich text fields
- Add a component class for CSS targeting

### 2. `.types.ts` - Content Type + Display Template

**This project uses the programmatic SDK approach** with `@optimizely/cms-sdk`:

```typescript
import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const TestimonialContentType = contentType({
  key: 'Testimonial',
  displayName: 'Testimonial',
  description: 'Customer testimonial with quote and author',
  baseType: '_component',
  sortOrder: 110,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Quote: {
      type: 'richText',
      displayName: 'Quote',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
    },
    Author: {
      type: 'string',
      format: 'shortString',
      displayName: 'Author Name',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 20,
    },
    AuthorImage: {
      type: 'contentReference',
      displayName: 'Author Photo',
      allowedTypes: ['_image'],
      group: 'content',
      sortOrder: 30,
    },
  },
});

export const DefaultTestimonialTemplate = displayTemplate({
  key: 'DefaultTestimonial',
  displayName: 'Testimonial - Default',
  contentType: 'Testimonial',
  isDefault: true,
  settings: {
    layout: {
      displayName: 'Layout',
      editor: 'select',
      sortOrder: 10,
      choices: {
        card: { displayName: 'Card Style', sortOrder: 10 },
        quote: { displayName: 'Large Quote', sortOrder: 20 },
      },
    },
  },
});
```

**Key SDK Patterns:**
- Use `baseType: '_component'` (underscore prefix for base types)
- Use `editor: 'select'` (not `'DropDown'`) for dropdowns
- Use lowercase property group keys: `'content'`, `'settings'`
- Use `type: 'richText'` for HTML content (not `format: 'html'`)
- Use `type: 'link'` for links (not `type: 'component', contentType: 'link'`)
- Reference other content types directly in arrays: `allowedTypes: [OtherContentType]`

See `CONTENTTYPE-GUIDE.md` and `STYLE-GUIDE.md` for property types and patterns.

## ⚠️ CRITICAL: CMS SDK Validation Rules

**The Optimizely CMS SDK enforces strict validation rules. Violations will cause `cms:push` to fail.**

### Content Type Property Restrictions

**`elementEnabled` behavior restriction:**
Content types with `compositionBehaviors: ['elementEnabled']` **CANNOT** have array properties containing nested content types (contentReference or component). This is because Visual Builder manages child elements through compositions, not content properties.

```typescript
// ❌ WRONG - Will fail: "Items property not allowed when content type has ElementEnabled"
export const CarouselContentType = contentType({
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Items: {
      type: 'array',
      items: { type: 'component', contentType: 'Card' }, // NOT ALLOWED
    },
  },
});

// ❌ ALSO WRONG - contentReference arrays also not allowed
export const StatsContentType = contentType({
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Items: {
      type: 'array',
      items: { type: 'contentReference', allowedTypes: ['StatItem'] }, // NOT ALLOWED
    },
  },
});
```

**Allowed array types with `elementEnabled`:**
- `type: 'link'` arrays (LinkCollection) - OK
- `type: 'string'` arrays - OK
- `type: 'contentReference'` arrays - **NOT ALLOWED**
- `type: 'component'` arrays - **NOT ALLOWED**

### Pattern: Inline Properties for Repeating Content

When you need a fixed number of repeating items in an `elementEnabled` component, use **inline properties** instead of arrays:

```typescript
// ✅ CORRECT - Use inline properties for fixed repeating content
export const StatsContentType = contentType({
  key: 'Stats',
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Heading: { type: 'string', group: 'content', sortOrder: 10 },
    // Stat 1
    Stat1Value: { type: 'string', displayName: 'Stat 1 - Value', group: 'content', sortOrder: 20 },
    Stat1Label: { type: 'string', displayName: 'Stat 1 - Label', group: 'content', sortOrder: 21 },
    // Stat 2
    Stat2Value: { type: 'string', displayName: 'Stat 2 - Value', group: 'content', sortOrder: 30 },
    Stat2Label: { type: 'string', displayName: 'Stat 2 - Label', group: 'content', sortOrder: 31 },
    // ... up to desired max
  },
});
```

**In the component template**, build an array from the inline properties:

```typescript
// Build items array from inline properties
const items: Array<{ value: string; label: string }> = [];
if (element?.Stat1Value || element?.Stat1Label) {
  items.push({ value: element.Stat1Value || '', label: element.Stat1Label || '' });
}
if (element?.Stat2Value || element?.Stat2Label) {
  items.push({ value: element.Stat2Value || '', label: element.Stat2Label || '' });
}
// ... continue for all stat properties
```

This pattern works well for:
- Stats components (up to 4-6 items typically)
- Feature lists with fixed maximum
- Social links
- Any repeating content where the maximum count is known

For truly dynamic/unlimited repeating content, consider:
1. Using non-`elementEnabled` content types (standard Optimizely content types)
2. Using Visual Builder compositions where child components are added via the editor

### Array of Content References (Correct Syntax)

When defining array properties that reference other content types, you MUST use the `items` object:

```typescript
// ❌ WRONG - These formats will cause errors
Items: {
  type: 'contentReference',
  format: 'contentReferenceList',        // Wrong: can't use format like this
  allowedTypes: ['StatItem'],
}

Items: {
  type: 'array',
  itemType: 'contentReference',          // Wrong: itemType not recognized
  format: 'contentReferenceList',
  allowedTypes: ['StatItem'],
}

// ✅ CORRECT - Use nested items object
Items: {
  type: 'array',
  displayName: 'Items',
  group: 'content',
  items: {
    type: 'contentReference',
    allowedTypes: ['StatItem'],
  },
}
```

The `items` object defines the schema for each element in the array.

### Display Template Choice Key Rules

**Choice keys in display template settings must follow these rules:**

1. **Minimum 2 characters** - Single-character keys are not allowed
2. **Must start with a letter** - Cannot start with numbers
3. **Alphanumeric and underscore only** - No hyphens, colons, or special characters

```typescript
// ❌ WRONG - Will fail validation
settings: {
  columns: {
    choices: {
      '1': { displayName: '1 Column' },        // Too short, starts with number
      '2': { displayName: '2 Columns' },       // Too short, starts with number
    },
  },
  layout: {
    choices: {
      'text-below': { displayName: 'Text Below' },  // Contains hyphen
      'text-above': { displayName: 'Text Above' },  // Contains hyphen
    },
  },
  aspectRatio: {
    choices: {
      '16:9': { displayName: 'Widescreen' },   // Starts with number, contains colon
      '4:3': { displayName: 'Standard' },      // Starts with number, contains colon
    },
  },
  overlayTint: {
    choices: {
      '0': { displayName: 'None' },            // Too short, starts with number
      '25': { displayName: 'Light' },          // Starts with number
    },
  },
  variant: {
    choices: {
      'display-1': { displayName: 'Display 1' },   // Contains hyphen
      'body-lg': { displayName: 'Body Large' },    // Contains hyphen
    },
  },
}

// ✅ CORRECT - Valid choice keys
settings: {
  columns: {
    choices: {
      col_1: { displayName: '1 Column' },      // Prefixed, uses underscore
      col_2: { displayName: '2 Columns' },
      col_3: { displayName: '3 Columns' },
    },
  },
  layout: {
    choices: {
      textBelow: { displayName: 'Text Below' },    // camelCase
      textAbove: { displayName: 'Text Above' },
      textLeft: { displayName: 'Text Left' },
    },
  },
  aspectRatio: {
    choices: {
      auto: { displayName: 'Auto' },
      ratio_16x9: { displayName: '16:9 (Widescreen)' },  // Prefixed with ratio_
      ratio_4x3: { displayName: '4:3 (Standard)' },
      ratio_1x1: { displayName: '1:1 (Square)' },
    },
  },
  overlayTint: {
    choices: {
      tint_0: { displayName: 'None (0%)' },    // Prefixed with tint_
      tint_25: { displayName: 'Light (25%)' },
      tint_50: { displayName: 'Medium (50%)' },
    },
  },
  variant: {
    choices: {
      display1: { displayName: 'Display 1' },      // No hyphen, camelCase
      display2: { displayName: 'Display 2' },
      heading1: { displayName: 'Heading 1' },
      bodyLg: { displayName: 'Body Large' },
      bodySm: { displayName: 'Body Small' },
    },
  },
}
```

**Key naming conventions:**
- Use **camelCase** for simple names: `textBelow`, `heading1`, `bodyLg`
- Use **prefix_value** pattern for numeric values: `col_1`, `tint_25`, `ratio_16x9`
- Use **snake_case** for compound values: `base_100`, `base_200`

### 3. `.graphql` + `.dam.graphql` - GraphQL Fragments

**ALWAYS create both versions.** See `GRAPHQL-PATTERNS.md` for complete details.

**Base (`testimonial.graphql`):**
```graphql
fragment Testimonial on Testimonial {
    Quote { html }
    Author
    AuthorTitle
    AuthorImage {
        ...ContentUrl
    }
}
```

**DAM (`testimonial.dam.graphql`):**
```graphql
fragment Testimonial on Testimonial {
    Quote { html }
    Author
    AuthorTitle
    AuthorImage {
        ...ContentUrl
        ...ContentReferenceItem
    }
}
```

## Component Integration

### 1. Add to allComponents.graphql

```graphql
fragment AllComponentsExceptGrid on _IComponent {
    ...Text
    ...Button
    ...Testimonial  # Add your component here
}
```

**Important:** Add to `AllComponentsExceptGrid`, NOT `AllComponents`

### 2. Sync to CMS & Generate Types

```bash
# Push all content types and display templates to CMS
npm run cms:push

# ⚠️ Wait ~10-15 seconds for Optimizely Graph to sync

# Then generate TypeScript types
npm run codegen
```

### 3. Verify Integration

Check `__generated/graphql.ts` for your component type.

## Component Locations

- **Components:** `src/cms/components/` - Reusable UI (Button, Card, Hero)
- **Pages:** `src/cms/pages/` - Page types (ArticlePage, LandingPage)
- **Experiences:** `src/cms/experiences/` - Experience templates
- **Compositions:** `src/cms/compositions/` - Layout elements (Row, Column)
- **Site Settings:** `src/cms/components/SiteSettingsComponent/` - Global configuration

## Site Settings (Global Configuration)

The `SiteSettings` content type provides **global configuration** that applies across the entire site. This pattern enables the codebase to scale across multiple brands or demo instances.

**Location in CMS:** Content Root → Settings → Site Settings

### SiteSettings Properties

| Property | Type | Purpose |
|----------|------|---------|
| `OptimizelyWebProjectId` | string | Web Experimentation project ID for client-side A/B testing |
| `OdpPublicKey` | string | ODP Tracker ID for customer data tracking |
| `HeaderNavigationLinks` | link[] | Main navigation links in header |

### Accessing Site Settings

Site settings are fetched in `Layout.astro` and passed to components:

```typescript
// src/layouts/Layout.astro
import { getOptimizelySdk } from '../graphql/getSdk';

const sdk = getOptimizelySdk();
const siteSettings = await sdk.getSiteSettings({ loc: 'en' });

// Access properties
const odpPublicKey = siteSettings?.OdpPublicKey;
const webProjectId = siteSettings?.OptimizelyWebProjectId;
```

### Multi-Brand Architecture

The Site Settings pattern enables:
- **Different Optimizely integrations per brand** - Each CMS instance can have its own ODP and Web Experimentation project
- **CMS-managed navigation** - No code changes needed to update header links
- **Demo flexibility** - Pre-sales can configure integrations without developer involvement

### Creating New Site Settings Properties

When adding global configuration:

1. **Add to content type** (`SiteSettings.types.ts`):
```typescript
NewSetting: {
  type: 'string',
  format: 'shortString',
  displayName: 'New Setting',
  description: 'Description for CMS editors',
  group: 'settings',
  sortOrder: 30,
},
```

2. **Add to GraphQL fragment** (`siteSettings.graphql`):
```graphql
fragment SiteSettings on SiteSettings {
  OptimizelyWebProjectId
  OdpPublicKey
  NewSetting  # Add here
  HeaderNavigationLinks { ...LinkCollection }
}
```

3. **Push and regenerate**:
```bash
npm run cms:push
# Wait 10-15 seconds
npm run codegen
```

4. **Use in Layout.astro** or pass to components as needed

## GraphQL Shared Fragments

Quick reference (full details in `GRAPHQL-PATTERNS.md`):

- `LinkUrl` - Links with url, title, target, text
- `ContentUrl` - Content reference URLs
- `LinkCollection` - Simple link arrays
- `ContentReferenceItem` - DAM metadata (`.dam.graphql` only)
- `DisplaySettings` - Display/styling settings
- `PageUrl` - Page metadata

**Rich text fields:** Always use `{ html }`:
```graphql
Body { html }
Description { html }
```

## Styling with daisyUI + TailwindCSS

**Prefer daisyUI components:**
```html
<button class="btn btn-primary btn-lg">
<div class="card card-compact">
<div class="hero min-h-screen">
```

**Use theme variables:**
```html
<div class="bg-base-100 text-base-content">
```

**Mobile-first responsive:**
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
```

## Complete Workflow (FOLLOW IN ORDER)

### Step 1: Research & Planning
1. **Ask the user for requirements**: What should this component do? What properties does it need?
2. **Find similar components**: Use `Glob` to find similar components in `src/cms/components/`
3. **Read example files**: Study at least one similar component to understand the patterns

### Step 2: Create Component Files

Create the component directory and all required files:

```bash
mkdir -p src/cms/components/ComponentNameComponent
cd src/cms/components/ComponentNameComponent
```

**Create these files in order:**

1. **`ComponentName.types.ts`** - Content type + display template definition
   - Reference `CONTENTTYPE-GUIDE.md` for content type structure
   - Reference `STYLE-GUIDE.md` for display template settings
   - Look at similar component's `.types.ts` as example
   - Set `baseType: '_component'` for components
   - Set `compositionBehaviors: ['elementEnabled']` for Visual Builder
   - Export both `ComponentNameContentType` and `DefaultComponentNameTemplate`
   - **Follow validation rules above for choice keys!**

2. **`componentName.graphql`** - GraphQL fragment
   - Reference `GRAPHQL-PATTERNS.md`
   - Fragment name must match component name (PascalCase)
   - Include all properties from content type
   - Use shared fragments: `...LinkUrl`, `...ContentUrl`, etc.

3. **`ComponentName.astro`** - Component template
   - Follow the pattern from existing components (see example above)
   - Import types from `__generated/sdk`
   - Include all required props
   - Handle display settings for styling
   - Use daisyUI classes for styling

### Step 3: Integrate with System

1. **Add to allComponents.graphql**
   ```graphql
   # src/cms/components/allComponents.graphql
   fragment AllComponentsExceptGrid on _IComponent {
       ...ExistingComponent
       ...YourNewComponent  # Add this line
   }
   ```

2. **Push to CMS**
   ```bash
   # Push all content types and display templates
   npm run cms:push

   # ⚠️ CRITICAL: Wait 10-15 seconds for Optimizely Graph to sync
   ```

3. **Generate TypeScript Types**
   ```bash
   # After waiting for Graph sync
   npm run codegen
   ```

### Step 4: Verify & Test

1. **Check generated types** in `__generated/sdk.ts`:
   - Look for `ComponentNameFragment` type
   - Verify all properties are present

2. **Check for TypeScript errors**:
   ```bash
   yarn tsc --noEmit
   ```

3. **Test in dev server**:
   ```bash
   yarn dev
   ```

4. **Verify in CMS**:
   - Component appears in CMS UI
   - All properties are editable
   - Style options work correctly

## Verification Checklist

**YOU MUST CHECK ALL OF THESE before completing:**

- ✓ **All 3 required files created**:
  - `ComponentName.astro` - Component template
  - `ComponentName.types.ts` - Content type + display template (SDK)
  - `componentName.graphql` - GraphQL fragment

- ✓ **Content type (in `.types.ts`) is valid**:
  - Has `key`, `displayName`, `baseType: '_component'`
  - All properties defined correctly
  - Uses correct property types
  - **No `Items` array with `elementEnabled`**

- ✓ **Display template (in `.types.ts`) is valid**:
  - Has `key`, `displayName`, `contentType`
  - `contentType` matches component key
  - Has `isDefault: true` for default template
  - **Choice keys follow validation rules** (no hyphens, no numbers at start, min 2 chars)

- ✓ **GraphQL fragment created**:
  - Fragment added to `allComponents.graphql` under `AllComponentsExceptGrid`
  - **Fragment spread added to `ElementData` in BOTH experience queries:**
    - `src/graphql/queries/getExperience.graphql` (for preview)
    - `src/graphql/queries/getExperienceByPath.graphql` (for published pages)

- ✓ **Runtime SDK updated (CRITICAL FOR PREVIEW)**:
  - **Add component to `src/graphql/getSdk.ts`** `COMPONENT_DATA_FRAGMENT`
  - Add `... on YourComponent { Field1, Field2, RichField { html }, ... }`
  - This is the ACTUAL query used at runtime - `.graphql` files are for codegen only!

- ✓ **Pushed to CMS successfully**:
  - `npm run cms:push` completed without errors
  - Waited 10-15 seconds for Graph sync

- ✓ **Types generated successfully**:
  - `npm run codegen` completed without errors
  - `ComponentNameFragment` type exists in `__generated/sdk.ts`

- ✓ **Component template (`.astro`) follows patterns**:
  - Imports from `__generated/sdk`
  - Has all required props
  - Uses `data-epi-block-id` for CMS editing
  - Uses daisyUI classes for styling
  - Handles display settings

- ✓ **No TypeScript errors**:
  - `npm run build` passes (or `npx tsc --noEmit`)

- ✓ **Component works in dev server**:
  - `npm run dev` runs without errors

- ✓ **Design verification (IMPORTANT)**:
  - Use the **cms-design-matcher** skill to verify visual output matches CMS configuration
  - Confirms display settings map to correct CSS classes
  - Catches styling mismatches before completion

- ✓ **Preview verification (CRITICAL)**:
  - Use the **page-preview-verification** skill if component doesn't render in preview
  - Verify component is in `getSdk.ts` `COMPONENT_DATA_FRAGMENT` (runtime queries!)
  - Component registered in `_Components.astro` with all naming conventions
  - **Restart dev server** after changes to `getSdk.ts`

## Resources

All guides are bundled with this skill for quick reference:

- **GraphQL Patterns:** See `GRAPHQL-PATTERNS.md` for:
  - Complete fragment syntax and structure
  - DAM vs non-DAM differences
  - Real-world examples from existing components
  - Shared fragment catalog
  - Integration patterns

- **Content Type Creation:** See `CONTENTTYPE-GUIDE.md` for:
  - Content type structure and syntax
  - Property definitions and types
  - Display settings configuration
  - Real-world examples

- **Style Creation:** See `STYLE-GUIDE.md` for:
  - Style definition structure
  - Display settings mapping to CSS classes
  - daisyUI and TailwindCSS patterns
  - Responsive variants

## Common Patterns

**Component with links:**
```graphql
Links {
    ...LinkCollection
}
```

**Component with images:**
```graphql
# Base
Image {
    ...ContentUrl
}

# DAM
Image {
    ...ContentUrl
    ...ContentReferenceItem
}
```

**Component with metadata:**
```graphql
_metadata {
    types
    displayName
}
```

## Common Issues & Troubleshooting

### Issue: GraphQL fragment not found after codegen
**Solution:**
1. Check that fragment is added to `allComponents.graphql`
2. Ensure you pushed to CMS: `yarn type:push ComponentName`
3. Wait 10-15 seconds for Optimizely Graph to sync
4. Run `yarn codegen` again

### Issue: TypeScript errors in .astro file
**Solution:**
1. Verify imports are from `__generated/sdk` not `@/graphql/__generated/graphql`
2. Check that all Props interface fields are present
3. Run `yarn codegen` to regenerate types
4. Check that fragment name matches component name exactly (case-sensitive)

### Issue: Component doesn't appear in CMS
**Solution:**
1. Verify `yarn type:push ComponentName` completed successfully
2. Check that `baseType` is set correctly in `.opti-type.json`
3. Check that `compositionBehaviors: ["elementEnabled"]` is set
4. Clear CMS cache and refresh

### Issue: Display settings not working
**Solution:**
1. Verify `yarn style:push StyleName` completed successfully
2. Check that `contentType` in `.opti-style.json` matches component `key`
3. Ensure `isDefault: true` is set for default style
4. Verify style mapping exists in component's styling helper file

### Issue: Rich text fields not rendering HTML
**Solution:**
1. Use `set:html={data.FieldName?.html}` instead of `{data.FieldName.html}`
2. Ensure GraphQL fragment requests `{ html }` for rich text fields

### Issue: Content references (images/videos) not loading
**Solution:**
1. Check GraphQL fragment includes `...ContentUrl`
2. For DAM assets, verify `.dam.graphql` includes `...ContentReferenceItem`
3. Check that `url?.default` or `url?.hierarchical` is used in template

## Pages and Experiences

This skill also handles Pages and Experiences, which follow the same patterns:

**Pages** (`src/cms/pages/`):
- Set `baseType: "Page"` instead of `"Component"`
- Include SEO settings and page admin settings
- Add to appropriate page aggregation file
- May include `mayContainTypes` for content areas

**Experiences** (`src/cms/experiences/`):
- Define experience templates
- Include composition structure
- Reference Row, Column, and Section compositions

## Using Svelte 5 for Interactive Components

This project uses **Svelte 5** (latest version with runes) for client-side interactivity. Svelte components are primarily used for admin/utility interfaces, NOT for CMS components.

### When to Use Svelte

**Use Svelte for:**
- Admin interfaces (like `/opti-admin` pages)
- Interactive forms and utilities
- Complex client-side state management
- Real-time features (SSE, WebSockets)

**DO NOT use Svelte for:**
- CMS components (use `.astro` instead)
- Content rendering from Optimizely
- SEO-critical content

### Svelte 5 Key Patterns

**State Management with Runes:**
```svelte
<script lang="ts">
    // Props using $props() rune
    interface Props {
        title: string;
        count?: number;
    }
    let { title, count = 0 }: Props = $props();

    // Reactive state using $state() rune
    let currentCount = $state(0);
    let isLoading = $state(false);

    // Derived state using $derived rune
    let doubleCount = $derived(currentCount * 2);

    // Side effects using $effect rune
    $effect(() => {
        console.log('Count changed:', currentCount);
    });

    // Functions
    function increment() {
        currentCount++;
    }
</script>

<div>
    <h1>{title}</h1>
    <p>Count: {currentCount}</p>
    <p>Double: {doubleCount}</p>
    <button onclick={increment}>Increment</button>
</div>
```

**Important Svelte 5 Changes:**
- Use `$props()` instead of `export let`
- Use `$state()` instead of `let` for reactive variables
- Use `$derived` instead of `$:` for computed values
- Use `$effect()` instead of `$:` for side effects
- Use `onclick={}` instead of `on:click={}`
- Use `bind:value={}` for two-way binding

### Example: Admin Component with TypeScript

See `src/pages/opti-admin/components/_CmsSync.svelte` for a complete example showing:
- TypeScript interfaces with Props
- State management with `$state()` and `$derived`
- Event handling with EventSource (SSE)
- Lifecycle with `onMount()`
- Conditional rendering with `{#if}`
- List rendering with `{#each}`

### Embedding Svelte in Astro

```astro
---
// MyPage.astro
import MyCoolComponent from './_components/MyCoolComponent.svelte';

const someData = { title: 'Hello', count: 5 };
---

<div>
    <MyCoolComponent client:load title={someData.title} count={someData.count} />
</div>
```

**Client Directives:**
- `client:load` - Load immediately on page load
- `client:idle` - Load when browser is idle
- `client:visible` - Load when component is visible
- `client:only="svelte"` - Only run on client, no SSR

---

**Remember:** Every component must be production-ready with:
- Complete integration into the system
- Proper TypeScript types
- Consistent daisyUI styling
- GraphQL fragment integrated into `allComponents.graphql`
- **All CMS SDK validation rules followed** (choice keys, elementEnabled restrictions)
- Comprehensive verification before completion
