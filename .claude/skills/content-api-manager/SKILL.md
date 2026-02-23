---
name: content-api-manager
description: Manage Visual Builder content via Optimizely Content Management API. Use when (1) updating component properties like headings/text, (2) changing display settings like background or spacing, (3) adding/removing/reordering components, (4) modifying section/row/column layouts, (5) user says "update content" or "change the hero" or "fix the layout" or "add a component".
---

# Content API Manager

Perform CRUD operations on Optimizely CMS Visual Builder content using the Content Management API. This skill enables updating component properties, display settings, and page structure directly.

## When to Use This Skill

**Use this skill when the user asks to:**
- Update component properties (e.g., "change the hero heading to X")
- Modify display settings (e.g., "make the section dark background")
- Add new sections, rows, columns, or components
- Reorder or move components between columns
- Delete components from the page
- Fix layout or styling issues identified by `cms-design-matcher`

**DO NOT use for:**
- Creating new content types (use `cms-component-builder` skill)
- Pushing type/style definitions to CMS (use `npm run cms:push`)
- Read-only queries for rendering (use GraphQL via `getSdk`)

## Safety Requirements

1. **Draft-only operations**: All updates target draft versions, not published content
2. **Dry-run first**: Always show `--dry-run` output before executing changes
3. **Explicit confirmation**: Must pass `--confirm` flag to apply changes
4. **User approval**: Ask user "Should I apply these changes?" before executing
5. **No destructive publishes**: Updates go to drafts; user publishes via CMS UI
6. **CRITICAL - Include ALL sections in composition patches**: See warning below

### WARNING: Composition Patches Are Destructive

**The composition `nodes` array uses JSON Merge Patch semantics, which REPLACES the entire array.**

If you patch a composition with only one section (e.g., Products Section), it will **DELETE all other sections** on the page.

**WRONG - This deletes other sections:**
```json
{
  "composition": {
    "nodes": [
      { "id": "products-section-uuid", "displayName": "Products Section", ... }
    ]
  }
}
```

**CORRECT - Include ALL sections, modify only the ones you need:**
```json
{
  "composition": {
    "nodes": [
      { "id": "hero-section-uuid", "displayName": "Hero Section", ... },
      { "id": "features-section-uuid", "displayName": "Features Section", ... },
      { "id": "products-section-uuid", "displayName": "Products Section", ... },  // Modified
      { "id": "trust-section-uuid", "displayName": "Trust Section", ... },
      { "id": "cta-section-uuid", "displayName": "CTA Section", ... }
    ]
  }
}
```

**Safe workflow:**
1. **Always read the full composition first** with `content-read.ts`
2. **Save the current composition** to a file (e.g., `.scratch/current-composition.json`)
3. **Build your patch file** including ALL sections, modifying only the targeted ones
4. **Verify the node count** matches before applying (7 sections should remain 7 sections)
5. **Check API response** - verify `response.composition.nodes.length` matches expected count
6. **Never publish programmatically** - always let user publish via CMS UI

### CRITICAL: Verify After PATCH

**ALWAYS check the API response after a PATCH:**

```typescript
const responseData = await response.json();
const sectionsInResponse = responseData.composition?.nodes?.length || 0;
const sectionsInPayload = patchPayload.composition?.nodes?.length || 0;

if (sectionsInResponse !== sectionsInPayload) {
  console.error(`WARNING: Section count mismatch!`);
  console.error(`  Expected: ${sectionsInPayload} sections`);
  console.error(`  Got: ${sectionsInResponse} sections`);
  console.error(`  Content may be corrupted. Check CMS immediately.`);
} else {
  console.log(`SUCCESS: ${sectionsInResponse} sections updated correctly`);
}
```

### Recovery from Content Loss

If content is accidentally deleted:
1. **Published version is safe** - drafts don't affect published content
2. **Delete corrupted draft** - Use `DELETE /experimental/content/{key}/versions/{version}`
3. **Create new draft from published** - POST with `sourceVersion` parameter
4. **Verify before re-applying changes**

## Core Workflow

### Step 1: Read Current Content

Fetch the page structure to understand what exists and find node keys:

```bash
# By URL path (recommended)
npx tsx .claude/skills/content-api-manager/scripts/content-read.ts --path "/"

# By content key directly
npx tsx .claude/skills/content-api-manager/scripts/content-read.ts f3e8ef7fa55746e6872bb7c13be5e7ad

# With locale
npx tsx .claude/skills/content-api-manager/scripts/content-read.ts --path "/personal-banking" --locale fr
```

