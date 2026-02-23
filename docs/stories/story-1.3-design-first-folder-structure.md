---
id: story-1.3
epic: 1
title: Design-First Folder Structure
status: completed
priority: critical
points: 2
assignee: ''
tags: [foundation, architecture, folder-structure]
created: 2025-12-11
---

# Story 1.3: Design-First Folder Structure

## User Story

As a **developer**,
I want **the folder structure organized with design components separate from CMS wrappers**,
So that **I can iterate on visuals without CMS dependencies**.

## Requirements Covered

- **FR2**: Design components separated from CMS wrappers
- **NFR5**: Maintainability - clear separation of concerns
- **ADR**: ADR-001 (Design-First Component Architecture)

## Acceptance Criteria

### AC 1.3.1: Design Directories Created

**Given** the initialized Astro project
**When** the folder structure is created
**Then** the following directories exist:
  - `src/design/components/` for pure visual components
  - `src/design/pages/` for the design preview route
  - `src/design/tokens/` for exportable theme tokens

### AC 1.3.2: Component Directories Created

**Given** the folder structure
**When** component directories are created
**Then** the following exist:
  - `src/components/cms/` for CMS wrapper components
  - `src/components/compositions/` for Visual Builder compositions
  - `src/components/ui/` for site chrome (Header, Footer, etc.)

### AC 1.3.3: Library Directories Created

**Given** the folder structure
**When** library directories are created
**Then** the following exist:
  - `src/lib/cms/` for CMS client and utilities
  - `src/lib/mock/` for mock data utilities
  - `src/lib/utils/` for shared utilities

### AC 1.3.4: Core Directories Created

**Given** the folder structure
**When** core directories are created
**Then** the following exist:
  - `src/layouts/` for page layouts
  - `src/pages/` for Astro routes
  - `src/pages/api/` for API endpoints

### AC 1.3.5: Theme Tokens Export

**Given** the design folder structure
**When** tokens are defined
**Then** `src/design/tokens/theme.ts` exports the complete design token object per UX Appendix A

### AC 1.3.6: Design Types Definition

**Given** the design folder structure
**When** types are defined
**Then** `src/design/types.ts` contains TypeScript interfaces for all design component props
**And** interfaces do NOT include GraphQL types (simple props only)

## Technical Notes

### Complete Folder Structure

```
src/
├── components/
│   ├── cms/                    # CMS wrapper components
│   │   └── .gitkeep
│   ├── compositions/           # Visual Builder compositions
│   │   └── .gitkeep
│   └── ui/                     # Site chrome
│       └── .gitkeep
│
├── design/                     # Pure visual components
│   ├── components/
│   │   └── .gitkeep
│   ├── pages/
│   │   └── .gitkeep
│   └── tokens/
│       └── theme.ts
│
├── layouts/
│   └── .gitkeep
│
├── lib/
│   ├── cms/
│   │   └── .gitkeep
│   ├── mock/
│   │   └── .gitkeep
│   └── utils/
│       └── .gitkeep
│
├── pages/
│   ├── api/
│   │   └── .gitkeep
│   └── .gitkeep
│
└── styles/
    └── global.css
```

### Theme Tokens (src/design/tokens/theme.ts)

```typescript
export const theme = {
  colors: {
    primary: {
      DEFAULT: '#1E3A5F',
      dark: '#152A45',
      light: '#2A4A73',
    },
    secondary: {
      DEFAULT: '#D4AF37',
      dark: '#B8962E',
      light: '#E5C85C',
    },
    accent: {
      DEFAULT: '#2DD4BF',
      dark: '#20B2A0',
      light: '#5DE0D0',
    },
    neutral: {
      900: '#1F2937',
      700: '#374151',
      500: '#6B7280',
      300: '#D1D5DB',
      100: '#F3F4F6',
      50: '#FAFAFA',
    },
  },
  typography: {
    fontFamily: {
      heading: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      body: ['Inter', 'system-ui', 'sans-serif'],
    },
    fontSize: {
      'display-1': ['4rem', { lineHeight: '1.1', fontWeight: '700' }],
      'display-2': ['3rem', { lineHeight: '1.15', fontWeight: '700' }],
      'heading-1': ['2.25rem', { lineHeight: '1.2', fontWeight: '600' }],
      'heading-2': ['1.75rem', { lineHeight: '1.25', fontWeight: '600' }],
      'heading-3': ['1.25rem', { lineHeight: '1.3', fontWeight: '600' }],
      'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
      'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
      'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
    },
  },
  spacing: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    6: '24px',
    8: '32px',
    12: '48px',
    16: '64px',
    24: '96px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    gold: '0 4px 14px rgba(212, 175, 55, 0.25)',
  },
  animation: {
    duration: {
      micro: '150ms',
      standard: '200ms',
      emphasis: '300ms',
    },
    easing: {
      default: 'ease-out',
      enter: 'ease-out',
      exit: 'ease-in',
    },
  },
} as const;

export type Theme = typeof theme;
```

### Design Types (src/design/types.ts)

