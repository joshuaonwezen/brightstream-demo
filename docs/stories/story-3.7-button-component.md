---
id: story-3.7
epic: 3
title: Button Component
status: draft
priority: critical
points: 2
assignee: ''
tags: [component, button, design-first, interactive]
created: 2025-12-11
---

# Story 3.7: Button Component

## User Story

As a **content editor**,
I want **buttons with multiple style variants**,
So that **I can create appropriate visual hierarchy for different actions**.

## Requirements Covered

- **FR16**: Button supports primary, secondary, ghost, outline styles
- **UX**: Section 8.2 (Form Pattern - Button Hierarchy)

## Acceptance Criteria

### AC 3.7.1: Basic Rendering

**Given** Button content from the CMS
**When** the Button component renders
**Then** the button displays with the specified text and link

### AC 3.7.2: Primary Style

**Given** style setting of "primary"
**When** the Button renders
**Then** the button has gold background (#D4AF37) with dark text
**And** hover state darkens the background slightly

### AC 3.7.3: Secondary Style

**Given** style setting of "secondary"
**When** the Button renders
**Then** the button has navy background (#1E3A5F) with white text

### AC 3.7.4: Ghost Style

**Given** style setting of "ghost"
**When** the Button renders
**Then** the button has transparent background with navy text
**And** hover state adds a light background

### AC 3.7.5: Outline Style

**Given** style setting of "outline"
**When** the Button renders
**Then** the button has transparent background with navy border and text
**And** hover state fills the background with navy

### AC 3.7.6: Size Variants

**Given** size setting of "sm", "md" (default), or "lg"
**When** the Button renders
**Then** padding and font size adjust accordingly

### AC 3.7.7: Hover Animation

**Given** user hovers over the button
**When** the hover animation plays
**Then** the button scales to 1.02 with shadow lift (150ms ease-out)

### AC 3.7.8: Focus State

**Given** the button has focus
**When** keyboard navigation is used
**Then** a 2px gold focus ring is visible with 2px offset

### AC 3.7.9: External Link

**Given** external prop is true
**When** the Button renders as a link
**Then** `target="_blank"` and `rel="noopener noreferrer"` are set

### AC 3.7.10: Touch Target

**Given** a mobile device
**When** the Button renders
**Then** the button has minimum 44px height for touch accessibility

## Technical Notes

### Design Component (src/design/components/Button.astro)

```astro
---
import type { ButtonProps } from '../types';

const {
  text,
  href,
  style = 'primary',
  size = 'md',
  external = false,
} = Astro.props as ButtonProps;

// Style classes
const styleClasses: Record<string, string> = {
  primary: 'bg-secondary text-secondary-content hover:bg-secondary-focus',
  secondary: 'bg-primary text-primary-content hover:bg-primary-focus',
  ghost: 'bg-transparent text-primary hover:bg-base-200',
  outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-content',
};

// Size classes
const sizeClasses: Record<string, string> = {
  sm: 'px-4 py-2 text-sm min-h-[36px]',
  md: 'px-6 py-3 text-base min-h-[44px]',
  lg: 'px-8 py-4 text-lg min-h-[52px]',
};

// Build class string
const classes = [
  'inline-flex items-center justify-center font-semibold rounded-md',
  'transition-all duration-150 ease-out',
  'hover:scale-[1.02] hover:shadow-md',
  'focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2',
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
  styleClasses[style] || styleClasses.primary,
  sizeClasses[size] || sizeClasses.md,
].join(' ');

// External link attributes
const externalAttrs = external ? {
  target: '_blank',
  rel: 'noopener noreferrer',
} : {};
---

{href ? (
  <a href={href} class={classes} {...externalAttrs}>
    {text}
    {external && (
      <svg class="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    )}
  </a>
) : (
  <button type="button" class={classes}>
    {text}
  </button>
)}
```

### CMS Wrapper (src/components/cms/Button.astro)

```astro
---
import ButtonDesign from '../../design/components/Button.astro';
import { mapButtonContent } from '../../lib/cms/mappers/button';

interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;
const props = mapButtonContent(content);
---

<ButtonDesign {...props} />
```

### Mapper (src/lib/cms/mappers/button.ts)

```typescript
import type { ButtonProps } from '../../../design/types';

export function mapButtonContent(cmsContent: any): ButtonProps {
  return {
    text: cmsContent.text || cmsContent.label || '',
    href: cmsContent.href || cmsContent.url || cmsContent.link || undefined,
    style: cmsContent.style || cmsContent.variant || 'primary',
    size: cmsContent.size || 'md',
    external: cmsContent.target === '_blank' || cmsContent.external || false,
  };
}
```

### Style Visual Reference

| Style | Normal | Hover |
|-------|--------|-------|
| **Primary** | Gold bg, dark text | Darker gold bg |
| **Secondary** | Navy bg, white text | Darker navy bg |
| **Ghost** | Transparent, navy text | Light gray bg |
| **Outline** | Navy border, navy text | Navy bg, white text |

### Size Dimensions

| Size | Padding | Font | Min Height |
|------|---------|------|------------|
| sm | 16px 8px | 14px | 36px |
| md | 24px 12px | 16px | 44px |
| lg | 32px 16px | 18px | 52px |

### CSS Custom Properties

```css
/* Focus ring uses gold color */
--focus-ring-color: var(--color-secondary); /* #D4AF37 */
--focus-ring-offset: 2px;
--focus-ring-width: 2px;

/* Hover animation */
--button-hover-scale: 1.02;
--button-transition-duration: 150ms;
```

## Tasks/Subtasks

### Task 1: Create Design Component [AC 3.7.1]
- [ ] Create `src/design/components/Button.astro`
- [ ] Import ButtonProps from types
- [ ] Accept text, href, style, size, external props

### Task 2: Implement Style Variants [AC 3.7.2, AC 3.7.3, AC 3.7.4, AC 3.7.5]
- [ ] primary: gold background (#D4AF37), dark text
- [ ] secondary: navy background (#1E3A5F), white text
- [ ] ghost: transparent, navy text, hover bg
- [ ] outline: navy border, navy text, hover fill

### Task 3: Implement Size Variants [AC 3.7.6]
- [ ] sm: px-4 py-2 text-sm min-h-[36px]
- [ ] md: px-6 py-3 text-base min-h-[44px]
- [ ] lg: px-8 py-4 text-lg min-h-[52px]

### Task 4: Implement Hover Animation [AC 3.7.7]
- [ ] Scale to 1.02 on hover
- [ ] Add shadow-md on hover
- [ ] Duration: 150ms ease-out

### Task 5: Implement Focus State [AC 3.7.8]
- [ ] 2px gold focus ring
- [ ] 2px offset from button
- [ ] Use focus:ring-2 focus:ring-secondary

### Task 6: Implement External Links [AC 3.7.9]
- [ ] Check external prop
- [ ] Add target="_blank" when true
- [ ] Add rel="noopener noreferrer"
- [ ] Add external link icon

### Task 7: Touch Target [AC 3.7.10]
- [ ] Minimum 44px height on all sizes
- [ ] Test on mobile device/emulator

### Task 8: Render as Link or Button
- [ ] If href provided, render as `<a>`
- [ ] If no href, render as `<button>`

### Task 9: Create CMS Wrapper
- [ ] Create `src/components/cms/Button.astro`
- [ ] Create `src/lib/cms/mappers/button.ts`
- [ ] Map CMS fields to design props

### Task 10: Add to Design Gallery
- [ ] Show all 4 style variants
- [ ] Show all 3 size variants
- [ ] Show external link example

## Dev Notes

### Architecture Context
- Button is a foundational component
- Used by Hero, Card, CTA, and other components
- Must be built early in Epic 3

### Build Priority
**BUILD THIS FIRST** - Many other components depend on Button.

### Color Mapping (daisyUI)
| Style | daisyUI Classes |
|-------|-----------------|
| primary | bg-secondary text-secondary-content |
| secondary | bg-primary text-primary-content |
| ghost | bg-transparent text-primary hover:bg-base-200 |
| outline | border-2 border-primary text-primary |

### Testing Approach
- Visual testing of all variants
- Test hover and focus states
- Test touch target size
- Test external link behavior

## Dependencies

- **Blocked by**: Story 1.2 (Theme for colors)
- **Blocks**: Story 3.1 (Hero), Story 3.2 (Card), Story 3.4 (CTA)
- **Should be built early** in Epic 3

## Definition of Done

- [ ] `src/design/components/Button.astro` created
- [ ] `src/components/cms/Button.astro` wrapper created
- [ ] `src/lib/cms/mappers/button.ts` transforms CMS data
- [ ] Four style variants work (primary, secondary, ghost, outline)
- [ ] Three size variants work (sm, md, lg)
- [ ] Hover animation (scale, shadow)
- [ ] Focus ring visible (gold, 2px)
- [ ] External links open in new tab with proper rel
- [ ] Minimum 44px touch target on mobile
- [ ] Component displayed in `/design` gallery

---

## Dev Agent Record

### Implementation Plan
<!-- Dev agent will document approach here -->

### Debug Log
<!-- Dev agent will log issues/solutions here -->

### Completion Notes
<!-- Dev agent will summarize implementation here -->

---

## File List
<!-- Files created/modified during implementation -->

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