The output shows:
- Content key and metadata
- Composition structure (sections, rows, columns, components)
- Node keys for each element (needed for updates)
- Current display settings

### Step 2: Build the Patch

Construct a JSON Merge Patch payload. See `references/composition-structure.md` for complete examples.

**CRITICAL:** Use the versioned endpoint for composition updates:
```
PATCH /experimental/content/{key}/versions/{version}?locale=en
```

**Key structure (uses UUID with dashes, NOT 32-char hex):**
```json
{
  "composition": {
    "nodeType": "experience",
    "layoutType": "outline",
    "nodes": [
      {
        "id": "uuid-with-dashes",
        "displayName": "Section Name",
        "nodeType": "section",
        "layoutType": "grid",
        "component": {
          "contentType": "BlankSection",
          "properties": {}
        },
        "nodes": [
          {
            "id": "uuid-with-dashes",
            "displayName": "Row",
            "nodeType": "row",
            "displaySettings": {
              "displayTemplate": "DefaultRow",
              "settings": { "contentSpacing": "large" }
            },
            "nodes": [
              {
                "id": "uuid-with-dashes",
                "displayName": "Column",
                "nodeType": "column",
                "displaySettings": {
                  "displayTemplate": "DefaultColumn",
                  "settings": { "gridSpan": "span12" }
                },
                "nodes": [
                  {
                    "id": "uuid-with-dashes",
                    "displayName": "Text",
                    "nodeType": "component",
                    "displaySettings": {
                      "displayTemplate": "DefaultText",
                      "settings": { "variant": "display1" }
                    },
                    "component": {
                      "contentType": "Text",
                      "properties": { "Content": "Hello" }
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
}
```

**Key differences from old format:**
- Use `id` not `key` for node IDs
- Use UUID format with dashes (e.g., `97a80a2c-a9a4-4f83-b43a-e07ab6650db5`)
- Sections require `component: { contentType: 'BlankSection', properties: {} }`
- `displaySettings` is an object with `displayTemplate` and nested `settings`

### Step 3: Dry Run (Required)

Always preview changes before applying:

```bash
npx tsx .claude/skills/content-api-manager/scripts/content-update.ts \
  --path "/" \
  --dry-run \
  --patch '{"composition":{"nodes":[...]}}'
```

Review the output and show it to the user.

### Step 4: Apply with Confirmation

After user confirms, apply the changes:

```bash
npx tsx .claude/skills/content-api-manager/scripts/content-update.ts \
  --path "/" \
  --confirm \
  --patch '{"composition":{"nodes":[...]}}'
```

### Step 5: Verify (Optional)

Use `cms-design-matcher` to verify the change rendered correctly.

## Script Reference

### cms-auth.ts

Get OAuth access token (called automatically by other scripts):

```bash
npx tsx .claude/skills/content-api-manager/scripts/cms-auth.ts
```

### content-read.ts

Fetch content structure:

```bash
# Options
--path <url>       URL path to resolve
--locale <code>    Locale (default: en)
--json             Output raw JSON
--save             Save to output/ directory
```

### content-update.ts

Apply PATCH to content:

```bash
# Options
--path <url>       URL path to resolve
--locale <code>    Locale (default: en)
--patch <json>     Inline JSON patch
--patch-file <f>   Read patch from file
--dry-run          Preview without applying
--confirm          Apply changes (required)
```

## Common Operations

**Note:** For creating full page compositions, see `scripts/cms/` for project-specific page builder scripts.

### Update Component Text Property

```bash
# 1. Read to find component ID
npx tsx .claude/skills/content-api-manager/scripts/content-read.ts --path "/"
# Output shows node IDs like: id="24b7bd2d-b788-4819-9b0f-1853a2f9c1cd"

# 2. Dry run update (uses versioned endpoint internally)
npx tsx .claude/skills/content-api-manager/scripts/content-update.ts \
  --path "/" \
  --dry-run \
  --patch '{
    "composition": {
      "nodeType": "experience",
      "layoutType": "outline",
      "nodes": [{
        "id": "section-uuid",
        "nodeType": "section",
        "layoutType": "grid",
        "component": { "contentType": "BlankSection", "properties": {} },
        "nodes": [{
          "id": "row-uuid",
          "nodeType": "row",
          "displaySettings": {
            "displayTemplate": "DefaultRow",
            "settings": { "contentSpacing": "large" }
          },
          "nodes": [{
            "id": "col-uuid",
            "nodeType": "column",
            "displaySettings": {
              "displayTemplate": "DefaultColumn",
              "settings": { "gridSpan": "span12" }
            },
            "nodes": [{
              "id": "text-uuid",
              "nodeType": "component",
              "displaySettings": {
                "displayTemplate": "DefaultText",
                "settings": { "variant": "display1" }
              },
              "component": {
                "contentType": "Text",
                "properties": { "Content": "Welcome to Prism Bank" }
              }
            }]
          }]
        }]
      }]
    }
  }'

# 3. After user confirmation
npx tsx ... --confirm
```

