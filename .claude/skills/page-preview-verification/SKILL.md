---
name: page-preview-verification
description: Verify new components work in CMS page preview mode. Use AFTER creating/modifying components via cms-component-builder skill, when (1) components don't render in preview, (2) preview shows blank sections, (3) debugging "Unknown Component Type" errors, (4) ensuring new components are preview-ready. (project)
---

# Page Preview Verification

Ensures CMS components render correctly in Visual Builder preview mode. Run this verification after creating any new component.

## Critical Files for Preview

Preview functionality depends on these files working together:

| File | Purpose | Common Issues |
|------|---------|---------------|
| **`src/graphql/getSdk.ts`** | **RUNTIME GraphQL queries** - Actually used by preview! | Missing component in `ComponentData` fragment |
| `src/cms/components/_Components.astro` | Maps component types to Astro components | Component not registered |
| `src/cms/components/allComponents.graphql` | Aggregates all component fragments (codegen) | New fragment not added |
| `src/graphql/queries/getExperience.graphql` | Static GraphQL (codegen only) | Missing component in ElementData |
| `src/graphql/queries/getExperienceByPath.graphql` | Static GraphQL (codegen only) | Missing component in ElementData |

**CRITICAL:** This project uses a **runtime SDK** (`getSdk.ts`) with hardcoded GraphQL queries. The `.graphql` files are only used when `CODEGEN_SDK=true`. **Always update `getSdk.ts` FIRST!**

## How Preview Works

```
CMS Visual Builder → /preview?key=... → getSdk.ts
                                              ↓
                                    GET_EXPERIENCE_QUERY (hardcoded)
                                              ↓
                                    ComponentData fragment (CRITICAL!)
                                              ↓
                                    Component type spreads (... on Hero, ... on Card, etc.)
                                              ↓
                                    _Components.astro → Component renders
```

**Key insight:** The `ComponentData` fragment in `getSdk.ts` must include a `... on YourComponent` spread for EVERY component type. Without it, the GraphQL query returns only `_metadata` but NOT the component data fields.

## Verification Checklist

**After creating ANY new component, verify ALL of these:**

### 1. Component Added to Runtime SDK (MOST IMPORTANT!)

Check `src/graphql/getSdk.ts` - find the `COMPONENT_DATA_FRAGMENT` and add your component:

```typescript
const COMPONENT_DATA_FRAGMENT = `
  fragment ComponentData on _IComponent {
    _metadata { key types displayName }
    ... on Hero { Heading SubHeading ... }
    ... on Card { Heading SubHeading ... }
    ... on YourNewComponent {      // ADD THIS!
      PropertyName1
      PropertyName2
      RichTextField { html }
      ImageField { url { default } }
      Links { title text target url { default } }
    }
  }
`;
```

### 2. Component Registered in Switcher

Check `src/cms/components/_Components.astro`:
```typescript
import YourNewComponent from './YourNewComponentComponent/YourNewComponent.astro';

const componentRegistry: Record<string, any> = {
  // Must have entries for all naming conventions
  YourNewComponent: YourNewComponent,
  YourNewComponentComponent: YourNewComponent,
  YourNewComponentElement: YourNewComponent,
};
```

### 3. GraphQL Fragment Added (for codegen)

Check `src/cms/components/allComponents.graphql`:
```graphql
fragment AllComponentsExceptGrid on _IElement {
  ...ExistingComponents
  ...YourNewComponent  # Must be here!
}
```

### 4. Fragment Added to Static Experience Queries (for codegen)

Check BOTH files have your component in `ElementData`:

**`src/graphql/queries/getExperience.graphql`**:
```graphql
fragment ElementData on _IElement {
  ...YourNewComponent  # Must be here!
}
```

**`src/graphql/queries/getExperienceByPath.graphql`**:
```graphql
fragment ElementData on _IElement {
  ...YourNewComponent  # Must be here!
}
```

## Common Preview Issues

### Issue: Component shows "Unknown Component Type"

**Cause:** Component not registered in `_Components.astro`

**Fix:** Add import and registry entries:
```typescript
import NewComponent from './NewComponentComponent/NewComponent.astro';

const componentRegistry = {
  NewComponent: NewComponent,
  NewComponentComponent: NewComponent,
  NewComponentElement: NewComponent,
};
```

### Issue: Component renders but data is empty / fields are null

**Cause:** Component type not in `ComponentData` fragment in `getSdk.ts`

**Fix:** Add the component spread to `COMPONENT_DATA_FRAGMENT`:
```typescript
... on YourComponent {
  Heading
  Body { html }
  // ... all other fields
}
```

### Issue: Preview shows blank section

**Causes:**
1. Component not in `getSdk.ts` `ComponentData` fragment
2. Component not registered in `_Components.astro`

**Fix:** Follow steps 1-2 in verification checklist above.

### Issue: Works locally but not in CMS iframe

**Cause:** HTTPS/CORS issues or component registration mismatch

