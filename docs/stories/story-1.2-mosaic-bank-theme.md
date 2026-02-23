---
id: story-1.2
epic: 1
title: Mosaic Bank Theme Configuration
status: completed
priority: critical
points: 3
assignee: ''
tags: [foundation, theme, tailwind, daisyui]
created: 2025-12-11
---

# Story 1.2: Mosaic Bank Theme Configuration

## User Story

As a **developer**,
I want **Tailwind and daisyUI configured with the Mosaic Bank brand colors and typography**,
So that **all components automatically use the correct brand styling**.

## Requirements Covered

- **NFR**: NFR1 (Visual Impact), NFR4 (Responsiveness)
- **ADR**: ADR-010 (Tailwind + daisyUI Theme Configuration)
- **UX**: Section 4 (Visual Foundation) - complete token definitions

## Acceptance Criteria

### AC 1.2.1: Brand Colors Configured

**Given** the Astro project with Tailwind installed
**When** the theme configuration is applied
**Then** `tailwind.config.js` contains the custom Mosaic Bank color palette:
  - Primary: `#1E3A5F` (Deep Navy)
  - Secondary: `#D4AF37` (Warm Gold)
  - Accent: `#2DD4BF` (Teal)
  - Neutral: `#1F2937` (Charcoal)
  - Base-100: `#FAFAFA` (Off-white)

### AC 1.2.2: Typography Configured

**Given** the theme configuration
**When** fonts are applied
**Then** custom font families are configured:
  - Headings: `'Outfit', 'Inter', system-ui, sans-serif`
  - Body: `'Inter', system-ui, sans-serif`

### AC 1.2.3: daisyUI Theme

**Given** the Tailwind config
**When** daisyUI is configured
**Then** a `mosaic` theme is defined using brand colors
**And** `defaultTheme: 'mosaic'` is set in daisyUI config
**And** all semantic colors are mapped (primary-content, secondary-content, etc.)

### AC 1.2.4: Global Styles

**Given** the project
**When** styles are loaded
**Then** `src/styles/global.css` imports Tailwind base, components, and utilities
**And** custom CSS variables are defined for shadows, spacing, and border radius per UX spec

### AC 1.2.5: Design Tokens Export

**Given** the theme configuration
**When** a developer needs token values
**Then** CSS custom properties are available for:
  - Shadows (sm, md, lg, xl, gold)
  - Border radius (sm, md, lg, xl, full)
  - Spacing scale (1-24)

## Technical Notes

### Tailwind Config

```javascript
// tailwind.config.js
import daisyui from 'daisyui';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'mosaic-navy': '#1E3A5F',
        'mosaic-gold': '#D4AF37',
        'mosaic-teal': '#2DD4BF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        mosaic: {
          'primary': '#1E3A5F',
          'primary-content': '#FAFAFA',
          'secondary': '#D4AF37',
          'secondary-content': '#1F2937',
          'accent': '#2DD4BF',
          'accent-content': '#1F2937',
          'neutral': '#1F2937',
          'neutral-content': '#FAFAFA',
          'base-100': '#FAFAFA',
          'base-200': '#F3F4F6',
          'base-300': '#E5E7EB',
          'base-content': '#1F2937',
          'info': '#3ABFF8',
          'success': '#36D399',
          'warning': '#FBBD23',
          'error': '#F87272',
        },
      },
    ],
    defaultTheme: 'mosaic',
  },
};
```

### Global CSS

```css
/* src/styles/global.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  --shadow-gold: 0 4px 14px rgba(212, 175, 55, 0.25);

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;

  /* Animation */
  --duration-micro: 150ms;
  --duration-standard: 200ms;
  --duration-emphasis: 300ms;
}
```

## Tasks/Subtasks

### Task 1: Configure Tailwind Colors [AC 1.2.1]
- [x] Create/update CSS-first config (Tailwind v4 uses global.css @theme)
- [x] Add custom Mosaic Bank color palette (navy, gold, teal)
- [x] Extend theme with `mosaic-*` color utilities

### Task 2: Configure Typography [AC 1.2.2]
- [x] Add Outfit and Inter font families to @theme block
- [x] Define `font-heading` and `font-sans` utilities
- [x] Verify font stack fallbacks

### Task 3: Create daisyUI Theme [AC 1.2.3]
- [x] Define `mosaic` theme using @plugin "daisyui/theme"
- [x] Map all semantic colors (primary, secondary, accent, neutral, base)
- [x] Set `default: true` in theme config
- [x] Verify primary-content, secondary-content colors

### Task 4: Create Global Styles [AC 1.2.4]
- [x] Update `src/styles/global.css`
- [x] Add Tailwind v4 import (@import "tailwindcss")
- [x] Define CSS custom properties for shadows
- [x] Define CSS custom properties for border radius
- [x] Define animation duration variables

### Task 5: Verify Design Tokens [AC 1.2.5]
- [x] Confirm shadow variables (sm, md, lg, xl, gold)
- [x] Confirm radius variables (sm, md, lg, xl, full)
- [x] Test that variables are accessible in components

### Task 6: Validation
- [x] Run `npm run build` and verify theme applies
- [x] Test daisyUI button with `btn-primary` class
- [x] Confirm colors match brand specification

## Dev Notes

### Architecture Context
- Tailwind v4 with daisyUI provides the styling foundation
- daisyUI semantic colors enable consistent theming across components
- CSS custom properties allow runtime access to design tokens

### Brand Colors Reference
| Name | Hex | Usage |
|------|-----|-------|
| Primary (Navy) | #1E3A5F | Headers, links, primary buttons |
| Secondary (Gold) | #D4AF37 | CTAs, accents, highlights |
| Accent (Teal) | #2DD4BF | Supporting accents |
| Neutral | #1F2937 | Body text |
| Base-100 | #FAFAFA | Background |

### Testing Approach
- Visual verification via dev server
- No unit tests (configuration story)

## Dependencies

- **Blocked by**: Story 1.1 (Project Initialization)
- **Blocks**: All component stories (Epic 3)
- **Can parallel with**: Story 1.3, Story 1.4

## Definition of Done

- [x] CSS-first config (global.css @theme) contains all Mosaic Bank colors
- [x] Font families configured (Outfit, Inter)
- [x] daisyUI `mosaic` theme created with all semantic colors via @plugin "daisyui/theme"
- [x] `src/styles/global.css` created with Tailwind v4 imports
- [x] CSS custom properties defined for shadows and radii
- [x] Theme visible when running `npm run build`
- [x] daisyUI components use Mosaic colors by default

---

## Dev Agent Record

### Implementation Plan
Used Tailwind v4 CSS-first configuration with daisyUI 5's @plugin directive.

### Debug Log
- Tailwind v4 deprecates tailwind.config.js in favor of CSS-first @theme/@plugin
- daisyUI 5 custom themes use `@plugin "daisyui/theme"` with color variables
- Initial @plugin syntax error - nested theme definition not supported
- Fixed using separate @plugin "daisyui/theme" block with flat declarations

### Completion Notes
Theme configured using CSS-first approach:
- @import "tailwindcss" for base
- @plugin "daisyui" for component library
- @plugin "daisyui/theme" for custom mosaic theme
- @theme block for custom color utilities (mosaic-navy, mosaic-gold, mosaic-teal)
- :root for design token CSS variables

---

## File List
- src/styles/global.css (updated)
- src/pages/index.astro (updated with theme test)

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Story completed - Tailwind v4 CSS-first theme config | Dev Agent (Amelia) |
