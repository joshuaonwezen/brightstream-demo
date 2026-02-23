# Optimizely SaaS CMS Sync Instructions

## Overview

This document explains how to sync the Epic 3 component definitions (content types, styles, GraphQL) with your Optimizely SaaS CMS instance.

## Prerequisites

1. **CMS Access**: Admin access to your Optimizely SaaS CMS instance
2. **CLI Installed**: `@optimizely/cms-cli` (already in devDependencies)
3. **Environment Variables**: Set in `.env` file:
   ```env
   OPTIMIZELY_CMS_CLIENT_ID=your_client_id
   OPTIMIZELY_CMS_CLIENT_SECRET=your_client_secret
   ```

## Quick Reference - NPM Scripts

```bash
npm run cms:login    # Authenticate with CMS
npm run cms:pull     # Download current CMS config to cms-config.json
npm run cms:push     # Push cms-config.json to CMS
```

---

## Method 1: Merge and Push (Recommended)

Due to CLI limitations, individual `.opti-type.json` and `.opti-style.json` files cannot be pushed directly. You must merge them into the master `cms-config.json` manifest.

### Step 1: Login to CMS

```bash
npm run cms:login
```

Follow the prompts to authenticate.

### Step 2: Pull Current Config

```bash
npm run cms:pull
```

This downloads the current CMS configuration to `cms-config.json`.

### Step 3: Merge Content Types

The `cms-config.json` has a `contentTypes` array. Add each component's content type definition:

**Location in cms-config.json:**
```json
{
  "contentTypes": [
    // ... existing types ...
    // ADD YOUR NEW TYPES HERE
  ]
}
```

**Files to merge (copy the JSON content into contentTypes array):**

| Component | Source File |
|-----------|-------------|
| Hero | `src/cms/components/HeroComponent/Hero.opti-type.json` |
| Card | `src/cms/components/CardComponent/Card.opti-type.json` |
| Grid | `src/cms/components/GridComponent/Grid.opti-type.json` |
| CallToAction | `src/cms/components/CallToActionComponent/CallToAction.opti-type.json` |
| Carousel | `src/cms/components/CarouselComponent/Carousel.opti-type.json` |
| Collapse | `src/cms/components/CollapseComponent/Collapse.opti-type.json` |
| CollapseItem | `src/cms/components/CollapseComponent/CollapseItem.opti-type.json` |
| Button | `src/cms/components/ButtonComponent/Button.opti-type.json` |
| Image | `src/cms/components/ImageComponent/Image.opti-type.json` |
| Text | `src/cms/components/TextComponent/Text.opti-type.json` |
| Paragraph | `src/cms/components/ParagraphComponent/Paragraph.opti-type.json` |
| Divider | `src/cms/components/DividerComponent/Divider.opti-type.json` |
| Testimonial | `src/cms/components/TestimonialComponent/Testimonial.opti-type.json` |
| Stats | `src/cms/components/StatsComponent/Stats.opti-type.json` |
| StatItem | `src/cms/components/StatsComponent/StatItem.opti-type.json` |

### Step 4: Merge Style Definitions

The `cms-config.json` has a `displayTemplates` array. Add each component's style definition:

**Location in cms-config.json:**
```json
{
  "displayTemplates": [
    // ... existing templates ...
    // ADD YOUR NEW STYLES HERE
  ]
}
```

**Files to merge (copy the JSON content into displayTemplates array):**

| Style | Source File |
|-------|-------------|
| DefaultHero | `src/cms/components/HeroComponent/DefaultHero.opti-style.json` |
| DefaultCard | `src/cms/components/CardComponent/DefaultCard.opti-style.json` |
| DefaultGrid | `src/cms/components/GridComponent/DefaultGrid.opti-style.json` |
| DefaultCallToAction | `src/cms/components/CallToActionComponent/DefaultCallToAction.opti-style.json` |
| DefaultCarousel | `src/cms/components/CarouselComponent/DefaultCarousel.opti-style.json` |
| DefaultCollapse | `src/cms/components/CollapseComponent/DefaultCollapse.opti-style.json` |
| DefaultButton | `src/cms/components/ButtonComponent/DefaultButton.opti-style.json` |
| DefaultImage | `src/cms/components/ImageComponent/DefaultImage.opti-style.json` |
| DefaultText | `src/cms/components/TextComponent/DefaultText.opti-style.json` |
| DefaultParagraph | `src/cms/components/ParagraphComponent/DefaultParagraph.opti-style.json` |
| DefaultDivider | `src/cms/components/DividerComponent/DefaultDivider.opti-style.json` |
| DefaultTestimonial | `src/cms/components/TestimonialComponent/DefaultTestimonial.opti-style.json` |
| DefaultStats | `src/cms/components/StatsComponent/DefaultStats.opti-style.json` |

### Step 5: Push Updated Config

```bash
npm run cms:push
```

### Step 6: Wait for Graph Sync

After pushing, wait **10-15 seconds** for Optimizely Graph to sync the new types.

### Step 7: Generate TypeScript Types (Optional)

If you have codegen configured:

```bash
npm run codegen
```

This generates TypeScript types from the GraphQL schema including your new component fragments.

---

## Method 2: Manual CMS UI Entry

If CLI merge is too complex, create content types and styles manually in the CMS UI.

### Creating Content Types in CMS UI

