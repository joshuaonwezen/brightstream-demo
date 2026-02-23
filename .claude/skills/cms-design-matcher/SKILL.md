---
name: cms-design-matcher
description: Compare CMS configuration to visual output for design debugging. Use when (1) visual output doesn't match design expectations, (2) debugging layout/styling issues, (3) auditing CMS configuration against rendered output, (4) checking if component display settings are correctly applied, (5) user says "design doesn't match" or "styling is wrong" or "CMS configuration issue".
---

# CMS Design Matcher

Analyze and compare CMS configuration (sections, rows, columns, components, display settings) against actual visual output using Playwright screenshots to identify configuration mismatches.

## Core Workflow

1. **Fetch CMS Structure** - Query GraphQL for page composition and display settings
2. **Capture Visual Output** - Take Playwright screenshot of rendered page
3. **Analyze Configuration** - Compare expected styles vs actual rendering
4. **Identify Issues** - Pinpoint configuration vs code vs styling mismatches

## Quick Start

### Step 1: Fetch CMS Configuration

Use GraphQL to query the page structure. Example for path-based lookup:

```typescript
const GRAPH_GATEWAY = 'https://cg.optimizely.com';
const query = `
  query GetExperienceByPath($path: String!, $loc: [Locales]) {
    _Experience(
      where: { _metadata: { url: { default: { eq: $path } } } }
      locale: $loc
    ) {
      items {
        ... on BlankExperience {
          _metadata { key displayName types version url { default } }
          composition {
            grids: nodes {
              key displayName displayTemplateKey nodeType
              displaySettings { key value }
              ... on ICompositionStructureNode {
                nodes {
                  key displayName displayTemplateKey nodeType
                  displaySettings { key value }
                  ... on ICompositionStructureNode {
                    nodes {
                      key displayName displayTemplateKey nodeType
                      displaySettings { key value }
                      ... on ICompositionStructureNode {
                        nodes {
                          key displayName displayTemplateKey nodeType
                          displaySettings { key value }
                          ... on ICompositionComponentNode {
                            component {
                              _metadata { key types displayName }
                            }
                          }
                        }
                      }
                      ... on ICompositionComponentNode {
                        component {
                          _metadata { key types displayName }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;
```

### Step 2: Capture Screenshot

Run the Playwright script to capture screenshots:

```bash
npx playwright test scripts/capture-page.spec.ts
```

Or use inline script:

```typescript
import { chromium } from 'playwright';

async function capturePage(url: string, outputPath: string) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(url);
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: outputPath, fullPage: true });
  await browser.close();
}
```

### Step 3: Analyze Structure

Parse the CMS response and generate an analysis report. See `references/analysis-patterns.md` for detailed analysis techniques.

## CMS Hierarchy

```
Experience (BlankExperience)
└── composition.grids[] (Section nodes)
    └── Section
        ├── displaySettings: gridWidth, vSpacing, sectionColor
        └── nodes[] (Row nodes)
            └── Row
                ├── displaySettings: contentSpacing, justifyContent, alignItems, showAsRowFrom
                └── nodes[] (Column nodes)
                    └── Column
                        ├── displaySettings: gridSpan, contentSpacing, justifyContent, flexDirection
                        └── nodes[] (Component nodes)
                            └── Component (Hero, Card, Button, etc.)
                                ├── displayTemplateKey (e.g., "DefaultHero")
                                └── displaySettings: component-specific settings
```

## Display Settings Reference

### Section Display Settings

| Setting | Values | CSS Classes |
|---------|--------|-------------|
| `gridWidth` | `default`, `full`, `wide`, `narrow` | `container mx-auto px-4...`, `w-full`, `max-w-7xl...`, `max-w-4xl...` |
| `vSpacing` | `default`, `small`, `large`, `none` | `py-16 lg:py-20`, `py-8 lg:py-12`, `py-24 lg:py-32`, `py-0` |
| `sectionColor` | `base_100`, `base_200`, `primary`, `section-dark`, etc. | `bg-base-100`, `bg-base-200`, `bg-primary text-primary-content`, `section-dark` |

### Row Display Settings

| Setting | Values | CSS Classes |
|---------|--------|-------------|
| `contentSpacing` | `none`, `small`, `medium`, `large` | `gap-0`, `gap-2 lg:gap-4`, `gap-4 lg:gap-6`, `gap-6 lg:gap-8` |
| `justifyContent` | `start`, `center`, `end`, `between` | `justify-start`, `justify-center`, `justify-end`, `justify-between` |
| `alignItems` | `start`, `center`, `end`, `stretch` | `items-start`, `items-center`, `items-end`, `items-stretch` |
| `showAsRowFrom` | `sm`, `md`, `lg`, `xl` | `sm:flex-row`, `md:flex-row`, `lg:flex-row`, `xl:flex-row` |

### Column Display Settings

| Setting | Values | CSS Classes |
|---------|--------|-------------|
| `gridSpan` | `auto`, `span1`-`span12` | ``, `md:w-1/12`-`w-full md:w-full` |
| `contentSpacing` | `none`, `small`, `medium`, `large` | `gap-0`, `gap-2`, `gap-4`, `gap-6` |
| `justifyContent` | `start`, `center`, `end` | `items-start`, `items-center`, `items-end` |
| `flexDirection` | `column`, `row` | `flex-col`, `flex-row flex-wrap` |

### Component Display Settings (Examples)

**Hero Component:**
| Setting | Values | Effect |
|---------|--------|--------|
| `height` | `small`, `medium`, `large` | `50vh`, `70vh`, `90vh` |
| `textPlacement` | `left`, `center`, `right` | Text alignment |
| `overlayTint` | `tint_0`, `tint_25`, `tint_50`, `tint_75` | Background overlay opacity |

**Card Component:**
| Setting | Values | Effect |
|---------|--------|--------|
| `layout` | `textBelow`, `textAbove`, `textLeft`, `textRight`, `overlay` | Image/text arrangement |
| `hoverEffect` | `subtle`, `zoom`, `none` | Hover interaction |

## Common Issues to Check

### Layout Issues
1. **Wrong column widths** - Check `gridSpan` settings on columns
2. **Missing gaps** - Check `contentSpacing` on rows/columns
3. **Incorrect alignment** - Check `justifyContent` and `alignItems`
4. **Mobile layout breaks** - Check `showAsRowFrom` breakpoint

### Visual Issues
1. **Wrong background color** - Check `sectionColor` or `backgroundColor`
2. **Incorrect spacing** - Check `vSpacing` on sections
3. **Component variant wrong** - Check component's `displaySettings` and `displayTemplateKey`
4. **Container width wrong** - Check `gridWidth` setting

### Component Issues
1. **Wrong template applied** - Compare `displayTemplateKey` vs expected
2. **Style not applied** - Check if display setting exists in component's `.types.ts`
3. **Missing CSS class mapping** - Check helper files (SectionHelper, RowHelper, etc.)

## Diagnosis Process

1. **Identify the symptom**: What looks wrong visually?
2. **Locate in hierarchy**: Which section/row/column/component?
3. **Check display settings**: What values are configured?
4. **Verify mapping**: Does the value map to correct CSS classes?
5. **Check rendering**: Is the component applying the classes?

### Example Diagnosis

**Problem:** "Hero section has wrong background"

1. Query GraphQL for page
2. Find Hero's parent Section node
3. Check Section's `displaySettings` for `sectionColor`
4. Verify `sectionColor` value (e.g., `base_100`)
5. Check SectionHelper.ts to see what CSS class `base_100` maps to
6. Verify the CSS class exists in global styles
7. Use browser DevTools to check if class is applied

## Tools Available

### GraphQL Query Tool
Query CMS directly via fetch to `https://cg.optimizely.com/content/v2`

### Playwright Scripts
- `scripts/capture-page.spec.ts` - Capture full page screenshots
- `scripts/capture-element.spec.ts` - Capture specific elements

### Analysis References
- `references/analysis-patterns.md` - Common analysis patterns
- `references/display-settings-map.md` - Complete settings to CSS mapping

## Output Format

When reporting issues, use this format:

```markdown
## Design Match Analysis: [Page URL]

### Summary
- **Match Status**: Partial Match / Mismatch / Full Match
- **Issues Found**: [count]

### CMS Configuration
[Structured breakdown of composition tree]

### Issues Identified

#### Issue 1: [Description]
- **Location**: Section 2 > Row 1 > Column 2
- **Expected**: `contentSpacing: large` → `gap-6 lg:gap-8`
- **Actual**: Setting not configured, defaults to `medium`
- **Fix**: Update Row displaySettings in CMS to set `contentSpacing: large`

#### Issue 2: [Description]
...

### Recommendations
1. [Specific action to fix each issue]
```

## Related Skills

### content-api-manager (FIX ISSUES)
After identifying issues with this skill, use **content-api-manager** to **fix them**:

```bash
# 1. Identify issue with cms-design-matcher
#    Issue: "Section background should be dark, but sectionColor=base_100"

# 2. Fix with content-api-manager
npx tsx .claude/skills/content-api-manager/scripts/content-update.ts \
  --path "/" \
  --dry-run \
  --patch '{"composition":{"nodes":[{"key":"section-xyz","displaySettings":[{"key":"sectionColor","value":"section-dark"}]}]}}'

# 3. After user confirms:
npx tsx ... --confirm

# 4. Re-run cms-design-matcher to verify fix
```

**Workflow:** cms-design-matcher (detect) → content-api-manager (fix) → cms-design-matcher (verify)

### visual-builder-compositions (UNDERSTAND STRUCTURE)
Use **visual-builder-compositions** to understand:
- How the Section/Row/Column hierarchy works
- How display settings map to CSS classes
- How to modify the rendering Astro components

### cms-component-builder (CREATE TYPES)
Use **cms-component-builder** when the issue is:
- Missing display template setting in `.types.ts`
- Wrong display setting choices defined
- Need to add new display settings to a component

## Integration with Project

This skill uses:
- `src/graphql/getSdk.ts` - For SDK initialization
- `src/graphql/shared/displaySettingsHelpers.ts` - For parsing display settings
- `src/cms/compositions/*/Helper.ts` - For CSS class mappings
- Playwright (already installed) - For visual capture
