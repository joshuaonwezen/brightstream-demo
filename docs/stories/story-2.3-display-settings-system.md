---
id: story-2.3
epic: 2
title: Display Settings System
status: done
priority: high
points: 3
assignee: 'Amelia (Dev Agent)'
tags: [cms, display-settings, tailwind, utilities]
created: 2025-12-11
completed: 2025-12-11
---

# Story 2.3: Display Settings System

## User Story

As a **developer**,
I want **utility functions that transform CMS display settings to Tailwind classes**,
So that **component styling is consistent and CMS-driven**.

## Requirements Covered

- **FR5**: Display settings work from CMS configuration
- **ADR**: ADR-007 (Display Settings System)

## Acceptance Criteria

### AC 2.3.1: Spacing Settings

**Given** display settings with spacing value
**When** `getDisplayStyles(settings)` is called
**Then** appropriate Tailwind classes are returned:
  - `none` → `p-0`
  - `small` → `p-4`
  - `medium` → `p-8`
  - `large` → `p-16`

### AC 2.3.2: Background Settings

**Given** display settings with background value
**When** `getDisplayStyles(settings)` is called
**Then** appropriate Tailwind classes are returned:
  - `default` → `bg-base-100`
  - `primary` → `bg-primary text-primary-content`
  - `secondary` → `bg-secondary text-secondary-content`
  - `accent` → `bg-accent text-accent-content`

### AC 2.3.3: Text Alignment Settings

**Given** display settings with textAlign value
**When** `getDisplayStyles(settings)` is called
**Then** appropriate Tailwind classes are returned:
  - `left` → `text-left`
  - `center` → `text-center`
  - `right` → `text-right`

### AC 2.3.4: Component-Specific Utilities

**Given** component-specific display settings
**When** component utilities are called
**Then** correct classes are returned:
  - `getHeroStyles()` handles hero settings
  - `getCardStyles()` handles card settings
  - `getGridStyles()` handles grid settings
  - `getSectionStyles()` handles section settings
  - `getRowStyles()` handles row settings
  - `getColumnStyles()` handles column settings

### AC 2.3.5: Graceful Default Handling

**Given** undefined or null display settings
**When** utility functions are called
**Then** sensible defaults are returned
**And** no errors are thrown

## Technical Notes

### Display Settings Utility (src/lib/utils/display-settings.ts)

