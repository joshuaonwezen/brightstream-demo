# Analysis Patterns

## Pattern 1: Full Page Audit

Query the complete page structure and generate a configuration report.

### Step-by-Step

1. **Fetch page data**
```bash
# Using environment variable for auth
curl -X POST https://cg.optimizely.com/content/v2 \
  -H "Content-Type: application/json" \
  -H "Authorization: epi-single $OPTIMIZELY_GRAPH_SINGLE_KEY" \
  -d '{"query": "...", "variables": {"path": "/", "loc": ["en"]}}'
```

2. **Parse composition tree**
```typescript
interface CompositionNode {
  key: string;
  displayName: string;
  displayTemplateKey: string;
  nodeType: string;
  displaySettings: { key: string; value: string }[];
  nodes?: CompositionNode[];
  component?: { _metadata: { key: string; types: string[]; displayName: string } };
}

function parseComposition(grids: CompositionNode[]): void {
  grids.forEach((section, i) => {
    console.log(`Section ${i + 1}: ${section.displayName}`);
    console.log('  Settings:', formatSettings(section.displaySettings));

    section.nodes?.forEach((row, j) => {
      console.log(`  Row ${j + 1}: ${row.displayName}`);
      console.log('    Settings:', formatSettings(row.displaySettings));

      row.nodes?.forEach((col, k) => {
        console.log(`    Column ${k + 1}: ${col.displayName}`);
        console.log('      Settings:', formatSettings(col.displaySettings));

        col.nodes?.forEach((comp, l) => {
          console.log(`      Component ${l + 1}: ${comp.component?._metadata?.displayName}`);
          console.log('        Type:', comp.component?._metadata?.types?.[0]);
          console.log('        Template:', comp.displayTemplateKey);
          console.log('        Settings:', formatSettings(comp.displaySettings));
        });
      });
    });
  });
}

function formatSettings(settings: { key: string; value: string }[]): string {
  if (!settings?.length) return '(none)';
  return settings.map(s => `${s.key}=${s.value}`).join(', ');
}
```

3. **Generate report**
```typescript
interface AnalysisReport {
  url: string;
  timestamp: string;
  sections: SectionReport[];
  issues: Issue[];
}

interface SectionReport {
  name: string;
  settings: Record<string, string>;
  expectedClasses: string[];
  rows: RowReport[];
}

interface Issue {
  location: string;
  type: 'missing_setting' | 'invalid_value' | 'unmapped_class' | 'visual_mismatch';
  description: string;
  suggestion: string;
}
```

## Pattern 2: Component-Focused Analysis

When debugging a specific component that doesn't look right.

### Step-by-Step

1. **Identify the component in CMS**
   - Get the component's `key` from the composition
   - Note the `displayTemplateKey` being used
   - List all `displaySettings`

2. **Find the component's type definition**
   - Look in `src/cms/components/{ComponentName}Component/{ComponentName}.types.ts`
   - Check the `displayTemplate` settings definition

3. **Verify settings are valid**
```typescript
// Example: Check if Hero's height setting is valid
const heroSettings = {
  height: {
    choices: {
      small: 'Small (50vh)',
      medium: 'Medium (70vh)',
      large: 'Large (90vh)',
    },
  },
};

// Check if CMS value is in valid choices
const cmsValue = component.displaySettings.find(s => s.key === 'height')?.value;
const isValid = cmsValue in heroSettings.height.choices;
```

4. **Check the Astro component**
   - Look in `src/cms/components/{ComponentName}Component/{ComponentName}.astro`
   - Verify how `displaySettings` are converted to CSS classes

5. **Compare against screenshot**
   - Capture element screenshot
   - Verify expected visual matches actual

## Pattern 3: Layout Debugging

When rows/columns aren't displaying correctly.

### Common Layout Issues

