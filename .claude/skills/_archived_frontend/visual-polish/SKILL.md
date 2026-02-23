---
name: visual-polish
description: Elevate designs from good to exceptional with advanced visual refinement techniques including shadow systems, gradient recipes, micro-interactions, spacing refinement, and visual hierarchy optimization. Use when polishing existing designs, adding premium feel, refining details before launch, or transforming generic-looking UI into distinctive, professional interfaces.
---

# Visual Polish

Transform competent designs into exceptional ones through careful attention to visual details, micro-interactions, and refined aesthetics. This skill specifically targets the differences between "good enough" and "world-class" design.

## The Polish Checklist

Run through this checklist before considering any UI complete:

### Visual Hierarchy
- [ ] Clear focal point on each screen/section
- [ ] Proper heading hierarchy (visual weight decreases with level)
- [ ] Important actions are visually prominent
- [ ] Secondary content is appropriately subdued
- [ ] Whitespace guides the eye naturally

### Spacing & Alignment
- [ ] Consistent spacing scale throughout
- [ ] Related elements grouped closer together
- [ ] Proper optical alignment (not just mathematical)
- [ ] Adequate breathing room around elements
- [ ] Grid alignment is consistent

### Color & Contrast
- [ ] Sufficient contrast for readability
- [ ] Colors serve purpose (not decorative)
- [ ] Consistent use of semantic colors
- [ ] No jarring color combinations
- [ ] Subtle color variations for depth

### Typography
- [ ] Appropriate font sizes for context
- [ ] Proper line heights for readability
- [ ] Consistent text styles
- [ ] Tight letter-spacing on headings
- [ ] No widows/orphans in key text

### Interactive States
- [ ] Hover states on all interactive elements
- [ ] Focus states for accessibility
- [ ] Active/pressed states
- [ ] Disabled states are clear
- [ ] Loading states where needed

### Micro-details
- [ ] Consistent border-radius
- [ ] Appropriate shadows for elevation
- [ ] Smooth transitions
- [ ] Icons are optically aligned
- [ ] Proper image aspect ratios

## Shadow System

### Elevation Scale
```javascript
// tailwind.config.js
boxShadow: {
  // Level 0: Flat (no shadow)
  'none': 'none',

  // Level 1: Subtle lift (cards, inputs)
  'xs': '0 1px 2px 0 rgb(0 0 0 / 0.05)',

  // Level 2: Light elevation (hovered cards)
  'sm': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',

  // Level 3: Medium elevation (dropdowns, popovers)
  'DEFAULT': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',

  // Level 4: High elevation (modals, dialogs)
  'md': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',

  // Level 5: Floating (toasts, sticky elements)
  'lg': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',

  // Level 6: Maximum elevation
  'xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',

  // Colored shadows (for buttons, cards)
  'primary': '0 4px 14px 0 rgb(var(--color-primary-500) / 0.25)',
  'glow': '0 0 20px 0 rgb(var(--color-primary-500) / 0.3)',
}
```

### Shadow Usage Guidelines
```tsx
// Cards: xs at rest, sm on hover
<div className="shadow-xs hover:shadow-sm transition-shadow">

// Buttons with colored shadow
<button className="bg-primary-600 shadow-lg shadow-primary-600/25 hover:shadow-xl hover:shadow-primary-600/30">

// Elevated modal
<div className="shadow-xl">

// Subtle input focus glow
<input className="focus:ring-2 focus:ring-primary-500/20 focus:shadow-[0_0_0_4px_rgb(var(--color-primary-500)/0.1)]">
```

## Gradient Recipes

### Subtle Background Gradients
```tsx
// Soft radial glow (hero backgrounds)
<div className="bg-gradient-to-b from-primary-50 via-white to-white">

// Subtle mesh gradient effect
<div className="relative">
  <div className="absolute inset-0 bg-gradient-to-r from-primary-100/40 via-transparent to-secondary-100/40" />
  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/80 to-white" />
</div>

// Glass morphism
<div className="bg-white/70 backdrop-blur-lg border border-white/20">
```

### Button Gradients (Use Sparingly)
```tsx
// Premium CTA button
<button className="bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600">

// Shiny button effect
<button className="relative overflow-hidden bg-primary-600">
  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
  Button text
</button>
```

### Text Gradients
```tsx
// Gradient text (use for emphasis only)
<span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
  Highlighted text
</span>
```

## Micro-Interactions

### Button Interactions
```tsx
// Scale + shadow on hover
<button className="
  transform transition-all duration-150
  hover:scale-[1.02] hover:shadow-md
  active:scale-[0.98] active:shadow-sm
">

// Subtle lift effect
<button className="
  transform transition-all duration-150
  hover:-translate-y-0.5 hover:shadow-md
  active:translate-y-0 active:shadow-sm
">
```

### Card Interactions
```tsx
// Hover lift
<div className="
  transform transition-all duration-200
  hover:-translate-y-1 hover:shadow-lg
">

// Border highlight on hover
<div className="
  border border-neutral-200
  hover:border-primary-300
  transition-colors duration-150
">

// Subtle background change
<div className="
  bg-white hover:bg-neutral-50
  transition-colors duration-150
">
```

