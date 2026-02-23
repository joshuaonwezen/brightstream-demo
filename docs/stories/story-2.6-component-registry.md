---
id: story-2.6
epic: 2
title: Component Registry
status: done
priority: high
points: 2
assignee: 'Amelia (Dev Agent)'
tags: [cms, components, registry, mapping]
created: 2025-12-11
completed: 2025-12-11
---

# Story 2.6: Component Registry

## User Story

As a **developer**,
I want **a centralized registry mapping CMS content types to components**,
So that **the page router can dynamically render any component type**.

## Requirements Covered

- **ADR**: ADR-004 (Component Registry Pattern)

## Acceptance Criteria

### AC 2.6.1: Component Resolution

**Given** a CMS content type name (e.g., "HeroComponent")
**When** `getComponent(typeName)` is called
**Then** the corresponding Astro/Svelte component is returned

### AC 2.6.2: All Components Registered

**Given** the component registry
**When** it is initialized
**Then** mappings exist for all 12 component types:
  - HeroComponent → Hero
  - CardComponent → Card
  - GridComponent → Grid
  - CarouselComponent → Carousel
  - CollapseComponent → Collapse
  - CallToActionComponent → CallToAction
  - ButtonComponent → Button
  - ImageComponent → Image
  - TextComponent → Text
  - ParagraphComponent → Paragraph
  - DividerComponent → Divider
  - MyAccountDashboardComponent → MyAccountDashboard

### AC 2.6.3: Unknown Type Handling

**Given** an unknown content type name
**When** `getComponent(typeName)` is called
**Then** `null` is returned (graceful degradation)

### AC 2.6.4: Registry Export

**Given** the registry module
**When** it is imported
**Then** both `componentRegistry` object and `getComponent` function are available

## Technical Notes

### Component Registry (src/lib/cms/registry.ts)

```typescript
/**
 * Component Registry
 * Maps CMS content type names to Astro/Svelte components
 */

// Import CMS wrapper components
// These will be created in Epic 3, use placeholders initially
import Hero from '../../components/cms/Hero.astro';
import Card from '../../components/cms/Card.astro';
import Grid from '../../components/cms/Grid.astro';
import Carousel from '../../components/cms/Carousel.astro';
import Collapse from '../../components/cms/Collapse.astro';
import CallToAction from '../../components/cms/CallToAction.astro';
import Button from '../../components/cms/Button.astro';
import ImageComponent from '../../components/cms/Image.astro';
import Text from '../../components/cms/Text.astro';
import Paragraph from '../../components/cms/Paragraph.astro';
import Divider from '../../components/cms/Divider.astro';
import MyAccountDashboard from '../../components/cms/MyAccountDashboard.astro';

// Type for component registry
type ComponentType = typeof Hero;

/**
 * Registry mapping CMS content type names to components
 * Keys should match the content type names exactly as they appear in the CMS
 */
export const componentRegistry: Record<string, ComponentType> = {
  // Core components
  HeroComponent: Hero,
  CardComponent: Card,
  GridComponent: Grid,
  CarouselComponent: Carousel,
  CollapseComponent: Collapse,
  CallToActionComponent: CallToAction,
  ButtonComponent: Button,
  ImageComponent: ImageComponent,
  TextComponent: Text,
  ParagraphComponent: Paragraph,
  DividerComponent: Divider,

  // Special components
  MyAccountDashboardComponent: MyAccountDashboard,
};

/**
 * Get a component by its CMS content type name
 * @param typeName - The CMS content type name
 * @returns The component or null if not found
 */
export function getComponent(typeName: string): ComponentType | null {
  return componentRegistry[typeName] || null;
}

/**
 * Check if a content type is registered
 * @param typeName - The CMS content type name
 * @returns true if the type is registered
 */
export function hasComponent(typeName: string): boolean {
  return typeName in componentRegistry;
}

/**
 * Get all registered component type names
 * @returns Array of registered type names
 */
export function getRegisteredTypes(): string[] {
  return Object.keys(componentRegistry);
}
```

### Placeholder Components

Until Epic 3 is complete, create placeholder CMS wrapper components:

```astro
<!-- src/components/cms/Hero.astro (placeholder) -->
---
interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;
---

<div class="p-8 bg-base-200 rounded-lg">
  <p class="text-sm text-neutral-500">Hero Component</p>
  <p class="font-semibold">{content._metadata?.displayName || 'Hero'}</p>
</div>
```

Create similar placeholders for all components to allow the registry to import them.

### Usage in Column Component

```astro
<!-- In src/components/compositions/Column.astro -->
---
import { getComponent } from '../../lib/cms/registry';

// For each node in the column
const contentType = node._metadata?.types?.[0];
const Component = getComponent(contentType);

if (Component) {
  // Render the component
} else {
  // Render fallback for unknown type
}
---
```

### Content Type Naming Convention

CMS content types should follow this naming pattern:
- `[Name]Component` for components (e.g., `HeroComponent`, `CardComponent`)
- `[Name]Page` for page types (e.g., `LandingPage`, `ArticlePage`)

The registry maps these to the actual component implementations.

### Alternative: Lazy Loading

For larger applications, consider lazy loading:

```typescript
export const componentRegistry: Record<string, () => Promise<ComponentType>> = {
  HeroComponent: () => import('../../components/cms/Hero.astro'),
  CardComponent: () => import('../../components/cms/Card.astro'),
  // ...
};

export async function getComponent(typeName: string): Promise<ComponentType | null> {
  const loader = componentRegistry[typeName];
  if (!loader) return null;
  const module = await loader();
  return module.default;
}
```