#### Issue: Columns not side-by-side
```typescript
// Check Row's showAsRowFrom setting
const rowSettings = getDictionaryFromDisplaySettings(row.displaySettings);
const breakpoint = rowSettings['showAsRowFrom'] || 'md';
// If 'lg', columns only go side-by-side at large screens
// If viewport is < breakpoint, columns stack
```

#### Issue: Wrong column widths
```typescript
// Check each Column's gridSpan
columns.forEach(col => {
  const settings = getDictionaryFromDisplaySettings(col.displaySettings);
  const span = settings['gridSpan'];
  // span1 = 1/12, span6 = 6/12 (half), span12 = full width
  // 'auto' = flexible width
});
```

#### Issue: Content not centered
```typescript
// Check Row's justifyContent and alignItems
const rowSettings = getDictionaryFromDisplaySettings(row.displaySettings);
const justify = rowSettings['justifyContent']; // horizontal
const align = rowSettings['alignItems']; // vertical

// For centered content, both should be 'center'
```

## Pattern 4: Visual Comparison with Playwright

### Capture and Compare

```typescript
import { test, expect } from '@playwright/test';

test.describe('Design Match', () => {
  test('homepage visual regression', async ({ page }) => {
    await page.goto('http://localhost:4321/');
    await page.waitForLoadState('networkidle');

    // Full page comparison
    await expect(page).toHaveScreenshot('homepage.png', {
      fullPage: true,
      maxDiffPixels: 100,
    });
  });

  test('hero section matches design', async ({ page }) => {
    await page.goto('http://localhost:4321/');

    // Target specific section
    const hero = page.locator('section').first();
    await expect(hero).toHaveScreenshot('hero-section.png');
  });
});
```

### Extract Computed Styles

```typescript
test('verify section styles', async ({ page }) => {
  await page.goto('http://localhost:4321/');

  const section = page.locator('section').first();

  // Get computed styles
  const styles = await section.evaluate((el) => {
    const computed = window.getComputedStyle(el);
    return {
      padding: computed.padding,
      backgroundColor: computed.backgroundColor,
      maxWidth: computed.maxWidth,
    };
  });

  console.log('Section styles:', styles);

  // Compare against expected based on CMS settings
  // If sectionColor=base_100, expect backgroundColor=rgb(...)
  // If vSpacing=large, expect padding to include large values
});
```

## Pattern 5: Settings to CSS Mapping Verification

Verify that CMS settings correctly map to CSS classes.

```typescript
// src/cms/compositions/Section/SectionHelper.ts mapping
const gridWidthMap: Record<string, string> = {
  default: 'container mx-auto px-4 sm:px-6 lg:px-8',
  full: 'w-full',
  wide: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  narrow: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8',
};

// Verify mapping exists
function verifySettingMapping(settingKey: string, value: string): boolean {
  const mappings: Record<string, Record<string, string>> = {
    gridWidth: gridWidthMap,
    vSpacing: vSpacingMap,
    sectionColor: backgroundMap,
    // ... other mappings
  };

  const map = mappings[settingKey];
  if (!map) {
    console.warn(`No mapping found for setting: ${settingKey}`);
    return false;
  }

  if (!(value in map)) {
    console.warn(`Value '${value}' not found in ${settingKey} mapping`);
    return false;
  }

  return true;
}
```

## Pattern 6: Component Data Not Rendering

When a component appears in the CMS composition but its content doesn't render.

### Diagnosis Steps

1. **Verify CMS data exists**
```bash
# Query CMS directly to see if component data is present
curl -X POST "https://cg.optimizely.com/content/v2?auth=$OPTIMIZELY_GRAPH_SINGLE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "query { _Experience(where: { _metadata: { url: { default: { eq: \"/\" } } } }, locale: en) { items { ... on BlankExperience { composition { grids: nodes { ... on ICompositionStructureNode { nodes { ... on ICompositionStructureNode { nodes { ... on ICompositionStructureNode { nodes { ... on ICompositionComponentNode { component { _metadata { types } ... on YourComponentType { Field1 Field2 } } } } } } } } } } } } } } }"}'
```