### Update Row Display Settings

```bash
--patch '{
  "composition": {
    "nodeType": "experience",
    "layoutType": "outline",
    "nodes": [{
      "id": "section-uuid",
      "nodeType": "section",
      "layoutType": "grid",
      "component": { "contentType": "BlankSection", "properties": {} },
      "nodes": [{
        "id": "row-uuid",
        "nodeType": "row",
        "displaySettings": {
          "displayTemplate": "DefaultRow",
          "settings": {
            "contentSpacing": "large",
            "justifyContent": "center",
            "backgroundColor": "primary"
          }
        },
        "nodes": [...]
      }]
    }]
  }
}'
```

### Update Column Width

```bash
--patch '{
  "composition": {
    "nodeType": "experience",
    "layoutType": "outline",
    "nodes": [{
      "id": "section-uuid",
      "nodeType": "section",
      "layoutType": "grid",
      "component": { "contentType": "BlankSection", "properties": {} },
      "nodes": [{
        "id": "row-uuid",
        "nodeType": "row",
        "displaySettings": {
          "displayTemplate": "DefaultRow",
          "settings": { "contentSpacing": "large" }
        },
        "nodes": [{
          "id": "col-uuid",
          "nodeType": "column",
          "displaySettings": {
            "displayTemplate": "DefaultColumn",
            "settings": { "gridSpan": "span6" }
          },
          "nodes": [...]
        }]
      }]
    }]
  }
}'
```

## Integration with cms-design-matcher

After `cms-design-matcher` identifies an issue, use this skill to fix it:

**Example workflow:**
1. User: "The hero section looks wrong"
2. Run `cms-design-matcher` to identify issue: "Section background should be dark"
3. Use this skill to update: Set `sectionColor: "section-dark"`
4. Re-run `cms-design-matcher` to verify fix

## Environment Variables

Uses existing environment variables (no new ones needed):

| Variable | Purpose |
|----------|---------|
| `OPTIMIZELY_CMS_CLIENT_ID` | OAuth client ID |
| `OPTIMIZELY_CMS_CLIENT_SECRET` | OAuth client secret |
| `OPTIMIZELY_CMS_API_URL` | API base URL (default: api.cms.optimizely.com) |
| `OPTIMIZELY_GRAPH_SINGLE_KEY` | For path-to-key resolution |

## Error Handling

### Authentication Errors
```
Authentication failed: 401 Unauthorized
```
**Fix:** Check `OPTIMIZELY_CMS_CLIENT_ID` and `OPTIMIZELY_CMS_CLIENT_SECRET` in `.env`

### Content Not Found
```
No content found for path: /invalid-path
```
**Fix:** Verify the URL path exists in CMS

### Invalid Patch Format
```
PATCH failed: 400 Bad Request
```
**Fix:** Check JSON syntax and structure. See `references/patch-patterns.md`

### Concurrent Edit Conflict
```
PATCH failed: 409 Conflict
```
**Fix:** Someone else edited the content. Re-read and retry.

## Reference Documents

- `references/api-reference.md` - API endpoints and authentication
- `references/composition-structure.md` - Visual Builder node hierarchy
- `references/patch-patterns.md` - JSON Merge Patch examples

## Project-Specific Scripts

This skill provides **reusable, generic scripts** for CMS operations. Project-specific scripts (like page builders for Personal Banking, Business Banking, etc.) should live in the project's `scripts/cms/` directory.

### Skill Scripts (Generic, Reusable)

Located in `.claude/skills/content-api-manager/scripts/`:

