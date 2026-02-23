---
id: story-10.8
epic: 10
title: Dark Theme Token System
status: ready
priority: high
points: 3
assignee: unassigned
tags: [styling, theme, css, design-tokens, tailwind]
created: 2026-01-15
dependencies: []
blocks: [story-10.9, story-10.10, story-10.11, story-10.12]
---

# Story 10.8: Dark Theme Token System

## User Story

As a **developer**,
I want **a CSS custom property theme system**,
So that **V2 dark theme is applied consistently across all components**.

## Requirements Covered

- **FR-3.2**: V2: Both pages use dark mode / inverted color theme
- **FR-3.5**: V2: Both pages share dark theme styling but differ in content modules
- Architecture Decision: Theme system with CSS custom properties

## Acceptance Criteria

### AC 10.8.1: Dark Theme Variables

**Given** a component is inside a `.theme-dark` container
**When** the component renders
**Then** CSS variables use dark theme values:
  - `--bg-primary: #1a1a2e`
  - `--bg-secondary: #16213e`
  - `--bg-card: #1f2937`
  - `--text-primary: #eaeaea`
  - `--text-secondary: #a0a0a0`
  - `--accent: #00d9ff`
  - `--accent-hover: #00b8d9`
  - `--border: #374151`
  - `--success: #10b981`
  - `--warning: #f59e0b`
  - `--error: #ef4444`

### AC 10.8.2: Light Theme Variables

**Given** a component is inside a `.theme-light` container
**When** the component renders
**Then** CSS variables use light theme values:
  - `--bg-primary: #ffffff`
  - `--bg-secondary: #f8f9fa`
  - `--bg-card: #ffffff`
  - `--text-primary: #1a1a2e`
  - `--text-secondary: #6c757d`
  - `--accent: #0066cc`
  - `--accent-hover: #0052a3`
  - `--border: #e5e7eb`
  - `--success: #059669`
  - `--warning: #d97706`
  - `--error: #dc2626`

### AC 10.8.3: Theme Classes Applied

**Given** the route handler determines the variant
**When** the page container renders
**Then** the appropriate theme class is applied:
  - V1/control → `.theme-light`
  - V2/variant_v2 → `.theme-dark`

### AC 10.8.4: Theme Variables Inheritance

**Given** a component uses theme variables
**When** the component is nested inside a theme container
**Then** the component inherits the theme variables
**And** no explicit theme class is needed on child components

### AC 10.8.5: Transition Support

**Given** theme variables are used
**When** they could potentially change (future feature)
**Then** appropriate CSS transitions can be applied
**And** color changes are smooth

## Technical Notes

### Theme CSS File (src/design/tokens/theme.css)

```css
/**
 * Theme Token System
 * Provides CSS custom properties for light and dark themes
 * Used by My Account A/B test variants
 */

/* ==========================================
   Light Theme (V1 Control)
   ========================================== */
.theme-light {
  /* Background colors */
  --bg-primary: #ffffff;
  --bg-secondary: #f8f9fa;
  --bg-card: #ffffff;
  --bg-hover: #f3f4f6;

  /* Text colors */
  --text-primary: #1a1a2e;
  --text-secondary: #6c757d;
  --text-muted: #9ca3af;

  /* Accent colors */
  --accent: #0066cc;
  --accent-hover: #0052a3;
  --accent-light: #e0f2fe;

  /* Border colors */
  --border: #e5e7eb;
  --border-light: #f3f4f6;

  /* Status colors */
  --success: #059669;
  --success-light: #d1fae5;
  --warning: #d97706;
  --warning-light: #fef3c7;
  --error: #dc2626;
  --error-light: #fee2e2;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);

  /* Chart colors */
  --chart-1: #0066cc;
  --chart-2: #059669;
  --chart-3: #d97706;
  --chart-4: #7c3aed;
  --chart-5: #db2777;
}

/* ==========================================
   Dark Theme (V2 Variant)
   ========================================== */
.theme-dark {
  /* Background colors */
  --bg-primary: #1a1a2e;
  --bg-secondary: #16213e;
  --bg-card: #1f2937;
  --bg-hover: #374151;

  /* Text colors */
  --text-primary: #eaeaea;
  --text-secondary: #a0a0a0;
  --text-muted: #6b7280;

  /* Accent colors */
  --accent: #00d9ff;
  --accent-hover: #00b8d9;
  --accent-light: #164e63;

  /* Border colors */
  --border: #374151;
  --border-light: #4b5563;

  /* Status colors */
  --success: #10b981;
  --success-light: #064e3b;
  --warning: #f59e0b;
  --warning-light: #78350f;
  --error: #ef4444;
  --error-light: #7f1d1d;

  /* Shadows (darker for dark mode) */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.3);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.4), 0 1px 2px -1px rgb(0 0 0 / 0.3);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.4), 0 2px 4px -2px rgb(0 0 0 / 0.3);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.4), 0 4px 6px -4px rgb(0 0 0 / 0.3);

  /* Chart colors (brighter for dark backgrounds) */
  --chart-1: #00d9ff;
  --chart-2: #10b981;
  --chart-3: #f59e0b;
  --chart-4: #a78bfa;
  --chart-5: #f472b6;
}

/* ==========================================
   Utility Classes
   ========================================== */

/* Background utilities */
.bg-theme-primary { background-color: var(--bg-primary); }
.bg-theme-secondary { background-color: var(--bg-secondary); }
.bg-theme-card { background-color: var(--bg-card); }

/* Text utilities */
.text-theme-primary { color: var(--text-primary); }
.text-theme-secondary { color: var(--text-secondary); }
.text-theme-muted { color: var(--text-muted); }
.text-theme-accent { color: var(--accent); }

/* Border utilities */
.border-theme { border-color: var(--border); }

/* Card component */
.card-theme {
  background-color: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  box-shadow: var(--shadow);
}

/* ==========================================
   Transitions (optional, for smooth theme changes)
   ========================================== */
.theme-transition {
  transition-property: background-color, border-color, color;
  transition-duration: 200ms;
  transition-timing-function: ease-in-out;
}
```