**Fix:**
1. Ensure dev server runs with HTTPS
2. Check CMS content type name matches registry key exactly

### Issue: Preview only shows Hero / first section, rest is blank

**Causes:**
1. Missing `variation: { include: ALL }` in GraphQL query
2. Missing version parameter in query
3. Wrong authentication method (using epi-single instead of Basic auth)

**Fix:** Verify these critical settings in `src/graphql/getSdk.ts`:

```typescript
// 1. Query MUST include variation: { include: ALL } for draft content
const GET_EXPERIENCE_QUERY = `
  query GetExperience($key: String!, $loc: [Locales], $ver: String) {
    _Experience(
      where: { _metadata: { key: { eq: $key }, version: { eq: $ver } } }
      locale: $loc
      variation: { include: ALL }  // CRITICAL for drafts!
      limit: 1
    ) { ... }
  }
`;

// 2. Auth must use Basic auth for edit mode (not epi-single)
function getAuthHeader(ctx, previewToken) {
  if (ctx === 'edit' || ctx === 'ext_preview') {
    // MUST use Basic auth to access draft content
    return `Basic ${btoa(`${APP_KEY}:${SECRET}`)}`;
  }
  return `epi-single ${SINGLE_KEY}`;  // Only for published content
}

// 3. Use stored=true endpoint for preview
const endpoint = (ctx === 'edit' || ctx === 'ext_preview')
  ? `${GATEWAY}/content/v2?stored=true`
  : `${GATEWAY}/content/v2`;
```

### Issue: Authentication error / 401 Unauthorized

**Causes:**
1. Missing or invalid `OPTIMIZELY_GRAPH_APP_KEY` / `OPTIMIZELY_GRAPH_SECRET`
2. Using Bearer token without CMS passing `preview_token`

**Fix:**
1. Verify `.env` has both `OPTIMIZELY_GRAPH_APP_KEY` and `OPTIMIZELY_GRAPH_SECRET`
2. Ensure auth falls back to Basic auth when no preview_token provided

### Issue: Preview continuously resizing / scrolling down (Height Feedback Loop)

**Cause:** The CMS `communicationinjector.js` script monitors `document.documentElement.scrollHeight` and reports height changes to the parent iframe. When CSS animations or transitions cause slight height variations, it creates a growing feedback loop.

**Fix:** This is typically handled by the Layout components. If still occurring, check that animations aren't causing height changes.

### Issue: CMS interactivity broken (no scroll/highlight on click, no on-page editing)

**Cause:** The `communicationinjector.js` script is either:
1. Not loading at all
2. Loading multiple times (competing scripts)
3. Loading INSIDE conditional HTML wrappers
4. Loading BEFORE content renders

**Architecture Pattern (CRITICAL):**

The `communicationinjector.js` script MUST be loaded:
- **ONCE only** (not in multiple layouts)
- **AFTER all content renders** (at end of preview.astro)
- **OUTSIDE any conditional HTML wrappers**

**Correct Architecture:**
```
preview.astro (fragment - NO html wrapper)
├── Routes to _Component.astro, _Experiences.astro, or _Pages.astro
├── Child components render with their own <html> structure
└── Script appended at END: <script src={cmsScript} is:inline></script>

ComponentPreviewLayout.astro (MINIMAL)
└── Just <!doctype><html><head/><body><slot/></body></html>
└── NO communicationinjector script!

_Component.astro
└── Uses ComponentPreviewLayout (minimal HTML wrapper)
└── Wraps component in data-epi-block-id div

_Experiences.astro
└── Uses FULL Layout.astro (with Header/Footer)
└── NO preview mode branching
```

**Broken Pattern (DO NOT DO):**
```
preview.astro
├── Has inline <html> wrappers for fallback cases (nested documents!)
└── Scripts inside conditionals (may not reach)

ComponentPreviewLayout.astro
└── Includes communicationinjector.js (WRONG - creates duplicate)

_Experiences.astro
└── Has preview mode branching (WRONG)
└── Uses minimal layout in preview (WRONG - should use full Layout)
```

**Fix Steps:**

1. **ComponentPreviewLayout.astro** - Make minimal (NO scripts):
```astro
---
import '../styles/global.css';
---
<!doctype html>
<html lang="en">
    <head><meta charset="UTF-8" /></head>
    <body><slot /></body>
</html>
```

2. **_Experiences.astro** - Always use full Layout (NO preview branching):
```astro
<Layout title={metaTitle} description={metaDescription}>
  <div class="page-experience">
    {grids.map((grid) => <Section ... />)}
  </div>
</Layout>
```

3. **preview.astro** - Simple fragment, script at END:
```astro
<>
  {!types && <h1>Let's create some content</h1>}
  {isComponentType && <Component data={previewPayload} />}
  {isExperienceType && <Experiences data={previewPayload} />}
</>
<script src={cmsScript} is:inline></script>
<script is:inline define:vars={{ previewDelay }}>
  window.addEventListener('optimizely:cms:contentSaved', function(event) {
    setTimeout(function() { window.location = event.detail.previewUrl; }, previewDelay);
  });
</script>
```