2. **Check if component is registered in _Components.astro**
   - File: `src/cms/components/_Components.astro`
   - Verify the component type is in the `componentRegistry`
   - Check all naming variants (e.g., `ButtonGroup`, `ButtonGroupComponent`, `ButtonGroupElement`)

3. **Verify GraphQL fragment exists**
   - Check `src/cms/components/{Component}Component/{component}.graphql`
   - Verify fragment is included in `src/cms/components/allComponents.graphql`

4. **CRITICAL: Check getSdk.ts COMPONENT_DATA_FRAGMENT**
   - File: `src/graphql/getSdk.ts`
   - The SDK uses an **inline** `COMPONENT_DATA_FRAGMENT` for runtime queries
   - This fragment must include your component type:
   ```graphql
   ... on YourComponentType {
     Field1
     Field2
     NestedField {
       subfield
     }
   }
   ```
   - **This is the most common cause of missing component data!**

5. **Verify GraphQL interface usage**
   - CMS uses `ICompositionComponentNode` with `component` field
   - NOT `ICompositionElementNode` with `element` field
   - Check both `.graphql` files and `getSdk.ts` inline queries

### Common Fixes

| Symptom | Cause | Fix |
|---------|-------|-----|
| Component renders but fields empty | Missing fragment in getSdk.ts | Add `... on ComponentType { fields }` to COMPONENT_DATA_FRAGMENT |
| Component not found at all | Not in registry | Add to componentRegistry in _Components.astro |
| GraphQL error | Wrong interface | Change `ICompositionElementNode` → `ICompositionComponentNode` |
| Works in GraphQL playground but not app | SDK uses different query | Update inline query in getSdk.ts |

### Example: Adding ButtonGroup

```typescript
// In getSdk.ts COMPONENT_DATA_FRAGMENT, add:
... on ButtonGroup {
  Button1Text
  Button1Link {
    title
    text
    target
    url {
      default
    }
  }
  Button2Text
  Button2Link {
    title
    text
    target
    url {
      default
    }
  }
}
```

## Pattern 7: Automated Issue Detection

```typescript
interface DetectedIssue {
  severity: 'error' | 'warning' | 'info';
  location: string;
  issue: string;
  expected?: string;
  actual?: string;
  fix?: string;
}

function detectIssues(composition: CompositionNode[]): DetectedIssue[] {
  const issues: DetectedIssue[] = [];

  composition.forEach((section, sectionIndex) => {
    const sectionSettings = getDictionaryFromDisplaySettings(section.displaySettings);

    // Check for missing recommended settings
    if (!sectionSettings['sectionColor']) {
      issues.push({
        severity: 'info',
        location: `Section ${sectionIndex + 1}`,
        issue: 'No sectionColor set, will use default background',
        fix: 'Set sectionColor in CMS if specific background needed',
      });
    }

    section.nodes?.forEach((row, rowIndex) => {
      const rowSettings = getDictionaryFromDisplaySettings(row.displaySettings);

      // Check for potential layout issues
      if (!rowSettings['showAsRowFrom']) {
        issues.push({
          severity: 'warning',
          location: `Section ${sectionIndex + 1} > Row ${rowIndex + 1}`,
          issue: 'No breakpoint set, defaults to md',
          fix: 'Set showAsRowFrom if different breakpoint needed',
        });
      }

      row.nodes?.forEach((col, colIndex) => {
        const colSettings = getDictionaryFromDisplaySettings(col.displaySettings);

        // Check column width configuration
        if (!colSettings['gridSpan'] && row.nodes!.length > 1) {
          issues.push({
            severity: 'warning',
            location: `Section ${sectionIndex + 1} > Row ${rowIndex + 1} > Column ${colIndex + 1}`,
            issue: 'No gridSpan set in multi-column row',
            expected: 'Explicit column width (span1-span12)',
            actual: 'auto (flexible)',
            fix: 'Set gridSpan to control column width',
          });
        }
      });
    });
  });

  return issues;
}
```