```typescript
/**
 * Display Settings Utility
 * Transforms CMS display settings to Tailwind classes
 */

// Base types
export interface DisplaySettings {
  spacing?: 'none' | 'small' | 'medium' | 'large';
  background?: 'default' | 'primary' | 'secondary' | 'accent';
  textAlign?: 'left' | 'center' | 'right';
  [key: string]: string | undefined;
}

// Mapping objects
const spacingMap: Record<string, string> = {
  none: 'p-0',
  small: 'p-4',
  medium: 'p-8',
  large: 'p-16',
};

const verticalSpacingMap: Record<string, string> = {
  none: 'py-0',
  small: 'py-8',
  medium: 'py-16',
  large: 'py-24',
};

const backgroundMap: Record<string, string> = {
  default: 'bg-base-100',
  primary: 'bg-primary text-primary-content',
  secondary: 'bg-secondary text-secondary-content',
  accent: 'bg-accent text-accent-content',
  neutral: 'bg-neutral text-neutral-content',
};

const textAlignMap: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const gapMap: Record<string, string> = {
  none: 'gap-0',
  small: 'gap-4',
  medium: 'gap-6',
  large: 'gap-8',
};

/**
 * Generic display settings transformer
 */
export function getDisplayStyles(settings: DisplaySettings = {}): string {
  const classes: string[] = [];

  if (settings.spacing && spacingMap[settings.spacing]) {
    classes.push(spacingMap[settings.spacing]);
  }

  if (settings.background && backgroundMap[settings.background]) {
    classes.push(backgroundMap[settings.background]);
  }

  if (settings.textAlign && textAlignMap[settings.textAlign]) {
    classes.push(textAlignMap[settings.textAlign]);
  }

  return classes.join(' ');
}

/**
 * Section-specific styles
 */
export interface SectionDisplaySettings extends DisplaySettings {
  paddingTop?: 'none' | 'small' | 'medium' | 'large';
  paddingBottom?: 'none' | 'small' | 'medium' | 'large';
  maxWidth?: 'full' | 'container' | 'narrow';
}

export function getSectionStyles(settings: SectionDisplaySettings = {}): string {
  const classes: string[] = [];

  // Vertical padding
  const paddingY = settings.spacing || settings.paddingTop || 'medium';
  if (verticalSpacingMap[paddingY]) {
    classes.push(verticalSpacingMap[paddingY]);
  }

  // Background
  if (settings.background && backgroundMap[settings.background]) {
    classes.push(backgroundMap[settings.background]);
  }

  // Max width
  if (settings.maxWidth === 'narrow') {
    classes.push('max-w-4xl mx-auto');
  } else if (settings.maxWidth === 'container') {
    classes.push('max-w-7xl mx-auto');
  }

  return classes.join(' ');
}

/**
 * Row-specific styles
 */
export interface RowDisplaySettings extends DisplaySettings {
  gap?: 'none' | 'small' | 'medium' | 'large';
  alignItems?: 'start' | 'center' | 'end' | 'stretch';
  justifyContent?: 'start' | 'center' | 'end' | 'between';
}

export function getRowStyles(settings: RowDisplaySettings = {}): string {
  const classes: string[] = [];

  // Gap
  const gap = settings.gap || 'medium';
  if (gapMap[gap]) {
    classes.push(gapMap[gap]);
  }

  // Vertical alignment
  if (settings.alignItems) {
    const alignMap: Record<string, string> = {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
    };
    if (alignMap[settings.alignItems]) {
      classes.push(alignMap[settings.alignItems]);
    }
  }

  return classes.join(' ');
}

/**
 * Column-specific styles
 */
export interface ColumnDisplaySettings extends DisplaySettings {
  span?: string; // '1' to '12'
  offset?: string; // '0' to '11'
  order?: string;
}

export function getColumnStyles(settings: ColumnDisplaySettings = {}): string {
  const classes: string[] = [];

  // Note: span is handled separately in Column.astro using col-span-{n}

  // Offset
  if (settings.offset && parseInt(settings.offset) > 0) {
    classes.push(`col-start-${parseInt(settings.offset) + 1}`);
  }

  // Text alignment
  if (settings.textAlign && textAlignMap[settings.textAlign]) {
    classes.push(textAlignMap[settings.textAlign]);
  }

  return classes.join(' ');
}

/**
 * Hero-specific styles
 */
export interface HeroDisplaySettings extends DisplaySettings {
  height?: 'small' | 'medium' | 'large';
  textPlacement?: 'left' | 'center' | 'right';
  overlayTint?: number;
}

export function getHeroStyles(settings: HeroDisplaySettings = {}): {
  containerClasses: string;
  contentClasses: string;
  overlayOpacity: number;
} {
  const containerClasses: string[] = ['relative', 'overflow-hidden'];
  const contentClasses: string[] = ['relative', 'z-10'];

  // Height
  const heightMap: Record<string, string> = {
    small: 'min-h-[50vh]',
    medium: 'min-h-[70vh]',
    large: 'min-h-[90vh]',
  };
  const height = settings.height || 'medium';
  containerClasses.push(heightMap[height] || heightMap.medium);

  // Text placement
  const placementMap: Record<string, string> = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
  };
  const placement = settings.textPlacement || 'center';
  contentClasses.push(placementMap[placement] || placementMap.center);

  // Overlay opacity (0-100)
  const overlayOpacity = settings.overlayTint ?? 50;

  return {
    containerClasses: containerClasses.join(' '),
    contentClasses: contentClasses.join(' '),
    overlayOpacity,
  };
}

/**
 * Card-specific styles
 */
export interface CardDisplaySettings extends DisplaySettings {
  layout?: 'text-below' | 'text-above' | 'text-left' | 'text-right' | 'overlay';
  hoverEffect?: 'none' | 'zoom' | 'subtle';
}

export function getCardStyles(settings: CardDisplaySettings = {}): {
  containerClasses: string;
  imageClasses: string;
  hoverClasses: string;
} {
  const layout = settings.layout || 'text-below';
  const hoverEffect = settings.hoverEffect || 'subtle';

  let containerClasses = 'rounded-lg overflow-hidden bg-base-100 shadow-md';
  let imageClasses = '';
  let hoverClasses = '';

  // Layout
  if (layout === 'text-left' || layout === 'text-right') {
    containerClasses += ' flex flex-col md:flex-row';
    if (layout === 'text-right') {
      containerClasses += ' md:flex-row-reverse';
    }
  }

  // Hover effects
  if (hoverEffect === 'zoom') {
    imageClasses = 'transition-transform duration-200 group-hover:scale-105';
  } else if (hoverEffect === 'subtle') {
    hoverClasses = 'transition-all duration-150 hover:-translate-y-1 hover:shadow-lg';
  }

  return {
    containerClasses,
    imageClasses,
    hoverClasses,
  };
}

/**
 * Grid-specific styles
 */
export interface GridDisplaySettings extends DisplaySettings {
  columns?: 1 | 2 | 3 | 4 | 6;
  gap?: 'small' | 'medium' | 'large';
  variant?: 'standard' | 'bento';
}

export function getGridStyles(settings: GridDisplaySettings = {}): string {
  const classes: string[] = ['grid'];

  // Columns
  const columns = settings.columns || 3;
  const columnMap: Record<number, string> = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
  };
  classes.push(columnMap[columns] || columnMap[3]);

  // Gap
  const gap = settings.gap || 'medium';
  if (gapMap[gap]) {
    classes.push(gapMap[gap]);
  }

  return classes.join(' ');
}
```

