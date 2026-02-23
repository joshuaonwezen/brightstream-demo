# CMS Synchronization Workflow

> **Documentation for**: Prism Bank Demo (opti-demo-banking)
> **Purpose**: Synchronize content types from local codebase to Optimizely SaaS CMS
> **SDK Reference**: [@optimizely/cms-sdk](https://github.com/episerver/content-js-sdk/blob/main/docs/3-modelling.md)

---

## Overview

This guide walks through synchronizing your local content type definitions with your Optimizely SaaS CMS instance using the **TypeScript SDK approach**.

**What gets synchronized:**
- **Content Types** (15 total): Hero, Card, Grid, Carousel, Collapse, Button, Image, Text, Paragraph, Divider, Testimonial, Stats, CallToAction, CollapseItem, StatItem
- **Display Templates** (16 total): Visual Builder styles for components and compositions (Section, Row, Column)

---

## Approach: TypeScript SDK Definitions

This project uses **programmatic definitions** with the `@optimizely/cms-sdk`:

- Content types and display templates defined in `.types.ts` files
- Uses `contentType()` and `displayTemplate()` functions from SDK
- Configuration in `optimizely.config.mjs` tells CLI where to find definitions
- Push directly to CMS with a single command

**Why this approach?**
- Type-safe definitions with full IDE support
- Co-located with component files
- Single source of truth in TypeScript
- No intermediate JSON files to manage

---

## Prerequisites

### 1. Environment Variables

Create/update `.env` file with these credentials:

```bash
# CMS Management API credentials (from CMS → Settings → API Keys)
OPTIMIZELY_CMS_CLIENT_ID=<your-client-id>
OPTIMIZELY_CMS_CLIENT_SECRET=<your-client-secret>

# GraphQL API credentials (from CMS → Settings → API Keys → Single Key)
OPTIMIZELY_GRAPH_SINGLE_KEY=<your-graph-single-key>

# Optional: For non-production CMS instances
OPTIMIZELY_CMS_API_URL=https://<your-instance>.cms.optimizely.com
```

### 2. Get API Credentials from CMS

1. Go to your CMS instance: `https://<your-instance>.cms.optimizely.com`
2. Navigate to **Settings → API Keys**
3. Click **Create API Key**
4. Copy the **Client ID** and **Client Secret**
5. Find your **Graph Single Key** for GraphQL access

### 3. Verify Dependencies

```bash
npm install
```

---

## Step-by-Step Workflow

### Step 1: Authenticate with CMS

```bash
npm run cms:login
```

| Aspect | Details |
|--------|---------|
| **What it does** | Opens browser for OAuth authentication |
| **Expected output** | "Successfully authenticated" message |
| **If it fails** | Check API credentials in `.env` |

---

### Step 2: Push to CMS

```bash
npm run cms:push
```

| Aspect | Details |
|--------|---------|
| **What it does** | Scans `.types.ts` files and pushes definitions to CMS |
| **Config file** | `optimizely.config.mjs` defines which files to scan |
| **What's created** | Content types, property groups, display templates |
| **Duration** | 30-60 seconds |

**Expected output:** Success messages for each content type and template pushed.

**Optional - Dry Run:**
```bash
npm run cms:push:dry
```
This outputs the manifest to `cms-manifest.json` without pushing to CMS, useful for reviewing what will be pushed.

---

### Step 3: Wait for Optimizely Graph Sync

```
⏳ WAIT 10-15 SECONDS
```

| Aspect | Details |
|--------|---------|
| **Why wait** | Optimizely Graph indexes new content types asynchronously |
| **What happens** | GraphQL schema regenerates with your new types |
| **If too fast** | Codegen will fail with "Unknown type" errors |

---

### Step 4: Verify in CMS UI

**Manual verification** - Log into your CMS:

1. **Content Types**: Settings → Content Types
   Verify these exist: Hero, Card, Grid, Carousel, Collapse, Button, CallToAction, etc.

2. **Display Templates**: Settings → Display Templates
   Verify these exist: DefaultHero, DefaultCard, DefaultSection, DefaultRow, DefaultColumn, etc.

3. **Visual Builder**: Create a new Experience
   Verify components appear in the sidebar when adding elements.

---

### Step 5: Generate TypeScript Types (Optional)

Once Graph has synced, generate TypeScript types:

```bash
npm run codegen:sdk
```

| Aspect | Details |
|--------|---------|
| **What it does** | Generates TypeScript SDK from GraphQL schema |
| **Output files** | `__generated/sdk.ts`, `__generated/graphql.schema.json` |
| **Prerequisites** | CMS types must be pushed and Graph must be synced |

**If codegen fails with "Unknown type" errors:**
- Wait another 10-15 seconds for Graph sync
- Run `npm run codegen:sdk` again

**Alternative** - Schema-only codegen (always works):
```bash
npm run codegen
```

---

## Quick Reference

### NPM Scripts

| Script | Description |
|--------|-------------|
| `npm run cms:login` | Authenticate with CMS |
| `npm run cms:push` | Push content types and styles to CMS |
| `npm run cms:push:dry` | Dry run - outputs manifest without pushing |
| `npm run cms:sync` | Alias for cms:push |
| `npm run codegen` | Generate GraphQL schema files |
| `npm run codegen:sdk` | Generate schema + TypeScript SDK |

### Full Command Sequence

```bash
# 1. Authenticate
npm run cms:login

# 2. Push to CMS
npm run cms:push

# 3. Wait 10-15 seconds for Graph sync

# 4. Generate TypeScript types
npm run codegen:sdk

# 5. Verify build
npm run build
```

---

## File Locations

| Purpose | Location |
|---------|----------|
| Content Type + Template Definitions | `src/cms/components/*/[Name].types.ts` |
| Composition Type Definitions | `src/cms/compositions/*/[Name].types.ts` |
| SDK Configuration | `optimizely.config.mjs` (project root) |
| Generated TypeScript | `__generated/sdk.ts` |
| Generated Schema | `__generated/graphql.schema.graphql` |

---

## Content Types Summary

### Components (15 total)

| Type | Key | Visual Builder |
|------|-----|----------------|
| Hero | `Hero` | Section + Element |
| Card | `Card` | Element |
| Grid | `Grid` | Element |
| Call To Action | `CallToAction` | Section + Element |
| Carousel | `Carousel` | Element |
| Collapse/Accordion | `Collapse` | Element |
| Collapse Item | `CollapseItem` | Child only |
| Button | `Button` | Element |
| Image | `Image` | Element |
| Text | `Text` | Element |
| Paragraph | `Paragraph` | Element |
| Divider | `Divider` | Element |
| Testimonial | `Testimonial` | Element |
| Stats | `Stats` | Element |
| Stat Item | `StatItem` | Child only |

### Display Templates (16 total)

| Template | Content Type |
|----------|--------------|
| DefaultHero | Hero |
| DefaultCard | Card |
| DefaultGrid | Grid |
| DefaultCallToAction | CallToAction |
| DefaultCarousel | Carousel |
| DefaultCollapse | Collapse |
| DefaultButton | Button |
| DefaultImage | Image |
| DefaultText | Text |
| DefaultParagraph | Paragraph |
| DefaultDivider | Divider |
| DefaultTestimonial | Testimonial |
| DefaultStats | Stats |
| DefaultSection | Section (composition) |
| DefaultRow | Row (composition) |
| DefaultColumn | Column (composition) |

---

## Creating New Components

Each CMS component requires these files:

```
src/cms/components/ComponentNameComponent/
├── ComponentName.astro           # Astro template
├── ComponentName.types.ts        # Content type + display template
├── componentName.graphql         # Base GraphQL fragment
└── componentName.dam.graphql     # DAM-enriched fragment
```

**Content Type Definition Pattern (`ComponentName.types.ts`):**

```typescript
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
        alternate: { displayName: 'Alternate', sortOrder: 20 },
      },
    },
  },
});
```

After creating, add the GraphQL fragment to `allComponents.graphql` under `AllComponentsExceptGrid`.

---

## Troubleshooting

### "Authentication failed"

```bash
npm run cms:login
```

- Check `.env` has correct `OPTIMIZELY_CMS_CLIENT_ID` and `OPTIMIZELY_CMS_CLIENT_SECRET`
- Verify API key has admin permissions in CMS

### "Content type already exists"

This is normal when re-running. The SDK handles updates to existing types.

### "Unknown type" errors during codegen

Graph hasn't finished syncing:
1. Wait 10-15 more seconds
2. Run `npm run codegen:sdk` again
3. If still failing, verify types exist in CMS UI

### Components not appearing in Visual Builder

1. Verify content type has `compositionBehaviors: ['elementEnabled']` (or `sectionEnabled`)
2. Verify display template's `contentType` matches the content type's `key`
3. Hard refresh CMS UI (Ctrl+Shift+R)

### Build fails after sync

- Wait longer for Graph sync (15-30 seconds)
- Check content types exist in CMS UI
- Run `npm run codegen:sdk` to regenerate types

---

## Deploying to Multiple Instances

To deploy to another CMS instance:

1. Update `.env` with new instance credentials
2. Run `npm run cms:login`
3. Run `npm run cms:push`
4. Wait for Graph sync (10-15 seconds)
5. Run `npm run codegen:sdk` (if using generated types)

The `.types.ts` files in your codebase serve as the portable schema definition.

---

*Last updated: December 2024*
