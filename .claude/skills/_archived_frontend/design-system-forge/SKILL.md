---
name: design-system-forge
description: Create and maintain professional design systems with Tailwind CSS configuration, design tokens, typography scales, color palettes, and component specifications. Use when starting a new project, setting up design foundations, creating Tailwind configs, defining color schemes, establishing typography systems, or building component libraries. Essential foundation for all web design work.
---

# Design System Forge

Create cohesive, professional design systems that prevent generic AI aesthetics through intentional, systematic design decisions.

## Quick Start

```
User: "Set up a design system for my SaaS dashboard"

1. Gather context: industry, brand colors (if any), mood/tone
2. Generate color palette with semantic naming
3. Create typography scale with font pairing
4. Define spacing and sizing system
5. Output tailwind.config.js + design tokens document
```

## Core Workflow

### Step 1: Discovery Questions

Before generating, gather:
- **Industry/Domain**: Finance, healthcare, creative, etc.
- **Brand colors**: Existing colors or preferences (avoid defaulting to blue/purple)
- **Mood**: Professional, playful, minimal, bold, luxurious
- **Reference sites**: Any inspiration or competitors

### Step 2: Color System

Generate a complete semantic color palette:

```javascript
// tailwind.config.js colors structure
colors: {
  // Brand colors (primary actions, key UI)
  primary: {
    50: '#f0fdf4',   // Backgrounds
    100: '#dcfce7',  // Hover backgrounds
    200: '#bbf7d0',  // Borders
    300: '#86efac',  // Disabled states
    400: '#4ade80',  // Icons
    500: '#22c55e',  // Default
    600: '#16a34a',  // Hover
    700: '#15803d',  // Active/pressed
    800: '#166534',  // Text on light
    900: '#14532d',  // Headings
    950: '#052e16',  // High contrast
  },
  // Neutral (text, backgrounds, borders)
  neutral: { /* 50-950 scale */ },
  // Semantic colors
  success: { /* green scale */ },
  warning: { /* amber scale */ },
  error: { /* red scale */ },
  info: { /* blue scale */ },
}
```

**Anti-generic rules:**
- Never default to blue (#3B82F6) or purple (#8B5CF6) as primary
- Ask for brand context before suggesting colors
- Use warm neutrals (slate, stone) over pure grays for approachable feel
- Use cool neutrals (gray, zinc) for technical/professional feel

### Step 3: Typography System

```javascript
// tailwind.config.js typography
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
  display: ['Cal Sans', 'Inter', 'sans-serif'], // For headings
  mono: ['JetBrains Mono', 'monospace'],
},
fontSize: {
  'xs': ['0.75rem', { lineHeight: '1rem' }],
  'sm': ['0.875rem', { lineHeight: '1.25rem' }],
  'base': ['1rem', { lineHeight: '1.5rem' }],
  'lg': ['1.125rem', { lineHeight: '1.75rem' }],
  'xl': ['1.25rem', { lineHeight: '1.75rem' }],
  '2xl': ['1.5rem', { lineHeight: '2rem' }],
  '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
  '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
  '5xl': ['3rem', { lineHeight: '1.1' }],
  '6xl': ['3.75rem', { lineHeight: '1.1' }],
},
```

**Font pairing guidance:** See [references/typography-pairings.md](references/typography-pairings.md)

### Step 4: Spacing & Sizing

```javascript
// Consistent spacing scale
spacing: {
  'px': '1px',
  '0.5': '0.125rem',  // 2px
  '1': '0.25rem',     // 4px
  '1.5': '0.375rem',  // 6px
  '2': '0.5rem',      // 8px
  '2.5': '0.625rem',  // 10px
  '3': '0.75rem',     // 12px
  '4': '1rem',        // 16px - base unit
  '5': '1.25rem',     // 20px
  '6': '1.5rem',      // 24px
  '8': '2rem',        // 32px
  '10': '2.5rem',     // 40px
  '12': '3rem',       // 48px
  '16': '4rem',       // 64px
  '20': '5rem',       // 80px
  '24': '6rem',       // 96px
},
borderRadius: {
  'none': '0',
  'sm': '0.25rem',    // 4px - subtle
  'DEFAULT': '0.5rem', // 8px - default
  'md': '0.625rem',   // 10px
  'lg': '0.75rem',    // 12px
  'xl': '1rem',       // 16px - cards
  '2xl': '1.5rem',    // 24px - modals
  'full': '9999px',   // Pills
},
```

### Step 5: Shadow System

```javascript
boxShadow: {
  'xs': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  'sm': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  'DEFAULT': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  'md': '0 6px 12px -2px rgb(0 0 0 / 0.1), 0 3px 6px -3px rgb(0 0 0 / 0.1)',
  'lg': '0 10px 24px -3px rgb(0 0 0 / 0.1), 0 4px 8px -4px rgb(0 0 0 / 0.1)',
  'xl': '0 20px 40px -5px rgb(0 0 0 / 0.1), 0 8px 16px -6px rgb(0 0 0 / 0.1)',
  'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  'none': 'none',
},
```

## Output Format

Generate two files:

### 1. tailwind.config.js
Complete, production-ready Tailwind configuration.

### 2. design-tokens.md
Human-readable documentation:
- Color palette with use cases
- Typography scale with examples
- Spacing guidelines
- Component patterns

## Component Specifications

For each core component, define:

```markdown
## Button Component

### Variants
- Primary: Brand action (submit, save, confirm)
- Secondary: Alternative action (cancel, back)
- Ghost: Tertiary action (less emphasis)
- Destructive: Dangerous action (delete)

### Sizes
- sm: h-8 px-3 text-sm (compact UIs)
- md: h-10 px-4 text-base (default)
- lg: h-12 px-6 text-lg (CTAs)

### States
- Default, Hover, Active, Focus, Disabled, Loading

### Specs
- Border radius: rounded-lg (0.5rem)
- Font weight: font-medium
- Transition: transition-colors duration-150
```

See [references/component-specs.md](references/component-specs.md) for full component library specifications.

## Dark Mode Strategy

```javascript
// tailwind.config.js
darkMode: 'class', // or 'media' for system preference

// Color approach: semantic tokens
colors: {
  background: {
    DEFAULT: 'white',
    dark: '#0a0a0a',
  },
  foreground: {
    DEFAULT: '#171717',
    dark: '#fafafa',
  },
  // ... semantic mappings
}
```

## References

- [references/typography-pairings.md](references/typography-pairings.md) - Font combination guide
- [references/component-specs.md](references/component-specs.md) - Component specifications
- [references/color-palettes.md](references/color-palettes.md) - Curated non-generic palettes