### Importing in Layout

In `src/layouts/Layout.astro` or route handler:

```astro
---
import '../design/tokens/theme.css';
---
```

Or import in global CSS:

```css
/* src/styles/global.css */
@import '../design/tokens/theme.css';
```

### Usage in Components

```astro
<!-- Using theme variables -->
<div class="card-theme p-6">
  <h2 class="text-theme-primary text-xl font-bold">Title</h2>
  <p class="text-theme-secondary">Description</p>
  <div class="border-t border-theme mt-4 pt-4">
    <span class="text-theme-accent">$1,234.56</span>
  </div>
</div>
```

```svelte
<!-- In Svelte components -->
<style>
  .container {
    background-color: var(--bg-card);
    color: var(--text-primary);
    border: 1px solid var(--border);
  }

  .amount {
    color: var(--accent);
  }

  .positive {
    color: var(--success);
  }

  .negative {
    color: var(--error);
  }
</style>
```

### Token Categories

| Category | Light | Dark | Purpose |
|----------|-------|------|---------|
| bg-primary | #ffffff | #1a1a2e | Main background |
| bg-secondary | #f8f9fa | #16213e | Page background |
| bg-card | #ffffff | #1f2937 | Card backgrounds |
| text-primary | #1a1a2e | #eaeaea | Main text |
| text-secondary | #6c757d | #a0a0a0 | Secondary text |
| accent | #0066cc | #00d9ff | Interactive elements |
| border | #e5e7eb | #374151 | Borders, dividers |
| success | #059669 | #10b981 | Positive values |
| error | #dc2626 | #ef4444 | Negative values |

## Tasks/Subtasks

### Task 1: Create Theme CSS File [AC 10.8.1, AC 10.8.2]
- [ ] Create `src/design/tokens/theme.css`
- [ ] Define `.theme-light` variables
- [ ] Define `.theme-dark` variables

### Task 2: Define All Color Tokens
- [ ] Background colors (primary, secondary, card, hover)
- [ ] Text colors (primary, secondary, muted)
- [ ] Accent colors (main, hover, light)
- [ ] Border colors (main, light)
- [ ] Status colors (success, warning, error + light variants)
- [ ] Shadow definitions
- [ ] Chart colors

### Task 3: Create Utility Classes [AC 10.8.4]
- [ ] Background utilities (.bg-theme-*)
- [ ] Text utilities (.text-theme-*)
- [ ] Border utilities (.border-theme)
- [ ] Card component (.card-theme)

### Task 4: Add Transition Support [AC 10.8.5]
- [ ] Define `.theme-transition` class
- [ ] Set appropriate transition properties

### Task 5: Import in Layout/Global CSS [AC 10.8.3]
- [ ] Import theme.css in appropriate location
- [ ] Verify cascade works correctly

### Task 6: Document Usage
- [ ] Add comments in CSS file
- [ ] Document token categories

## Dev Notes

### CSS Custom Properties Inheritance

CSS custom properties naturally inherit down the DOM tree:

```html
<div class="theme-dark">              <!-- Sets --bg-primary: #1a1a2e -->
  <div class="card">                  <!-- Inherits parent variables -->
    <span style="color: var(--text-primary)">  <!-- Uses #eaeaea -->
```

No need to pass theme prop through every component!

### Tailwind Integration

These CSS variables can be used alongside Tailwind:

```html
<div class="theme-dark p-4 rounded-lg" style="background: var(--bg-card)">
```

Or extend Tailwind config to use CSS variables (optional):

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'theme-primary': 'var(--bg-primary)',
        'theme-text': 'var(--text-primary)',
      }
    }
  }
}
```

### Why Not Tailwind Dark Mode?

Tailwind's built-in dark mode uses `dark:` prefix and requires:
- `darkMode: 'class'` config
- `.dark` class on container

We're using custom `.theme-dark` because:
1. Explicitly tied to experiment variants
2. More control over specific colors
3. Easier to maintain two distinct palettes
4. Works independently of system preference

## Dependencies

- **Blocked by**: None (independent styling story)
- **Blocks**: Stories 10.9-10.12 (V2 components depend on theme)
- **Can parallel with**: Stories 10.1-10.7 (all foundation and V1 stories)

## Definition of Done

- [ ] `src/design/tokens/theme.css` created
- [ ] `.theme-light` defines all light theme variables
- [ ] `.theme-dark` defines all dark theme variables
- [ ] All token categories covered (bg, text, accent, border, status, shadow, chart)
- [ ] Utility classes defined
- [ ] Transition support added
- [ ] CSS imported in layout/global styles
- [ ] Variables inherit correctly in nested components
- [ ] No CSS errors
- [ ] Build passes

---

## File List

- `src/design/tokens/theme.css` - Theme token definitions
- `src/layouts/Layout.astro` or `src/styles/global.css` - Import location

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