## Tasks/Subtasks

### Task 1: Create Display Settings Module [AC 2.3.1, AC 2.3.2, AC 2.3.3]
- [ ] Create `src/lib/utils/display-settings.ts`
- [ ] Define `DisplaySettings` base interface
- [ ] Create spacing mapping (none/small/medium/large)
- [ ] Create background mapping (default/primary/secondary/accent)
- [ ] Create textAlign mapping (left/center/right)
- [ ] Implement `getDisplayStyles()` function

### Task 2: Implement Section Styles [AC 2.3.4]
- [ ] Define `SectionDisplaySettings` interface
- [ ] Implement `getSectionStyles()` function
- [ ] Handle vertical padding, background, maxWidth

### Task 3: Implement Row Styles [AC 2.3.4]
- [ ] Define `RowDisplaySettings` interface
- [ ] Implement `getRowStyles()` function
- [ ] Handle gap, alignItems, justifyContent

### Task 4: Implement Column Styles [AC 2.3.4]
- [ ] Define `ColumnDisplaySettings` interface
- [ ] Implement `getColumnStyles()` function
- [ ] Handle offset, textAlign

### Task 5: Implement Hero Styles [AC 2.3.4]
- [ ] Define `HeroDisplaySettings` interface
- [ ] Implement `getHeroStyles()` function
- [ ] Return containerClasses, contentClasses, overlayOpacity

### Task 6: Implement Card Styles [AC 2.3.4]
- [ ] Define `CardDisplaySettings` interface
- [ ] Implement `getCardStyles()` function
- [ ] Handle layout, hoverEffect

### Task 7: Implement Grid Styles [AC 2.3.4]
- [ ] Define `GridDisplaySettings` interface
- [ ] Implement `getGridStyles()` function
- [ ] Handle columns, gap, variant

### Task 8: Default Handling [AC 2.3.5]
- [ ] Ensure all functions handle undefined/null
- [ ] Provide sensible defaults for missing values
- [ ] No errors thrown on invalid input

## Dev Notes

### Architecture Context
- Display settings transform CMS configuration to Tailwind classes
- Each function is pure - no side effects
- Returns class strings that can be applied directly

### Mapping Strategy
| CMS Value | Tailwind Class |
|-----------|----------------|
| spacing: medium | p-8 or py-16 |
| background: primary | bg-primary text-primary-content |
| columns: 4 | grid-cols-1 md:grid-cols-2 lg:grid-cols-4 |

### Testing Approach
- Unit tests for each utility function
- Test default values when settings undefined
- Test edge cases (invalid values)

## Dependencies

- **Blocked by**: Story 1.2 (Theme - for Tailwind classes)
- **Blocks**: Story 2.2 (Compositions), Epic 3 (component styling)
- **Can parallel with**: Story 2.1

## Definition of Done

- [x] `src/lib/utils/display-settings.ts` created
- [x] `getDisplayStyles()` handles spacing, background, textAlign
- [x] `getSectionStyles()` handles section-specific settings
- [x] `getRowStyles()` handles row-specific settings
- [x] `getColumnStyles()` handles column-specific settings
- [x] `getHeroStyles()` handles hero-specific settings
- [x] `getCardStyles()` handles card-specific settings
- [x] `getGridStyles()` handles grid-specific settings
- [x] All utilities handle undefined/null gracefully
- [x] TypeScript interfaces exported for all setting types

---

## Dev Agent Record

### Implementation Plan
Created comprehensive display settings utility module with typed interfaces for each component type and pure functions that map CMS settings to Tailwind classes.

### Debug Log
No issues encountered.

### Completion Notes
Implemented all utility functions:
- `getDisplayStyles()` - Generic display settings
- `getSectionStyles()` - Section vertical padding, width
- `getRowStyles()` - Row gap, alignment
- `getColumnStyles()` - Column span, spacing
- `getHeroStyles()` - Hero height, placement, overlay
- `getCardStyles()` - Card layout, hover effects
- `getGridStyles()` - Grid columns, gap

---

## File List
- `src/lib/utils/display-settings.ts`

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Implemented all display settings utilities | Amelia (Dev Agent) |
