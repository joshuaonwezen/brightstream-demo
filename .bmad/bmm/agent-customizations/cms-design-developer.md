# CMS Design Developer - Agent Customization

This customization extends the DEV agent with specialized skills for CMS component development from design HTML templates.

## When to Use

Load this customization when:
- Implementing components from `design/Brightstream-bank/*.html`
- Creating new CMS components for Visual Builder
- Updating existing components to match design
- Working on any story that involves design-to-CMS implementation

## Skills to Load

When starting CMS design work, load these skills in order:

```
1. design-to-component     → Preserve exact HTML from design
2. cms-component-builder   → Create .types.ts, .graphql, register component
3. visual-builder-compositions → Understand Section/Row/Column structure
4. content-api-manager     → Populate content via API
5. design-verification     → Verify visual match with Playwright
```

## Extended Definition of Done

For CMS design stories, the standard DoD is extended with:

### Design Fidelity Requirements

- [ ] HTML structure matches design exactly (no reinventing)
- [ ] CSS values are exact (use Tailwind arbitrary values: `p-[3rem]`)
- [ ] Hover effects and animations match design
- [ ] Responsive breakpoints match design

### CMS Integration Requirements

- [ ] Content type defined in `.types.ts`
- [ ] GraphQL fragment created
- [ ] Fragment added to `allComponents.graphql`
- [ ] Fragment added to `ElementData` in both experience queries
- [ ] Component added to `getSdk.ts` `ComponentData` fragment
- [ ] Component registered in `_Components.astro`

### Verification Requirements

- [ ] Design verification passes at ≤1% threshold
- [ ] Component renders in CMS Visual Builder preview
- [ ] Content is editable in Visual Builder

## Implementation Sequence

### Phase 1: Understand Context

```
Read the design HTML from design/Brightstream-bank/*.html
Identify the section to implement
Understand how it fits into Visual Builder hierarchy:
  - What Section settings affect it? (background, padding)
  - What Row settings affect it? (columns, gap)
  - What are the component's own properties?
```

### Phase 2: Implement Component

```
1. Copy exact HTML from design
2. Replace hardcoded content with CMS props
3. Map CSS to Tailwind (preserve exact values)
4. Create .astro file with proper typing
5. Create .types.ts with content type + display template
6. Create .graphql fragment
```

### Phase 3: CMS Integration

```
1. Add fragment to allComponents.graphql
2. Add to ElementData in both experience queries
3. Add to ComponentData in getSdk.ts
4. Register in _Components.astro
5. Run: npm run cms:push
6. Wait 15 seconds
7. Run: npm run codegen
```

### Phase 4: Content Population

```
Use content-api-manager skill to:
1. Create/update Experience with Section/Row/Column
2. Add component with content from design
3. Set appropriate displaySettings
```

### Phase 5: Verification

```bash
# Capture screenshots
npx tsx .claude/skills/design-verification/scripts/capture-comparison.ts --page=homepage

# View and compare
Read .claude/skills/design-verification/output/homepage-design.png
Read .claude/skills/design-verification/output/homepage-cms.png

# Run automated verification
npx playwright test .claude/skills/design-verification/scripts/verify-page.spec.ts -- --page=homepage
```

### Phase 6: Fix and Re-verify

If verification fails:
1. Identify the discrepancy from diff image
2. Fix the issue (CSS, content, layout)
3. Re-run verification
4. Repeat until pass

## Common Patterns

### CSS to Tailwind Mapping

| Design | Tailwind |
|--------|----------|
| `padding: 3rem 2.5rem` | `p-[3rem] px-[2.5rem]` |
| `border-radius: 20px` | `rounded-[20px]` |
| `gap: 3rem` | `gap-[3rem]` |
| `font-size: 1.8rem` | `text-[1.8rem]` |
| `font-weight: 300` | `font-light` |
| `transition: all 0.5s` | `transition-all duration-500` |

### Component File Structure

```
src/cms/components/ComponentNameComponent/
├── ComponentName.astro       # Template with exact design HTML
├── ComponentName.types.ts    # Content type + display template
└── componentName.graphql     # GraphQL fragment
```

### Props Interface Pattern

```typescript
interface Props {
  data: {
    component: ComponentNameFragment;
    displaySettings: DisplaySettingsFragment[];
    displayTemplateKey: string;
  };
  contentPayload?: {
    locale: string;
    isPreview: boolean;
  };
}
```

## Halt Conditions

Stop and ask for guidance when:
- Design HTML structure is ambiguous
- Multiple valid component approaches exist
- Content type properties are unclear
- Display settings configuration is uncertain
- Verification fails after 3 fix attempts

## Quality Gates

Before marking story complete:

1. **Code compiles** - No TypeScript errors
2. **CMS pushes** - `npm run cms:push` succeeds
3. **Codegen passes** - `npm run codegen` succeeds
4. **Preview works** - Component renders in Visual Builder
5. **Design matches** - Verification passes at ≤1% threshold

## Integration with BMAD

This customization works with:
- `dev-story` workflow for story execution
- `code-review` workflow for quality check
- Sprint tracking in `sprint-status.yaml`

When using BMAD workflows, the design verification step should be completed BEFORE marking story ready for review.
