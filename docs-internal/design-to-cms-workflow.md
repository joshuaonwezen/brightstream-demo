# Design to CMS Implementation Workflow

A repeatable process for converting Brightstream HTML designs into Optimizely CMS Visual Builder pages using Claude Code.

## Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         DESIGN TO CMS WORKFLOW                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌────────┐│
│  │ 1.ANALYZE│───►│2.IMPLEMENT│───►│ 3.PUSH   │───►│4.POPULATE│───►│5.VERIFY││
│  │          │    │          │    │          │    │          │    │        ││
│  │ Read     │    │ Create   │    │ cms:push │    │ Content  │    │ Screen-││
│  │ design   │    │ component│    │ codegen  │    │ API      │    │ shots  ││
│  │ HTML     │    │ files    │    │          │    │          │    │        ││
│  └──────────┘    └──────────┘    └──────────┘    └──────────┘    └────┬───┘│
│                                                                        │    │
│                                              ┌────────────────────────┘    │
│                                              ▼                              │
│                                        ┌──────────┐                         │
│                                        │  PASS?   │                         │
│                                        └────┬─────┘                         │
│                                             │                               │
│                          ┌──────────────────┴──────────────────┐            │
│                          ▼                                      ▼            │
│                    ┌──────────┐                           ┌──────────┐      │
│                    │   YES    │                           │    NO    │      │
│                    │  Done!   │                           │ Fix & ──►│──────┘
│                    └──────────┘                           │ Re-verify│
│                                                           └──────────┘
└─────────────────────────────────────────────────────────────────────────────┘
```

## Technology Stack

| Technology | Purpose |
|------------|---------|
| **Claude Skills** | Domain expertise (design-to-component, cms-component-builder, etc.) |
| **Playwright** | Visual verification and screenshot comparison |
| **Optimizely CMS SDK** | Content type definitions and CMS push |
| **GraphQL Codegen** | Type generation from CMS schema |

## Prerequisites

Before starting any implementation:

```bash
# Ensure dev server is running
npm run dev

# Verify design files are accessible
# Open: https://localhost:4321/design/Brightstream-bank/index.html

# Verify CMS credentials in .env
# OPTIMIZELY_GRAPH_SINGLE_KEY=...
# OPTIMIZELY_GRAPH_APP_KEY=...
# OPTIMIZELY_GRAPH_SECRET=...
```

---

## Phase 1: Analyze Design

**Goal:** Understand what to build and how it fits into Visual Builder

### Step 1.1: Read the Design HTML

```
Read public/design/Brightstream-bank/index.html
```

Identify:
- Which section to implement
- HTML structure and nesting
- CSS classes and inline styles
- Interactive elements (hover, animations)

### Step 1.2: Extract CSS Values

From the `<style>` block, note exact values:

```css
/* Example from design */
.feature-card {
    padding: 3rem 2.5rem;        /* → p-[3rem] px-[2.5rem] */
    border-radius: 20px;         /* → rounded-[20px] */
    transition: all 0.5s;        /* → transition-all duration-500 */
}
```

### Step 1.3: Map to Visual Builder Hierarchy

Determine how the section maps to:

```
Section (displaySettings: background, padding, width)
└── Row (displaySettings: columns, gap, alignment)
    └── Column (displaySettings: span)
        └── Component (your component)
```

**Questions to answer:**
- What Section settings are needed? (dark background? full width?)
- How many columns in the Row?
- What component properties are needed? (Heading, Body, Image, Links?)
- What display settings should editors control? (variant, layout?)

---

## Phase 2: Implement Component

**Goal:** Create the component files with exact design fidelity

### Step 2.1: Create Component Files

Use the **design-to-component** skill to create:

```
src/cms/components/ComponentNameComponent/
├── ComponentName.astro       # Template
├── ComponentName.types.ts    # Content type + display template
└── componentName.graphql     # GraphQL fragment
```

### Step 2.2: Astro Template Pattern

```astro
---
/**
 * ComponentName - Implemented from design/Brightstream-bank/index.html
 * Section: [section class name]
 */
