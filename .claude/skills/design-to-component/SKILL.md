---
name: design-to-component
description: Convert Brightstream HTML designs to Visual Builder components with exact HTML fidelity. Use when (1) implementing a new component from design HTML, (2) updating a component to match design, (3) user says "implement from design" or "match the design", (4) implementing any section from design/Brightstream-bank/*.html
---

# Design to Component

Convert static HTML templates from `design/Brightstream-bank/` to Visual Builder CMS components while **preserving exact HTML structure, CSS values, and design fidelity**.

## Core Principle: HTML-First Implementation

**CRITICAL: DO NOT reinvent the HTML.**

When implementing from design:
1. **Copy the exact HTML structure** from the design file
2. **Replace hardcoded content** with CMS data bindings
3. **Map CSS custom properties** to Tailwind utility classes
4. **Preserve exact spacing, sizing, and layout values**

## When to Use This Skill

**ALWAYS use this skill when:**
- Implementing ANY component from `design/Brightstream-bank/*.html`
- User says "implement from design", "match the design", "use the HTML from design"
- Creating a new component that has a reference in the Brightstream templates
- Updating an existing component to better match the design

## Prerequisites: Understand Visual Builder Context

**BEFORE implementing, understand how the component fits into the hierarchy:**

```
Experience (Page)
└── Section (displaySettings: background, padding, width)
    └── Row (displaySettings: columns, gap, alignment)
        └── Column (displaySettings: span)
            └── YOUR COMPONENT
                ├── data: { Heading, Body, Image, Links... }
                ├── displaySettings: [{ key, value }...]
                └── displayTemplateKey: "DefaultCard"
```

**Key questions to answer:**
1. What **content properties** does the component need? (Heading, Body, Image, Links)
2. What **display settings** should editors control? (variant, layout, icon)
3. Does the design section need **Section-level settings**? (dark background, full-width)
4. How many items appear in a row? (This is Row's `columns` setting, not the component)

**Example:** The Features section in `index.html` has:
- **Section**: cream background, standard padding
- **Row**: 3 columns, medium gap (`repeat(auto-fit, minmax(320px, 1fr))`)
- **Column**: auto span
- **Card Component**: icon, heading, body text

The Card component only handles its own content - the grid layout comes from Row.

## Workflow: Design to Component

### Step 1: Read the Design HTML

```bash
# Always start by reading the exact HTML from the design file
Read design/Brightstream-bank/index.html  # or personal.html, business.html, etc.
```

### Step 2: Extract the Exact Section

Identify the section by class name. **Copy the complete HTML block including:**
- All nested elements
- All CSS classes
- All inline styles
- All SVG paths
- All data attributes

### Step 3: Analyze the CSS

Read the `<style>` block to understand:
- Exact pixel/rem values for padding, margins, gaps
- Color variable mappings (--midnight, --gold, etc.)
- Font sizes and weights
- Hover/animation effects

### Step 4: Create the Astro Component

**The component should use the SAME HTML structure** with these adaptations:

1. **Replace hardcoded text** with `{data.PropertyName}`
2. **Replace hardcoded images** with `{imageUrl}`
3. **Map CSS classes** to Tailwind equivalents or custom classes
4. **Add `data-epi-block-id`** for CMS editing

## CSS to Tailwind Mapping

### Brightstream Color Variables

```css
/* Design */                    /* Tailwind (defined in global.css) */
var(--midnight)     #0a1628  →  text-midnight, bg-midnight
var(--navy)         #1a2942  →  text-navy, bg-navy
var(--sage)         #8b9d83  →  text-sage, bg-sage
var(--cream)        #f8f6f1  →  text-cream, bg-cream
var(--gold)         #d4af37  →  text-gold, bg-gold
var(--warm-white)   #fefdfb  →  text-warm-white, bg-warm-white
var(--slate)        #64748b  →  text-slate, bg-slate
var(--deep-teal)    #0d4d56  →  text-deep-teal, bg-deep-teal
```

### Spacing Mapping

```css
/* Design */              /* Tailwind */
padding: 3rem 2.5rem  →  p-12 px-10 (or custom: p-[3rem] px-[2.5rem])
gap: 3rem             →  gap-12 (or gap-[3rem])
margin-bottom: 2rem   →  mb-8 (or mb-[2rem])
padding: 6rem 5%      →  py-24 px-[5%] (section standard)
```

### Border Radius Mapping

```css
/* Design */              /* Tailwind */
border-radius: 25px   →  rounded-[25px]
border-radius: 30px   →  rounded-[30px]
border-radius: 50px   →  rounded-full
border-radius: 20px   →  rounded-[20px]
```

### Typography Mapping

```css
/* Design */                              /* Tailwind */
font-family: 'Playfair Display'       →  font-heading
font-family: 'Jost'                   →  font-sans (default)
font-size: clamp(3rem, 7vw, 6rem)     →  text-display (custom) or text-[clamp(3rem,7vw,6rem)]
font-size: 1.8rem                     →  text-[1.8rem] or text-card-title (custom)
letter-spacing: 3px                   →  tracking-[3px]
text-transform: uppercase             →  uppercase
font-weight: 700                      →  font-bold
font-weight: 300                      →  font-light
```

## Example: Feature Card Implementation

### Step 1: Source HTML from Design

```html
<!-- From design/Brightstream-bank/index.html lines 991-1000 -->
<div class="feature-card">
    <div class="feature-icon">
        <svg viewBox="0 0 24 24">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
    </div>
    <h3>Fort Knox Security</h3>
    <p>Military-grade encryption and biometric authentication protect your assets 24/7...</p>