```typescript
// Base types for design components - NO GraphQL types

export interface LinkProps {
  text: string;
  href: string;
  style?: 'primary' | 'secondary' | 'ghost' | 'outline';
  external?: boolean;
}

export interface HeroProps {
  heading: string;
  subHeading?: string;
  body?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  links?: LinkProps[];
  height?: 'small' | 'medium' | 'large';
  textPlacement?: 'left' | 'center' | 'right';
  overlayOpacity?: number;
}

export interface CardProps {
  heading: string;
  subHeading?: string;
  body?: string;
  image?: string;
  imageAlt?: string;
  links?: LinkProps[];
  layout?: 'text-below' | 'text-above' | 'text-left' | 'text-right' | 'overlay';
  hoverEffect?: 'none' | 'zoom' | 'subtle';
}

export interface GridProps {
  items: any[];
  columns?: 1 | 2 | 3 | 4 | 6;
  gap?: 'small' | 'medium' | 'large';
  variant?: 'standard' | 'bento';
}

export interface CarouselProps {
  items: CarouselItem[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
}

export interface CarouselItem {
  content: string;
  author?: string;
  role?: string;
  image?: string;
}

export interface CollapseProps {
  items: CollapseItem[];
  allowMultiple?: boolean;
  defaultOpen?: number[];
}

export interface CollapseItem {
  title: string;
  content: string;
}

export interface CallToActionProps {
  heading: string;
  body?: string;
  links?: LinkProps[];
  background?: 'default' | 'primary' | 'secondary' | 'accent';
}

export interface ButtonProps {
  text: string;
  href?: string;
  style?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  external?: boolean;
}

export interface ImageProps {
  src: string;
  alt: string;
  aspectRatio?: '16:9' | '4:3' | '1:1' | '3:2';
  objectFit?: 'cover' | 'contain';
  lazy?: boolean;
}

export interface TextProps {
  content: string;
  variant?: 'display-1' | 'display-2' | 'heading-1' | 'heading-2' | 'heading-3' | 'body-lg' | 'body' | 'body-sm';
  align?: 'left' | 'center' | 'right';
}

export interface ParagraphProps {
  html: string;
}

export interface DividerProps {
  style?: 'solid' | 'dashed' | 'gradient';
  spacing?: 'small' | 'medium' | 'large';
}
```

## Tasks/Subtasks

### Task 1: Create Design Directories [AC 1.3.1]
- [x] Create `src/design/components/`
- [x] Create `src/design/pages/`
- [x] Create `src/design/tokens/`
- [x] Add `.gitkeep` to empty directories

### Task 2: Create Component Directories [AC 1.3.2]
- [x] Create `src/components/cms/`
- [x] Create `src/components/compositions/`
- [x] Create `src/components/ui/`
- [x] Add `.gitkeep` to empty directories

### Task 3: Create Library Directories [AC 1.3.3]
- [x] Create `src/lib/cms/`
- [x] Create `src/lib/mock/`
- [x] Create `src/lib/utils/`
- [x] Add `.gitkeep` to empty directories

### Task 4: Create Core Directories [AC 1.3.4]
- [x] Create `src/layouts/`
- [x] Create `src/pages/api/`
- [x] Add `.gitkeep` to empty directories

### Task 5: Create Theme Tokens [AC 1.3.5]
- [x] Create `src/design/tokens/theme.ts`
- [x] Export complete theme object with colors, typography, spacing
- [x] Export `Theme` type

### Task 6: Create Design Types [AC 1.3.6]
- [x] Create `src/design/types.ts`
- [x] Define all component prop interfaces (Hero, Card, Grid, etc.)
- [x] Ensure NO GraphQL types - simple props only
- [x] Export all interfaces

### Task 7: Validation
- [x] Run TypeScript compiler - no errors
- [x] Verify all directories exist
- [x] Verify exports are accessible

## Dev Notes

### Architecture Context
- Design-first architecture separates visual components from CMS integration
- `src/design/` contains pure UI components with simple props
- `src/components/cms/` contains wrappers that transform CMS data to design props
- This enables visual iteration without CMS dependencies

### Key Principle
Design components accept simple TypeScript props (strings, booleans, arrays).
CMS wrappers handle GraphQL data transformation via mapper functions.

### Testing Approach
- TypeScript compilation validates types
- No unit tests for directory structure

## Dependencies

- **Blocked by**: Story 1.1 (Project Initialization)
- **Blocks**: Story 1.4 (Design Preview Route), Epic 2, Epic 3
- **Can parallel with**: Story 1.2

## Definition of Done

- [x] All directories created as specified
- [x] `src/design/tokens/theme.ts` exports complete theme object
- [x] `src/design/types.ts` contains all component interfaces
- [x] No GraphQL types in design type definitions
- [x] `.gitkeep` files in empty directories
- [x] TypeScript compiles without errors

---

## Dev Agent Record

### Implementation Plan
Create all directories, add gitkeep files, create theme tokens and design types.

### Debug Log
No issues.

### Completion Notes
All directories created. Theme tokens and design types exported. TypeScript compiles successfully.

---

## File List
- src/design/tokens/theme.ts (created)
- src/design/types.ts (created)
- src/design/components/.gitkeep (created)
- src/design/pages/.gitkeep (created)
- src/components/cms/.gitkeep (created)
- src/components/compositions/.gitkeep (created)
- src/components/ui/.gitkeep (created)
- src/lib/cms/.gitkeep (created)
- src/lib/mock/.gitkeep (created)
- src/lib/utils/.gitkeep (created)
- src/layouts/.gitkeep (created)
- src/pages/api/.gitkeep (created)

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Story completed - folder structure created | Dev Agent (Amelia) |