| Script | Purpose |
|--------|---------|
| `cms-auth.ts` | OAuth authentication (shared module) |
| `content-create.ts` | Create new BlankExperience pages |
| `content-create-simple.ts` | Simplified page creation |
| `content-copy.ts` | Copy existing content |
| `content-read.ts` | Read content structure |
| `content-update.ts` | PATCH content with JSON Merge Patch |
| `list-content.ts` | List all content in CMS |
| `list-experiences.ts` | List experience pages |
| `get-content-raw.ts` | Get raw content metadata |

### Project Scripts (Project-Specific)

Located in `scripts/cms/`:

These scripts are specific to the current project and import shared modules from the skill:

```typescript
// Import shared auth from skill
import { getAuthHeader, CMS_API_URL } from '../../.claude/skills/content-api-manager/scripts/cms-auth';
```

Example project scripts:
- `build-personal-banking.ts` - Personal Banking page composition
- `build-business-banking.ts` - Business Banking page composition
- `build-about-us.ts` - About Us page composition

### Creating New Page Builder Scripts

When building page compositions for a project:

1. **Create script in `scripts/cms/`** (not in skill folder)
2. **Import from skill**: `import { getAuthHeader, CMS_API_URL } from '../../.claude/skills/content-api-manager/scripts/cms-auth';`
3. **Use versioned endpoint** for composition PATCH:
   - First get version: `GET /experimental/content/{key}/versions?locales=en&statuses=draft`
   - Then PATCH: `PATCH /experimental/content/{key}/versions/{version}?locale=en`
4. **Use `application/merge-patch+json`** content type for PATCH requests
5. **Include `?locale=en`** query parameter

### Composition Node Structure (CORRECT FORMAT)

```typescript
// Section - requires component property, NO displaySettings
{
  id: crypto.randomUUID(),  // UUID with dashes, not 32-char hex
  displayName: 'Hero Section',
  nodeType: 'section',
  layoutType: 'grid',
  component: {
    contentType: 'BlankSection',
    properties: {}
  },
  nodes: [/* rows */]
}

// Row - has displaySettings with nested structure
{
  id: crypto.randomUUID(),
  displayName: 'Row',
  nodeType: 'row',
  displaySettings: {
    displayTemplate: 'DefaultRow',
    settings: {
      contentSpacing: 'large',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'transparent',
      showAsRowFrom: 'lg'
    }
  },
  nodes: [/* columns */]
}

// Column - has displaySettings with nested structure
{
  id: crypto.randomUUID(),
  displayName: 'Column',
  nodeType: 'column',
  displaySettings: {
    displayTemplate: 'DefaultColumn',
    settings: {
      gridSpan: 'span6',
      contentSpacing: 'medium',
      justifyContent: 'start',
      backgroundColor: 'transparent',
      flexDirection: 'column'
    }
  },
  nodes: [/* components */]
}

// Component - has BOTH displaySettings AND component
{
  id: crypto.randomUUID(),
  displayName: 'Hero Title',
  nodeType: 'component',
  displaySettings: {
    displayTemplate: 'DefaultText',
    settings: {
      variant: 'display1',
      align: 'left'
    }
  },
  component: {
    contentType: 'Text',
    properties: {
      Content: 'Welcome to Prism Bank'
    }
  }
}
```

**CRITICAL DIFFERENCES from old format:**
- Use `id` (UUID with dashes) not `key` (32-char hex)
- Sections have `component: { contentType: 'BlankSection' }`, NOT `displaySettings`
- `displaySettings` is an object with `displayTemplate` + nested `settings`, NOT an array
- All node types require `nodeType` property

## Related Skills

### visual-builder-compositions (READ and RENDER)
Use **visual-builder-compositions** when you need to:
- **Understand** the Visual Builder hierarchy (Experience → Section → Row → Column → Component)
- **Create/modify** Section, Row, or Column Astro rendering components
- **Debug** how display settings map to CSS classes
- **Build** new Experience templates

That skill explains the **rendering side** (how composition data becomes HTML), while this skill handles **API operations** (reading and writing via CMA).

### cms-design-matcher (VERIFY)
Use **cms-design-matcher** to verify that CMS configuration matches visual output:
- **Before updates**: Identify what's wrong ("section should be dark background")
- **After updates**: Verify the fix worked correctly

### cms-component-builder (CREATE TYPES)
Use **cms-component-builder** for:
- Creating new content types (Hero, Card, etc.)
- Defining display templates and their settings
- Pushing type definitions to CMS (`npm run cms:push`)

This skill only modifies **content instances**, not type definitions.