</div>
```

### Step 2: Source CSS from Design

```css
/* From design/Brightstream-bank/index.html <style> block */
.feature-card {
    background: var(--warm-white);
    padding: 3rem 2.5rem;
    border-radius: 20px;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
}

.feature-card:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, var(--gold), var(--sage));
    transform: scaleX(0);
    transition: transform 0.5s ease;
    transform-origin: left;
}

.feature-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 30px 60px rgba(10, 22, 40, 0.1);
}

.feature-card:hover:before {
    transform: scaleX(1);
}

.feature-icon {
    width: 70px;
    height: 70px;
    background: linear-gradient(135deg, var(--midnight), var(--deep-teal));
    border-radius: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 2rem;
}

.feature-icon svg {
    width: 32px;
    height: 32px;
    stroke: var(--gold);
    fill: none;
    stroke-width: 2;
}

.feature-card h3 {
    font-family: 'Playfair Display', serif;
    font-size: 1.8rem;
    font-weight: 600;
    color: var(--midnight);
    margin-bottom: 1rem;
}

.feature-card p {
    color: var(--slate);
    line-height: 1.8;
    font-weight: 300;
}
```

### Step 3: Create Component with Exact Structure

```astro
---
/**
 * Card Component - Feature Variant
 * HTML structure preserved from design/Brightstream-bank/index.html
 */
import type { CardFragment } from '../../../../__generated/sdk';

interface Props {
  data: { component: CardFragment };
}

const { data } = Astro.props;
const element = data?.component;
const heading = element?.Heading || '';
const body = element?.Body?.html || '';
const iconSvg = element?.Icon || ''; // SVG path from CMS or display setting
---

<!--
  Structure matches: design/Brightstream-bank/index.html .feature-card
  CSS values preserved via Tailwind custom classes in global.css
-->
<div class="card-feature group">
  {/* Icon container - 70px, gradient bg, 18px radius */}
  {iconSvg && (
    <div class="icon-container-gradient">
      <Fragment set:html={iconSvg} />
    </div>
  )}

  {/* Heading - Playfair 1.8rem semibold midnight */}
  {heading && (
    <h3 class="text-card-title text-midnight mb-4">{heading}</h3>
  )}

  {/* Body - Slate, light weight, 1.8 line-height */}
  {body && (
    <p class="text-slate font-light leading-relaxed" set:html={body} />
  )}
</div>

<style>
  /* Hover effects require pseudo-elements - keep in component style */
  .card-feature {
    @apply relative overflow-hidden bg-warm-white p-12 px-10 rounded-[20px];
    @apply transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)];
  }

  .card-feature::before {
    content: '';
    @apply absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold to-sage;
    @apply scale-x-0 transition-transform duration-500 origin-left;
  }

  .card-feature:hover {
    @apply -translate-y-2.5;
    box-shadow: 0 30px 60px rgba(10, 22, 40, 0.1);
  }

  .card-feature:hover::before {
    @apply scale-x-100;
  }