import type { ComponentNameFragment } from '../../../__generated/sdk';

interface Props {
  data: {
    component: ComponentNameFragment;
    displaySettings: { key: string; value: string }[];
    displayTemplateKey: string;
  };
}

const { data } = Astro.props;
const element = data?.component;

// Extract content
const heading = element?.Heading || '';
const body = element?.Body?.html || '';
const imageUrl = element?.Image?.url?.default || '';

// Extract display settings
const settings = Object.fromEntries(
  (data?.displaySettings || []).map(s => [s.key, s.value])
);
const variant = settings['variant'] || 'default';
---

<!-- HTML structure matches design exactly -->
<div class="component-name">
  {heading && <h2 class="text-[1.8rem] font-heading font-semibold">{heading}</h2>}
  {body && <div class="text-slate font-light leading-relaxed" set:html={body} />}
</div>

<style>
  /* Hover effects and pseudo-elements that require component styles */
  .component-name {
    @apply relative overflow-hidden p-[3rem] px-[2.5rem] rounded-[20px];
    @apply transition-all duration-500;
  }
  .component-name:hover {
    @apply -translate-y-2;
  }
</style>
```

### Step 2.3: Content Type Pattern

```typescript
// ComponentName.types.ts
import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const ComponentNameContentType = contentType({
  key: 'ComponentName',
  displayName: 'Component Name',
  baseType: '_component',
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Heading: { type: 'string', localized: true, group: 'content' },
    Body: { type: 'richText', localized: true, group: 'content' },
    Image: { type: 'contentReference', allowedTypes: ['_image'], group: 'content' },
    Links: { type: 'contentAreaItems', allowedTypes: ['Link'], group: 'content' },
  },
});

export const DefaultComponentNameTemplate = displayTemplate({
  key: 'DefaultComponentName',
  displayName: 'Component Name - Default',
  contentType: 'ComponentName',
  isDefault: true,
  settings: {
    variant: {
      displayName: 'Variant',
      editor: 'select',
      choices: {
        default: { displayName: 'Default', sortOrder: 10 },
        dark: { displayName: 'Dark', sortOrder: 20 },
      },
    },
  },
});
```

### Step 2.4: GraphQL Fragment Pattern

```graphql
# componentName.graphql
fragment ComponentName on ComponentName {
  Heading
  Body { html }
  Image { url { default } }
  Links { title text target url { default } }
}
```

### Step 2.5: Register Component

**In `allComponents.graphql`:**
```graphql
fragment AllComponentsExceptGrid on _IElement {
  ...ExistingComponents
  ...ComponentName  # Add here
}
```

**In `getSdk.ts` → `COMPONENT_DATA_FRAGMENT`:**
```typescript
... on ComponentName {
  Heading
  Body { html }
  Image { url { default } }
  Links { title text target url { default } }
}
```

**In `_Components.astro`:**
```typescript
import ComponentName from './ComponentNameComponent/ComponentName.astro';