### Link & Text Interactions
```tsx
// Underline animation
<a className="relative inline-block">
  Link text
  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-200" />
</a>

// Color transition
<a className="text-neutral-600 hover:text-primary-600 transition-colors duration-150">
```

### Icon Interactions
```tsx
// Rotate on hover
<button className="group">
  <SettingsIcon className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
</button>

// Scale on hover
<button className="group">
  <HeartIcon className="h-5 w-5 group-hover:scale-110 transition-transform duration-150" />
</button>
```

## Spacing Refinement

### Optical Adjustments
```tsx
// Icons often need visual centering, not mathematical
<button className="flex items-center gap-2">
  <ArrowRightIcon className="h-5 w-5 translate-x-px" /> {/* Nudge for optical balance */}
  Continue
</button>

// Play icons need rightward adjustment
<button className="flex items-center justify-center w-12 h-12 rounded-full bg-white">
  <PlayIcon className="h-5 w-5 translate-x-0.5" /> {/* Optical centering */}
</button>
```

### Spacing Rhythm
```tsx
// Consistent section spacing
<section className="py-16 md:py-24"> {/* Generous vertical rhythm */}
  <div className="space-y-12"> {/* Consistent internal spacing */}
    <header className="space-y-4"> {/* Tighter related content */}
      <h2>Heading</h2>
      <p>Description</p>
    </header>
    <div className="grid gap-6"> {/* Grid items */}
      {/* Content */}
    </div>
  </div>
</section>
```

### Touch Target Sizing
```tsx
// Minimum 44px touch targets
<button className="p-3"> {/* 12px padding on 20px icon = 44px */}
  <Icon className="h-5 w-5" />
</button>

// Expanded hit area for small visual elements
<button className="relative p-2">
  <span className="absolute inset-[-8px]" /> {/* Expanded touch target */}
  <Icon className="h-4 w-4" />
</button>
```

## Typography Polish

### Heading Refinements
```tsx
// Tighter letter-spacing for headings
<h1 className="text-4xl font-bold tracking-tight"> {/* -0.025em */}

// Balanced line length
<h2 className="text-2xl font-bold max-w-[20ch]"> {/* Limit characters */}

// Proper hierarchy through weight and size
<h1 className="text-4xl font-bold">Primary</h1>
<h2 className="text-2xl font-semibold">Secondary</h2>
<h3 className="text-xl font-medium">Tertiary</h3>
```

### Body Text Refinements
```tsx
// Optimal reading width
<p className="max-w-prose"> {/* 65ch default */}

// Improved readability
<p className="text-base leading-relaxed text-neutral-600">

// Subtle text hierarchy
<p className="text-neutral-900">Primary text</p>
<p className="text-neutral-600">Secondary text</p>
<p className="text-neutral-400">Tertiary text</p>
```

## Animation Timing

### Recommended Durations
```javascript
// tailwind.config.js
transitionDuration: {
  '75': '75ms',   // Micro-interactions (color changes)
  '150': '150ms', // Standard interactions (hovers)
  '200': '200ms', // Element transitions
  '300': '300ms', // Modal/panel transitions
  '500': '500ms', // Large layout changes
  '700': '700ms', // Complex animations
}
```

### Easing Functions
```javascript
transitionTimingFunction: {
  'DEFAULT': 'cubic-bezier(0.4, 0, 0.2, 1)', // Standard ease
  'in': 'cubic-bezier(0.4, 0, 1, 1)',        // Accelerate
  'out': 'cubic-bezier(0, 0, 0.2, 1)',       // Decelerate
  'bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)', // Playful
}
```

## Before/After Examples

### Generic → Polished Button
```tsx
// Before: Generic
<button className="bg-blue-500 text-white px-4 py-2 rounded">
  Click me
</button>

// After: Polished
<button className="
  px-5 py-2.5
  text-sm font-medium text-white
  bg-primary-600
  rounded-lg
  shadow-sm shadow-primary-600/20
  hover:bg-primary-700 hover:shadow-md hover:shadow-primary-600/25
  active:bg-primary-800 active:shadow-sm
  focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
  transition-all duration-150
">
  Click me
</button>
```

### Generic → Polished Card
```tsx
// Before: Generic
<div className="bg-white p-4 rounded shadow">
  <h3>Title</h3>
  <p>Description</p>
</div>

// After: Polished
<div className="
  p-6
  bg-white
  rounded-xl
  border border-neutral-200/60
  shadow-sm
  hover:shadow-md hover:border-neutral-200
  transition-all duration-200
">
  <h3 className="text-lg font-semibold text-neutral-900 tracking-tight">
    Title
  </h3>
  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
    Description
  </p>
</div>
```

## Anti-Generic Patterns

### Avoid These
- Pure gray (#808080) - use warm or cool grays
- Default blue (#0000FF or #3B82F6) everywhere
- 4px border-radius on everything
- No shadows (flat) or excessive shadows
- Single hover state for all interactions
- Identical spacing everywhere

### Do These Instead
- Choose intentional neutral palette (slate, zinc, stone)
- Use a distinctive primary color with proper shades
- Vary border-radius by component type
- Use elevation system purposefully
- Craft specific hover states per element
- Use spacing rhythm (tight for related, loose for sections)