</style>
```

## Verification Checklist

Before marking implementation complete, verify:

### HTML Structure
- [ ] Element hierarchy matches design exactly
- [ ] Class names map correctly to design classes
- [ ] All nested elements are present

### Exact Values
- [ ] Padding values match (3rem 2.5rem, not "close enough")
- [ ] Border radius matches (20px, 25px, etc.)
- [ ] Gap/spacing matches design
- [ ] Font sizes match (1.8rem, clamp values)

### Visual Fidelity
- [ ] Colors match CSS variables
- [ ] Hover effects replicate exactly
- [ ] Animations have same duration/easing
- [ ] Shadows match design

### Content Binding
- [ ] All text content comes from CMS props
- [ ] Images/icons are replaceable via CMS
- [ ] Links are configurable

## Common Mistakes to Avoid

### 1. Approximating Values

```css
/* WRONG - approximating */
padding: 2rem;  /* Design says 3rem 2.5rem */
border-radius: 16px;  /* Design says 20px */

/* CORRECT - exact values */
padding: 3rem 2.5rem;
border-radius: 20px;
```

### 2. Changing HTML Structure

```html
<!-- WRONG - restructured -->
<div class="wrapper">
  <div class="icon-wrapper">
    <span class="icon">{icon}</span>
  </div>
</div>

<!-- CORRECT - preserves design structure -->
<div class="feature-card">
  <div class="feature-icon">
    <svg>...</svg>
  </div>
</div>
```

### 3. Missing Pseudo-Elements

```css
/* WRONG - forgot the gold top border on hover */
.feature-card:hover {
  transform: translateY(-10px);
}

/* CORRECT - includes the ::before gradient border */
.feature-card::before {
  /* gradient bar that scales on hover */
}
.feature-card:hover::before {
  transform: scaleX(1);
}
```

### 4. Using Generic Tailwind Instead of Exact Values

```html
<!-- WRONG - using standard Tailwind sizes -->
<div class="p-8 rounded-2xl gap-6">

<!-- CORRECT - using exact design values -->
<div class="p-[3rem] px-[2.5rem] rounded-[20px] gap-[3rem]">
```

## Component Props Interface

Every component receives these props from the Visual Builder rendering pipeline:

```typescript
interface Props {
  data: {
    component: ComponentFragment;  // CMS content (Heading, Body, Image, etc.)
    displaySettings: DisplaySettingsFragment[];  // Component-level display settings
    displayTemplateKey: string;  // e.g., "DefaultCard", "FeatureCard"
  };
  contentPayload?: {
    locale: string;
    isPreview: boolean;
  };
}
```

**Accessing data in the component:**

```typescript
const { data, contentPayload } = Astro.props;
const element = data?.component;
const displaySettings = data?.displaySettings || [];

// Content from CMS
const heading = element?.Heading || '';
const body = element?.Body?.html || '';
const imageUrl = element?.Image?.url?.default || '';
const links = element?.Links || [];

// Display settings (from .types.ts displayTemplate)
const settings = Object.fromEntries(
  displaySettings.map(s => [s.key, s.value])
);
const variant = settings['variant'] || 'default';
const icon = settings['icon'] || 'none';
```

## File Output Structure

When implementing a component, create:

```
src/cms/components/ComponentNameComponent/
├── ComponentName.astro       # Uses exact design HTML
├── ComponentName.types.ts    # CMS content type + display template
└── componentName.graphql     # GraphQL fragment
```

## Related Skills

- **cms-component-builder**: After implementing visual, use this to create .types.ts and .graphql
- **visual-builder-compositions**: For Section/Row/Column wrapper structure
- **cms-design-matcher**: To verify implementation matches CMS configuration

## Design Files Reference

| File | Key Sections |
|------|--------------|
| `design/Brightstream-bank/index.html` | Hero, Features (6 cards), Image Banner, Products, Trust, Stats, CTA, Footer |
| `design/Brightstream-bank/personal.html` | Hero, Products Grid, Comparison Table, Features |
| `design/Brightstream-bank/business.html` | Hero, Services Grid, Feature Items |
| `design/Brightstream-bank/wealth.html` | Hero, Services, Trust, Stats |
| `design/Brightstream-bank/about.html` | Hero, Story, Values, Stats, Timeline |
| `design/Brightstream-bank/articles.html` | Hero, Article Grid, Newsletter |