const componentRegistry = {
  ComponentName: ComponentName,
  ComponentNameComponent: ComponentName,
  ComponentNameElement: ComponentName,
};
```

---

## Phase 3: Push and Generate

**Goal:** Sync content types with CMS and generate TypeScript types

### Step 3.1: Push to CMS

```bash
npm run cms:push
```

### Step 3.2: Wait for Graph Sync

```bash
# Wait 15 seconds for Optimizely Graph to sync
sleep 15
```

### Step 3.3: Generate Types

```bash
npm run codegen
```

### Step 3.4: Verify No Errors

```bash
# Check for TypeScript errors
npx tsc --noEmit
```

---

## Phase 4: Populate Content

**Goal:** Add content to CMS to match design

### Step 4.1: Use Content API Manager

Use the **content-api-manager** skill to:

1. Create or update Experience (page)
2. Add Section with appropriate displaySettings
3. Add Row with column configuration
4. Add Column with component
5. Set component content (Heading, Body, etc.)

### Step 4.2: Extract Content from Design

Read the design HTML and extract:
- Exact heading text
- Exact body copy
- Image URLs (use placeholders if needed)
- Link URLs and labels

### Step 4.3: Content API Pattern

```typescript
// Example PATCH to update component content
const patch = {
  composition: {
    nodes: [{
      key: 'section-xyz',
      displaySettings: [
        { key: 'sectionColor', value: 'base_100' },
        { key: 'vSpacing', value: 'default' }
      ],
      nodes: [{
        key: 'row-abc',
        nodes: [{
          key: 'column-123',
          nodes: [{
            key: 'component-456',
            component: {
              Heading: 'Exact heading from design',
              Body: { html: '<p>Exact body text from design</p>' }
            }
          }]
        }]
      }]
    }]
  }
};
```

---

## Phase 5: Verify Design Match

**Goal:** Confirm CMS output matches design exactly

### Step 5.1: Capture Screenshots

```bash
npx tsx .claude/skills/design-verification/scripts/capture-comparison.ts --page=homepage
```

### Step 5.2: Visual Comparison

Use Claude's Read tool to compare:

```
Read .claude/skills/design-verification/output/homepage-design.png
Read .claude/skills/design-verification/output/homepage-cms.png
```

### Step 5.3: Automated Verification

```bash
# Run with 1% threshold (default)
npx playwright test .claude/skills/design-verification/scripts/verify-page.spec.ts -- --page=homepage

# Or with custom threshold for early development
npx playwright test .claude/skills/design-verification/scripts/verify-page.spec.ts -- --page=homepage --threshold=0.05
```

### Step 5.4: Pass/Fail Criteria

| Result | Action |
|--------|--------|
| **< 1% diff** | ✅ PASS - Implementation complete |
| **1-5% diff** | ⚠️ Review diff, may be acceptable for font rendering |
| **> 5% diff** | ❌ FAIL - Must fix and re-verify |

### Step 5.5: Fix and Re-verify

If verification fails:

1. **Review diff image** in `test-results/`
2. **Identify issue type:**
   - **CSS mismatch** → Fix Tailwind classes
   - **Content mismatch** → Update via content-api-manager
   - **Layout issue** → Check Section/Row/Column settings
   - **Missing element** → Check component template
3. **Apply fix**
4. **Re-run verification**
5. **Repeat until pass**

---

## Skills Reference

| Skill | When to Use | Command |
|-------|-------------|---------|
| **design-to-component** | Implementing HTML from design | `/design-to-component` |
| **cms-component-builder** | Creating .types.ts, .graphql | `/cms-component-builder` |
| **visual-builder-compositions** | Understanding Section/Row/Column | `/visual-builder-compositions` |
| **content-api-manager** | Populating CMS content | `/content-api-manager` |
| **design-verification** | Visual comparison | `/design-verification` |
| **page-preview-verification** | CMS preview debugging | `/page-preview-verification` |

---

## Quick Reference Commands

```bash
# Start dev server
npm run dev

# Push content types to CMS
npm run cms:push

# Generate TypeScript from GraphQL
npm run codegen

# Capture comparison screenshots
npx tsx .claude/skills/design-verification/scripts/capture-comparison.ts --page=homepage

# Run visual verification
npx playwright test .claude/skills/design-verification/scripts/verify-page.spec.ts -- --page=homepage