## Quick Fix Script

When a component isn't working in preview, check these in order:

```bash
# 1. Check if component is in runtime SDK (MOST IMPORTANT)
grep "on YourComponent" src/graphql/getSdk.ts

# 2. Check if component is registered in switcher
grep "YourComponent" src/cms/components/_Components.astro

# 3. Check if fragment exists in allComponents.graphql (for codegen)
grep "YourComponent" src/cms/components/allComponents.graphql

# 4. Check if fragment is in static experience queries (for codegen)
grep "YourComponent" src/graphql/queries/getExperience.graphql

# 5. Restart dev server after changes to getSdk.ts
npm run dev
```

## Layout Issues in Preview Mode

### Issue: Cards/Components show in single column instead of grid

**Cause:** CMS Preview mode disables Flexbox to prevent height feedback loops.

In `src/layouts/Layout.astro`:
```css
html.cms-preview * {
  flex: none !important;
  flex-grow: 0 !important;
  flex-shrink: 1 !important;
  min-height: 0 !important;
}
```

**CRITICAL:** This CSS disables flex layout in preview. Components using Flexbox for grid layouts will stack vertically.

**Solution:** Use CSS Grid instead of Flexbox for card/component layouts.

CSS Grid is NOT affected by the `flex: none` CSS because it uses `display: grid` not `display: flex`.

### Using Grid Layout Mode for Preview Compatibility

When building compositions with multiple cards or components in a row:

1. **Use `layoutMode: 'gridAutoFit'`** (or other grid modes) instead of flex columns
2. **Available grid modes:**
   - `gridAutoFit` - Auto-fit 320px min columns (feature grids)
   - `gridAutoFit380` - Auto-fit 380px min columns (product grids)
   - `gridAutoFitArticles` - Auto-fill 350px min columns (article grids)
   - `gridBusinessFeatures` - Fixed 2-column grid
   - `grid2`, `grid3`, `grid4` - Fixed column counts

**Example - Use this pattern for card sections:**
```typescript
// GOOD - Works in preview mode
createRow('Services Grid', [
  createColumn('Service 1', [createCard('...')]),
  createColumn('Service 2', [createCard('...')]),
  createColumn('Service 3', [createCard('...')]),
], { layoutMode: 'gridAutoFit' })  // Uses CSS Grid

// BAD - Breaks in preview mode (single column)
createRow('Services Grid', [
  createColumn('Service 1', [createCard('...')], 'span4'),
  createColumn('Service 2', [createCard('...')], 'span4'),
  createColumn('Service 3', [createCard('...')], 'span4'),
], { showAsRowFrom: 'md' })  // Uses Flexbox - disabled in preview!
```

### Grid CSS Classes (in global.css)

```css
/* Auto-fit grids - responsive card layouts */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 3rem;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 2.5rem;
}

.business-features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 3rem;
}
```

### Adding New Grid Layouts

If you need a custom grid layout:

1. **Add CSS class** to `src/styles/global.css`:
```css
.your-custom-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(YOUR_MIN, 1fr));
  gap: YOUR_GAP;
}
```

2. **Add to RowHelper.ts** `gridClasses` map:
```typescript
const gridClasses: Record<string, string> = {
  // ... existing
  yourCustomGrid: 'your-custom-grid',
};
```

3. **Add to Row.types.ts** `layoutMode` choices:
```typescript
layoutMode: {
  choices: {
    // ... existing
    yourCustomGrid: { displayName: 'Grid - Your Custom', sortOrder: 70 },
  }
}
```

4. **Run `npm run cms:push`** to register the new option in CMS

## Integration with cms-component-builder

When using the **cms-component-builder** skill, add these steps:

**After completing component creation:**
1. **Add to `getSdk.ts`** - Add `... on YourComponent { fields }` to `COMPONENT_DATA_FRAGMENT`
2. **Register in `_Components.astro`** - Import and add to registry with all naming variants
3. **Add to `allComponents.graphql`** - Add fragment spread under `AllComponentsExceptGrid`
4. **Add to experience queries** - Add to `ElementData` in both `.graphql` files
5. **Restart dev server** - Changes to `getSdk.ts` require restart
6. **Test in preview mode** - Verify component renders in CMS Visual Builder
7. **Use CSS Grid layouts** - For multi-column layouts, use `layoutMode: 'gridAutoFit'` or similar

## Post-Implementation Checklist

After implementing any new component or page layout, verify:

- [ ] Component renders in preview (not "Unknown Component Type")
- [ ] Component data fields are populated (not null/empty)
- [ ] Multi-column layouts display correctly (not stacked vertically)
- [ ] On-page editing works (data-epi-edit attributes present)
- [ ] Section click-to-scroll works (data-epi-block-id attributes present)
- [ ] No console errors in browser dev tools
- [ ] No height feedback loop (page not continuously resizing)
