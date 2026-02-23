---
id: story-3.10
epic: 3
title: Divider Component
status: draft
priority: medium
points: 1
assignee: ''
tags: [component, divider, layout, visual]
created: 2025-12-11
---

# Story 3.10: Divider Component

## User Story

As a **content editor**,
I want **visual dividers to separate content sections**,
So that **I can create clear visual hierarchy on pages**.

## Requirements Covered

- **FR19**: Divider provides visual separation with style options

## Acceptance Criteria

### AC 3.10.1: Basic Rendering

**Given** Divider content from the CMS
**When** the Divider component renders
**Then** a horizontal line is displayed

### AC 3.10.2: Solid Style

**Given** style setting of "solid" (default)
**When** the Divider renders
**Then** a solid line is displayed with neutral-300 color

### AC 3.10.3: Dashed Style

**Given** style setting of "dashed"
**When** the Divider renders
**Then** a dashed line is displayed

### AC 3.10.4: Gradient Style

**Given** style setting of "gradient"
**When** the Divider renders
**Then** a gradient line fades from transparent to gold to transparent

### AC 3.10.5: Small Spacing

**Given** spacing setting of "small"
**When** the Divider renders
**Then** vertical margin is 16px (space-4)

### AC 3.10.6: Medium Spacing

**Given** spacing setting of "medium" (default)
**When** the Divider renders
**Then** vertical margin is 32px (space-8)

### AC 3.10.7: Large Spacing

**Given** spacing setting of "large"
**When** the Divider renders
**Then** vertical margin is 48px (space-12)

## Technical Notes

### Design Component (src/design/components/Divider.astro)

```astro
---
import type { DividerProps } from '../types';

const {
  style = 'solid',
  spacing = 'medium',
} = Astro.props as DividerProps;

// Spacing classes
const spacingClasses: Record<string, string> = {
  small: 'my-4',
  medium: 'my-8',
  large: 'my-12',
};

// Style-specific classes and rendering
const styleConfig: Record<string, { class: string; useGradient: boolean }> = {
  solid: {
    class: 'border-t border-base-300',
    useGradient: false,
  },
  dashed: {
    class: 'border-t border-dashed border-base-300',
    useGradient: false,
  },
  gradient: {
    class: 'h-px',
    useGradient: true,
  },
};

const config = styleConfig[style] || styleConfig.solid;
const spacingClass = spacingClasses[spacing] || spacingClasses.medium;
---

{config.useGradient ? (
  <div
    class={`${spacingClass} ${config.class}`}
    style="background: linear-gradient(90deg, transparent, #D4AF37 50%, transparent)"
    role="separator"
    aria-orientation="horizontal"
  ></div>
) : (
  <hr
    class={`${spacingClass} ${config.class}`}
    role="separator"
    aria-orientation="horizontal"
  />
)}
```

### CMS Wrapper (src/components/cms/Divider.astro)

```astro
---
import DividerDesign from '../../design/components/Divider.astro';

interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;

const props = {
  style: content.displaySettings?.style || content.style || 'solid',
  spacing: content.displaySettings?.spacing || content.spacing || 'medium',
};
---

<DividerDesign {...props} />
```

### Visual Reference

**Solid:**
```
─────────────────────────────────────────────────────
```

**Dashed:**
```
- - - - - - - - - - - - - - - - - - - - - - - - - - -
```

**Gradient (Gold):**
```
░░░░░░░░░░░▓▓▓▓▓▓███████████▓▓▓▓▓▓░░░░░░░░░░░
```

### Spacing Visual

| Spacing | Margin | Total Height |
|---------|--------|--------------|
| small | 16px top + 16px bottom | 32px |
| medium | 32px top + 32px bottom | 64px |
| large | 48px top + 48px bottom | 96px |

### Accessibility

- Uses `role="separator"` for screen readers
- `aria-orientation="horizontal"` indicates direction
- Decorative element that provides visual structure

## Tasks/Subtasks

### Task 1: Create Design Component [AC 3.10.1]
- [ ] Create `src/design/components/Divider.astro`
- [ ] Import DividerProps from types
- [ ] Accept style and spacing props

### Task 2: Implement Solid Style [AC 3.10.2]
- [ ] border-t border-base-300
- [ ] Use `<hr>` element
- [ ] Default style option

### Task 3: Implement Dashed Style [AC 3.10.3]
- [ ] border-t border-dashed border-base-300
- [ ] Use `<hr>` element

### Task 4: Implement Gradient Style [AC 3.10.4]
- [ ] Use `<div>` with h-px
- [ ] Linear gradient from transparent to gold to transparent
- [ ] Gold color: #D4AF37

### Task 5: Implement Spacing Options [AC 3.10.5, AC 3.10.6, AC 3.10.7]
- [ ] small: my-4 (16px)
- [ ] medium: my-8 (32px) - default
- [ ] large: my-12 (48px)

### Task 6: Implement Accessibility
- [ ] Add role="separator"
- [ ] Add aria-orientation="horizontal"

### Task 7: Create CMS Wrapper
- [ ] Create `src/components/cms/Divider.astro`
- [ ] Map displaySettings to design props

### Task 8: Add to Design Gallery
- [ ] Show all 3 style options
- [ ] Show all 3 spacing options

## Dev Notes

### Architecture Context
- Divider is a simple visual component
- Used to create visual separation between sections
- No complex logic or interactivity

### Implementation Pattern
```astro
{config.useGradient ? (
  <div
    style="background: linear-gradient(90deg, transparent, #D4AF37 50%, transparent)"
    role="separator"
  />
) : (
  <hr class={styleClass} role="separator" />
)}
```

### Testing Approach
- Visual testing of all styles
- Visual testing of all spacing options
- Verify accessibility attributes

## Dependencies

- **Blocked by**: Story 1.2 (Theme for colors)
- **Blocks**: None
- **Can parallel with**: All other Epic 3 components

## Definition of Done

- [ ] `src/design/components/Divider.astro` created
- [ ] `src/components/cms/Divider.astro` wrapper created
- [ ] Three style options work (solid, dashed, gradient)
- [ ] Three spacing options work (small, medium, large)
- [ ] Gradient uses gold (#D4AF37) color
- [ ] ARIA attributes for accessibility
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
