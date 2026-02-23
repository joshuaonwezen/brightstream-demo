---
name: design-verification
description: Compare Brightstream design HTML against CMS implementation for visual fidelity testing. Use when (1) verifying component implementation matches design, (2) testing after implementing from design, (3) user says "check against design" or "compare to design" or "verify design", (4) after completing design-to-component work.
---

# Design Verification

Compare the original Brightstream design HTML pages against the CMS implementation to verify visual fidelity, identify discrepancies, and ensure design intent is preserved.

## Quick Start

### Capture Screenshots for Manual Review

```bash
# Capture homepage comparison
npx tsx .claude/skills/design-verification/scripts/capture-comparison.ts

# Capture specific page
npx tsx .claude/skills/design-verification/scripts/capture-comparison.ts --page=personal

# Capture all pages
npx tsx .claude/skills/design-verification/scripts/capture-comparison.ts --all
```

### Run Automated Verification

```bash
# Verify specific section (1% threshold)
npx playwright test .claude/skills/design-verification/scripts/verify-section.spec.ts -- --section=hero

# Verify with custom threshold (5%)
npx playwright test .claude/skills/design-verification/scripts/verify-section.spec.ts -- --section=features --threshold=0.05

# Verify full page
npx playwright test .claude/skills/design-verification/scripts/verify-page.spec.ts -- --page=homepage
```

### View Screenshots

After capturing, use Claude's Read tool:
```
Read .claude/skills/design-verification/output/homepage-design.png
Read .claude/skills/design-verification/output/homepage-cms.png
```

## Pass/Fail Criteria

| Threshold | Meaning | Use Case |
|-----------|---------|----------|
| **< 1%** | Pixel-perfect match | Final verification before story completion |
| **< 5%** | Minor differences | Early development, font rendering differences |
| **< 10%** | Structural match | Layout verification, content not yet populated |

**Default threshold: 1%** - Stories should not be marked complete until verification passes at 1%.

## Design Files Location

**Served at (dev server running):**
| Page | Design URL | CMS URL |
|------|-----------|---------|
| Homepage | `https://localhost:4321/design/Brightstream-bank/index.html` | `https://localhost:4321/` |
| Personal | `https://localhost:4321/design/Brightstream-bank/personal.html` | `https://localhost:4321/personal` |
| Business | `https://localhost:4321/design/Brightstream-bank/business.html` | `https://localhost:4321/business` |
| Wealth | `https://localhost:4321/design/Brightstream-bank/wealth.html` | `https://localhost:4321/wealth` |
| About | `https://localhost:4321/design/Brightstream-bank/about.html` | `https://localhost:4321/about` |
| Articles | `https://localhost:4321/design/Brightstream-bank/articles.html` | `https://localhost:4321/articles` |

**Source files:** `public/design/Brightstream-bank/*.html`

## Section Names for Verification

| Section | Command |
|---------|---------|
| Hero | `--section=hero` |
| Features | `--section=features` |
| Trust | `--section=trust` |
| CTA | `--section=cta` |
| Testimonials | `--section=testimonials` |
| Stats | `--section=stats` |
| Footer | `--section=footer` |

## Verification Workflow

### Step 1: Ensure Dev Server Running

```bash
npm run dev
# Server must be running at https://localhost:4321
```

### Step 2: Capture Screenshots

```bash
npx tsx .claude/skills/design-verification/scripts/capture-comparison.ts --page=homepage
```

### Step 3: Visual Review

Use Claude's Read tool to view the screenshots:

```
Read .claude/skills/design-verification/output/homepage-design.png
Read .claude/skills/design-verification/output/homepage-cms.png
```

### Step 4: Run Automated Comparison

```bash
npx playwright test .claude/skills/design-verification/scripts/verify-page.spec.ts -- --page=homepage
```

### Step 5: Fix Issues and Re-verify

If verification fails:
1. Review the diff in `test-results/` folder
2. Identify the discrepancy (CSS, content, layout)
3. Fix the issue in the component
4. Re-run verification

## Structural Verification

Beyond pixel comparison, verify HTML structure matches:

### Compare HTML Structure

```bash
# Read design HTML
Read public/design/Brightstream-bank/index.html

# Read CMS component
Read src/cms/components/HeroComponent/Hero.astro
```

### CSS Value Checklist

Verify exact values match:

| Design CSS | Tailwind | Must Match |
|------------|----------|------------|
| `padding: 3rem 2.5rem` | `p-[3rem] px-[2.5rem]` | Exact |
| `border-radius: 20px` | `rounded-[20px]` | Exact |
| `gap: 3rem` | `gap-[3rem]` | Exact |
| `font-size: 1.8rem` | `text-[1.8rem]` | Exact |
| `font-weight: 300` | `font-light` | Mapped |
| `transition: 0.5s` | `duration-500` | Mapped |

## Common Issues

### 1. Font Rendering Differences

**Symptom:** Text appears slightly different
**Cause:** Web fonts not fully loaded
**Fix:** Increase wait time, verify font imports

### 2. Animation State Differences

**Symptom:** Elements in different positions
**Cause:** Animations captured mid-transition
**Fix:** Use `animations: 'disabled'` in Playwright config

### 3. Content Differences

**Symptom:** Different text/images
**Cause:** CMS content not synced
**Fix:** Use content-api-manager to populate content

### 4. Layout Shift

**Symptom:** Elements in wrong positions
**Cause:** Missing/wrong CSS classes
**Fix:** Compare CSS values exactly, use arbitrary Tailwind values

## Integration with Workflow

### Before Marking Story Complete

1. **Run verification** at 1% threshold
2. **Fix any failures** before proceeding
3. **Document intentional deviations** in story notes

### Workflow Position

```
design-to-component (implement)
    → cms-component-builder (CMS integration)
        → content-api-manager (populate content)
            → design-verification (verify visual match) ← YOU ARE HERE
                → code-review (quality check)
```

## Output Files

Screenshots and diffs are saved to:
```
.claude/skills/design-verification/output/
├── homepage-design.png      # Design reference
├── homepage-cms.png         # CMS implementation
├── personal-design.png
├── personal-cms.png
└── ...
```

Playwright test artifacts:
```
test-results/
├── verify-page-spec-ts/
│   └── Compare-homepage--design-vs-CMS--full-page-/
│       └── homepage-baseline-full-png-diff.png  # Visual diff
```

## Checklist for Verification

### Visual Fidelity
- [ ] Colors match design (exact hex values)
- [ ] Typography matches (font-family, size, weight, line-height)
- [ ] Spacing matches (padding, margin, gap - use exact values)
- [ ] Border radius matches (exact pixel values)
- [ ] Shadows match (exact values)

### Structural Fidelity
- [ ] HTML element hierarchy preserved
- [ ] CSS class structure maps correctly
- [ ] Pseudo-elements (::before, ::after) implemented
- [ ] Responsive breakpoints match

### Interactive Fidelity
- [ ] Hover effects match
- [ ] Transitions/animations match (duration, easing)
- [ ] Click states match
- [ ] Focus states match

### Content Binding
- [ ] All text content comes from CMS
- [ ] Images are CMS-driven
- [ ] Links are CMS-driven
- [ ] Icons/SVGs are configurable

## Related Skills

- **design-to-component**: Use BEFORE this skill to implement components
- **cms-component-builder**: Use BEFORE this skill for CMS integration
- **content-api-manager**: Use BEFORE this skill to populate content
- **cms-design-matcher**: Use AFTER this skill to debug CMS configuration issues