# Verify specific section
npx playwright test .claude/skills/design-verification/scripts/verify-section.spec.ts -- --section=hero
```

---

## Design Files Reference

| Page | Design URL | CMS URL | Source File |
|------|-----------|---------|-------------|
| Homepage | `/design/Brightstream-bank/index.html` | `/` | `public/design/Brightstream-bank/index.html` |
| Personal | `/design/Brightstream-bank/personal.html` | `/personal` | `public/design/Brightstream-bank/personal.html` |
| Business | `/design/Brightstream-bank/business.html` | `/business` | `public/design/Brightstream-bank/business.html` |
| Wealth | `/design/Brightstream-bank/wealth.html` | `/wealth` | `public/design/Brightstream-bank/wealth.html` |
| About | `/design/Brightstream-bank/about.html` | `/about` | `public/design/Brightstream-bank/about.html` |
| Articles | `/design/Brightstream-bank/articles.html` | `/articles` | `public/design/Brightstream-bank/articles.html` |

---

## CSS to Tailwind Quick Reference

| Design CSS | Tailwind |
|------------|----------|
| `padding: 3rem 2.5rem` | `p-[3rem] px-[2.5rem]` |
| `border-radius: 20px` | `rounded-[20px]` |
| `gap: 3rem` | `gap-[3rem]` |
| `font-size: 1.8rem` | `text-[1.8rem]` |
| `font-weight: 300` | `font-light` |
| `font-weight: 600` | `font-semibold` |
| `letter-spacing: 3px` | `tracking-[3px]` |
| `line-height: 1.8` | `leading-relaxed` |
| `transition: all 0.5s` | `transition-all duration-500` |
| `transform: translateY(-10px)` | `-translate-y-2.5` |

### Brightstream Color Variables

| CSS Variable | Hex | Tailwind |
|-------------|-----|----------|
| `--midnight` | `#0a1628` | `text-midnight`, `bg-midnight` |
| `--navy` | `#1a2942` | `text-navy`, `bg-navy` |
| `--sage` | `#8b9d83` | `text-sage`, `bg-sage` |
| `--cream` | `#f8f6f1` | `text-cream`, `bg-cream` |
| `--gold` | `#d4af37` | `text-gold`, `bg-gold` |
| `--warm-white` | `#fefdfb` | `text-warm-white`, `bg-warm-white` |
| `--slate` | `#64748b` | `text-slate` |
| `--deep-teal` | `#0d4d56` | `text-deep-teal`, `bg-deep-teal` |

---

## Troubleshooting

### Component not appearing in Visual Builder

1. Check `_Components.astro` has component registered
2. Verify `cms:push` completed successfully
3. Wait 15 seconds and run `codegen`
4. Check for TypeScript errors

### Styles not matching design

1. Compare exact CSS values from design HTML
2. Use Tailwind arbitrary values (`p-[3rem]`) not approximations
3. Check for missing pseudo-elements (::before, ::after)
4. Verify hover/animation states

### Content not showing

1. Verify GraphQL fragment includes all fields
2. Check `getSdk.ts` has component in `COMPONENT_DATA_FRAGMENT`
3. Verify content was pushed via content-api-manager

### Verification keeps failing

1. Increase threshold temporarily (`--threshold=0.05`)
2. Check if fonts are fully loaded (increase wait time)
3. Disable animations in Playwright config
4. Review diff image to identify specific issues

---

## BMAD Integration (Optional)

For larger projects using BMAD methodology:

1. Use `create-story` to create implementation stories
2. Load **cms-design-developer** agent customization
3. Execute with `dev-story` workflow
4. Verification must pass before `code-review`

Agent customization: `.bmad/bmm/agent-customizations/cms-design-developer.md`

---

## Checklist: Before Marking Complete

### Code Complete
- [ ] Component .astro file created with exact HTML structure
- [ ] Content type .types.ts created with correct properties
- [ ] GraphQL fragment created with all needed fields
- [ ] Fragment added to allComponents.graphql
- [ ] Fragment added to ElementData in experience queries
- [ ] Component added to getSdk.ts ComponentData
- [ ] Component registered in _Components.astro

### CMS Integration
- [ ] `npm run cms:push` succeeded
- [ ] `npm run codegen` succeeded
- [ ] No TypeScript errors
- [ ] Component appears in Visual Builder

### Content Populated
- [ ] Content matches design exactly
- [ ] Display settings configured correctly

### Verification Passed
- [ ] Screenshots captured
- [ ] Visual comparison at ≤1% threshold
- [ ] Any intentional deviations documented