Note: This approach requires async component resolution in the Column component.

## Tasks/Subtasks

### Task 1: Create Registry Module [AC 2.6.1, AC 2.6.4]
- [ ] Create `src/lib/cms/registry.ts`
- [ ] Define `ComponentType` type
- [ ] Export `componentRegistry` object
- [ ] Implement `getComponent(typeName)` function
- [ ] Implement `hasComponent(typeName)` function
- [ ] Implement `getRegisteredTypes()` function

### Task 2: Create Placeholder Components [AC 2.6.2]
- [ ] Create `src/components/cms/Hero.astro` (placeholder)
- [ ] Create `src/components/cms/Card.astro` (placeholder)
- [ ] Create `src/components/cms/Grid.astro` (placeholder)
- [ ] Create `src/components/cms/Carousel.astro` (placeholder)
- [ ] Create `src/components/cms/Collapse.astro` (placeholder)
- [ ] Create `src/components/cms/CallToAction.astro` (placeholder)
- [ ] Create `src/components/cms/Button.astro` (placeholder)
- [ ] Create `src/components/cms/Image.astro` (placeholder)
- [ ] Create `src/components/cms/Text.astro` (placeholder)
- [ ] Create `src/components/cms/Paragraph.astro` (placeholder)
- [ ] Create `src/components/cms/Divider.astro` (placeholder)
- [ ] Create `src/components/cms/MyAccountDashboard.astro` (placeholder)

### Task 3: Register All Components [AC 2.6.2]
- [ ] Map HeroComponent → Hero
- [ ] Map CardComponent → Card
- [ ] Map GridComponent → Grid
- [ ] Map CarouselComponent → Carousel
- [ ] Map CollapseComponent → Collapse
- [ ] Map CallToActionComponent → CallToAction
- [ ] Map ButtonComponent → Button
- [ ] Map ImageComponent → Image
- [ ] Map TextComponent → Text
- [ ] Map ParagraphComponent → Paragraph
- [ ] Map DividerComponent → Divider
- [ ] Map MyAccountDashboardComponent → MyAccountDashboard

### Task 4: Handle Unknown Types [AC 2.6.3]
- [ ] Return null for unknown types
- [ ] Do not throw errors
- [ ] Allow Column component to handle fallback display

### Task 5: Validation
- [ ] Verify all imports resolve without errors
- [ ] Test getComponent returns correct components
- [ ] Test getComponent returns null for invalid types
- [ ] Test getRegisteredTypes returns all 12 types

## Dev Notes

### Architecture Context
- Registry is the central mapping between CMS types and components
- Placeholder components allow early integration testing
- Components will be replaced with real implementations in Epic 3

### Naming Convention
CMS content types follow pattern: `[Name]Component`
- e.g., `HeroComponent`, `CardComponent`, `GridComponent`

### Placeholder Pattern
```astro
<div class="p-8 bg-base-200 rounded-lg">
  <p class="text-sm text-neutral-500">[Component Name]</p>
  <p class="font-semibold">{content._metadata?.displayName}</p>
</div>
```

### Testing Approach
- Unit test for getComponent
- Verify all types registered
- Test unknown type handling

## Dependencies

- **Blocked by**: Story 1.3 (Folder Structure)
- **Blocks**: Story 2.2 (Compositions need registry), Epic 3 (components register here)
- **Can parallel with**: Story 2.1, Story 2.3

## Definition of Done

- [x] `src/lib/cms/registry.ts` created
- [x] All 12+ component types have mappings
- [x] `getComponent()` returns correct component for known types
- [x] `getComponent()` returns null for unknown types
- [x] `hasComponent()` utility function works
- [x] `getRegisteredTypes()` returns all type names
- [x] Placeholder components created for all types
- [x] Registry imports compile without errors

---

## Dev Agent Record

### Implementation Plan
Created central component switcher (`_Components.astro`) that maps CMS types to Astro components, plus utility module for registry inspection.

### Debug Log
- Used `_Components.astro` pattern instead of dynamic imports for better SSR
- Added both `*Component` and `*Element` type name variants

### Completion Notes
Implemented:
- `_Components.astro` - Central component dispatcher
- `registry.ts` - Utility functions for type checking
- 14 placeholder CMS components ready for Epic 3

Components created:
Hero, Card, Grid, Carousel, Collapse, CallToAction, Button, Image, Text, Paragraph, Divider, Testimonial, Stats, MyAccountDashboard

---

## File List
- `src/cms/components/_Components.astro`
- `src/lib/cms/registry.ts`
- `src/cms/components/HeroComponent/Hero.astro`
- `src/cms/components/CardComponent/Card.astro`
- `src/cms/components/GridComponent/Grid.astro`
- `src/cms/components/CarouselComponent/Carousel.astro`
- `src/cms/components/CollapseComponent/Collapse.astro`
- `src/cms/components/CallToActionComponent/CallToAction.astro`
- `src/cms/components/ButtonComponent/Button.astro`
- `src/cms/components/ImageComponent/Image.astro`
- `src/cms/components/TextComponent/Text.astro`
- `src/cms/components/ParagraphComponent/Paragraph.astro`
- `src/cms/components/DividerComponent/Divider.astro`
- `src/cms/components/TestimonialComponent/Testimonial.astro`
- `src/cms/components/StatsComponent/Stats.astro`
- `src/cms/components/MyAccountDashboardComponent/MyAccountDashboard.astro`

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Implemented component registry and placeholders | Amelia (Dev Agent) |