1. Navigate to **Settings** → **Content Types**
2. Click **Create New**
3. For each component:
   - Set **Key** (e.g., `Hero`)
   - Set **Display Name** (e.g., `Hero`)
   - Set **Base Type** to `Component`
   - Add properties as defined in the `.opti-type.json` files
   - Set **Composition Behaviors** (`elementEnabled`, `sectionEnabled` where applicable)

### Creating Display Templates (Styles) in CMS UI

1. Navigate to **Settings** → **Display Templates**
2. Click **Create New**
3. For each style:
   - Set **Key** (e.g., `DefaultHero`)
   - Set **Display Name** (e.g., `Hero - Default`)
   - Set **Content Type** to the matching component (e.g., `Hero`)
   - Check **Is Default** if this is the default style
   - Add **Settings** as dropdown editors per the `.opti-style.json` files

---

## Method 3: Automated Merge Script

Create a Node.js script to automate the merge process:

```javascript
// scripts/merge-cms-config.js
import fs from 'fs';
import path from 'path';
import { glob } from 'glob';

async function mergeConfig() {
  // Load existing config
  const config = JSON.parse(fs.readFileSync('cms-config.json', 'utf-8'));

  // Find all opti-type.json files
  const typeFiles = await glob('src/cms/components/**/*.opti-type.json');

  for (const file of typeFiles) {
    const type = JSON.parse(fs.readFileSync(file, 'utf-8'));

    // Check if type already exists
    const existingIndex = config.contentTypes.findIndex(t => t.key === type.key);

    if (existingIndex >= 0) {
      config.contentTypes[existingIndex] = type;
      console.log(`Updated: ${type.key}`);
    } else {
      config.contentTypes.push(type);
      console.log(`Added: ${type.key}`);
    }
  }

  // Find all opti-style.json files
  const styleFiles = await glob('src/cms/components/**/*.opti-style.json');

  for (const file of styleFiles) {
    const style = JSON.parse(fs.readFileSync(file, 'utf-8'));

    // Check if style already exists
    const existingIndex = config.displayTemplates.findIndex(t => t.key === style.key);

    if (existingIndex >= 0) {
      config.displayTemplates[existingIndex] = style;
      console.log(`Updated style: ${style.key}`);
    } else {
      config.displayTemplates.push(style);
      console.log(`Added style: ${style.key}`);
    }
  }

  // Write updated config
  fs.writeFileSync('cms-config.json', JSON.stringify(config, null, 2));
  console.log('\n✅ Config merged! Run: npm run cms:push');
}

mergeConfig().catch(console.error);
```

Add to package.json:
```json
{
  "scripts": {
    "cms:merge": "node scripts/merge-cms-config.js"
  }
}
```

Then run:
```bash
npm run cms:merge
npm run cms:push
```

---

## Component Reference

### Content Types Created (15 total)

| Key | Display Name | Base Type | Composition Behaviors |
|-----|--------------|-----------|----------------------|
| Hero | Hero | component | sectionEnabled, elementEnabled |
| Card | Card | component | elementEnabled |
| Grid | Grid | component | elementEnabled |
| CallToAction | Call To Action | component | sectionEnabled, elementEnabled |
| Carousel | Carousel | component | elementEnabled |
| Collapse | Collapse/Accordion | component | elementEnabled |
| CollapseItem | Collapse Item | component | - |
| Button | Button | component | elementEnabled |
| Image | Image | component | elementEnabled |
| Text | Text | component | elementEnabled |
| Paragraph | Paragraph | component | elementEnabled |
| Divider | Divider | component | elementEnabled |
| Testimonial | Testimonial | component | elementEnabled |
| Stats | Stats | component | elementEnabled |
| StatItem | Stat Item | component | - |

### Display Templates Created (13 total)

| Key | Display Name | Content Type |
|-----|--------------|--------------|
| DefaultHero | Hero - Default | Hero |
| DefaultCard | Card - Default | Card |
| DefaultGrid | Grid - Default | Grid |
| DefaultCallToAction | Call To Action - Default | CallToAction |
| DefaultCarousel | Carousel - Default | Carousel |
| DefaultCollapse | Collapse - Default | Collapse |
| DefaultButton | Button - Default | Button |
| DefaultImage | Image - Default | Image |
| DefaultText | Text - Default | Text |
| DefaultParagraph | Paragraph - Default | Paragraph |
| DefaultDivider | Divider - Default | Divider |
| DefaultTestimonial | Testimonial - Default | Testimonial |
| DefaultStats | Stats - Default | Stats |

---

## Troubleshooting

### Error: "Module needs import attribute of type: json"

**Cause:** CLI has ESM JSON import issues in Node.js 18+

**Solution:** Use Method 1 (merge into manifest) or Method 3 (automated script)

### Error: "Content type already exists"

**Cause:** Type with same key exists in CMS

**Solution:** Either update the existing type or use a unique key

### Graph Types Not Generating

**Cause:** Graph hasn't synced yet

**Solution:** Wait 10-15 seconds after push, then run codegen

### Styles Not Appearing in Visual Builder

**Cause:** Style's `contentType` doesn't match actual content type key

**Solution:** Verify `contentType` in style JSON matches the content type's `key` exactly

---

## Post-Sync Verification

After syncing, verify in the CMS UI:

1. **Content Types**: Settings → Content Types → Verify all 15 types exist
2. **Display Templates**: Settings → Display Templates → Verify all 13 styles exist
3. **Visual Builder**: Create a new Experience → Add Section → Verify components are available
4. **GraphQL**: Test a query in Graph Explorer to confirm types are queryable

---

*Generated by Dev Agent - Epic 3 Component Library*
