---
id: story-3.6
epic: 3
title: Collapse/Accordion Component (Svelte)
status: draft
priority: high
points: 4
assignee: ''
tags: [component, collapse, accordion, svelte, interactive, faq]
created: 2025-12-11
---

# Story 3.6: Collapse/Accordion Component (Svelte)

## User Story

As a **content editor**,
I want **expandable FAQ sections with smooth animations**,
So that **I can present information progressively without overwhelming users**.

## Requirements Covered

- **FR14**: Collapse supports multiple items, single/multi-expand mode, smooth animation
- **ADR**: ADR-002 (Svelte islands with `client:visible`)
- **UX**: Section 8.5 (Accordion/Collapse pattern)

## Acceptance Criteria

### AC 3.6.1: Basic Rendering

**Given** Collapse content with multiple items from the CMS
**When** the Collapse component renders
**Then** each item shows a header/question with expand/collapse indicator
**And** the component is a Svelte island with `client:visible` directive

### AC 3.6.2: Expand Animation

**Given** an item in collapsed state
**When** the user clicks the item header
**Then** the item expands with smooth height animation (200ms ease-out)
**And** the expand/collapse indicator rotates

### AC 3.6.3: Single Expand Mode

**Given** allowMultiple setting is false (default)
**When** one item is expanded and another item is clicked
**Then** the previously expanded item collapses
**And** the newly clicked item expands

### AC 3.6.4: Multiple Expand Mode

**Given** allowMultiple setting is true
**When** multiple items are clicked
**Then** multiple items can be expanded simultaneously

### AC 3.6.5: Default Open Items

**Given** defaultOpen array contains item indices
**When** the component initially renders
**Then** those items are expanded by default

### AC 3.6.6: Keyboard Navigation

**Given** an item header is focused
**When** Enter or Space key is pressed
**Then** the item toggles (expand/collapse)

### AC 3.6.7: Accessibility

**Given** the accordion component
**When** it renders
**Then** appropriate ARIA attributes are set:
  - `aria-expanded` on headers
  - `aria-controls` linking header to content
  - `role="region"` on content panels

### AC 3.6.8: Gold Accent on Expanded

**Given** an accordion item is expanded
**When** it renders
**Then** the expanded item has a gold accent (left border)

## Technical Notes

### Design Component (src/design/components/Collapse.svelte)

```svelte
<script lang="ts">
  import type { CollapseProps, CollapseItem } from '../types';

  let {
    items = [],
    allowMultiple = false,
    defaultOpen = [],
  }: CollapseProps = $props();

  // Track which items are open
  let openItems = $state<Set<number>>(new Set(defaultOpen));

  function toggle(index: number) {
    if (openItems.has(index)) {
      // Close this item
      openItems = new Set([...openItems].filter(i => i !== index));
    } else {
      if (allowMultiple) {
        // Add to open items
        openItems = new Set([...openItems, index]);
      } else {
        // Replace with just this item
        openItems = new Set([index]);
      }
    }
  }

  function isOpen(index: number): boolean {
    return openItems.has(index);
  }

  function handleKeydown(event: KeyboardEvent, index: number) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle(index);
    }
  }
</script>

<div class="divide-y divide-base-300 border border-base-300 rounded-lg overflow-hidden">
  {#each items as item, index}
    {@const open = isOpen(index)}
    {@const contentId = `collapse-content-${index}`}

    <div class={`${open ? 'border-l-4 border-l-secondary bg-base-50' : ''}`}>
      <!-- Header -->
      <button
        onclick={() => toggle(index)}
        onkeydown={(e) => handleKeydown(e, index)}
        class="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-base-100 transition-colors"
        aria-expanded={open}
        aria-controls={contentId}
      >
        <span class="font-semibold text-primary pr-4">
          {item.title}
        </span>

        <svg
          class={`w-5 h-5 text-neutral-500 transition-transform duration-200 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <!-- Content -->
      <div
        id={contentId}
        role="region"
        aria-labelledby={`collapse-header-${index}`}
        class={`overflow-hidden transition-all duration-200 ease-out ${open ? 'max-h-96' : 'max-h-0'}`}
      >
        <div class="px-6 pb-4 text-neutral-700">
          {@html item.content}
        </div>
      </div>
    </div>
  {/each}
</div>

<style>
  /* Smooth height animation */
  .max-h-0 {
    max-height: 0;
  }
  .max-h-96 {
    max-height: 24rem; /* 384px - adjust if content is longer */
  }
</style>
```

### CMS Wrapper (src/components/cms/Collapse.astro)

```astro
---
import CollapseDesign from '../../design/components/Collapse.svelte';
import { mapCollapseContent } from '../../lib/cms/mappers/collapse';

interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;
const props = mapCollapseContent(content);
---

<CollapseDesign
  client:visible
  {...props}
/>
```

### Mapper (src/lib/cms/mappers/collapse.ts)

```typescript
import type { CollapseProps, CollapseItem } from '../../../design/types';

export function mapCollapseContent(cmsContent: any): CollapseProps {
  return {
    items: mapItems(cmsContent.items || cmsContent.questions || cmsContent.faqs || []),
    allowMultiple: cmsContent.displaySettings?.allowMultiple ?? false,
    defaultOpen: cmsContent.displaySettings?.defaultOpen || [],
  };
}

function mapItems(cmsItems: any[]): CollapseItem[] {
  return cmsItems.map(item => ({
    title: item.title || item.question || item.header || '',
    content: item.content?.html || item.content || item.answer || item.body || '',
  }));
}
```

### Visual Reference

**Collapsed State:**
```
┌─────────────────────────────────────────────────────────────┐
│  ▶ What savings account options do you offer?          [+]  │
├─────────────────────────────────────────────────────────────┤
│  ▶ How do I open an account online?                    [+]  │
├─────────────────────────────────────────────────────────────┤
│  ▶ What are your current interest rates?               [+]  │
└─────────────────────────────────────────────────────────────┘
```

**Expanded State (with gold accent):**
```
┌─────────────────────────────────────────────────────────────┐
│  ▶ What savings account options do you offer?          [+]  │
├─────────────────────────────────────────────────────────────┤
│ ▌▼ How do I open an account online?                    [-]  │
│ ▌   Opening an account is easy! Simply visit our            │
│ ▌   website, click "Open Account", and follow the           │
│ ▌   step-by-step instructions...                            │
├─────────────────────────────────────────────────────────────┤
│  ▶ What are your current interest rates?               [+]  │
└─────────────────────────────────────────────────────────────┘
```

### Animation Details

| Property | Value |
|----------|-------|
| Duration | 200ms |
| Easing | ease-out |
| Chevron rotation | 180deg |
| Height | 0 to auto (via max-height) |

## Tasks/Subtasks

### Task 1: Create Svelte Component [AC 3.6.1]
- [ ] Create `src/design/components/Collapse.svelte`
- [ ] Import CollapseProps and CollapseItem types
- [ ] Use Svelte 5 `$props()` for props
- [ ] Use `$state()` for openItems Set

### Task 2: Implement Toggle Logic [AC 3.6.2]
- [ ] Create toggle(index) function
- [ ] Update openItems Set on toggle
- [ ] Create isOpen(index) helper

### Task 3: Implement Single Expand Mode [AC 3.6.3]
- [ ] When allowMultiple is false (default)
- [ ] Replace Set with single item on expand
- [ ] Close previously open item

### Task 4: Implement Multiple Expand Mode [AC 3.6.4]
- [ ] When allowMultiple is true
- [ ] Add to Set without closing others
- [ ] Allow multiple items open

### Task 5: Implement Default Open [AC 3.6.5]
- [ ] Initialize openItems from defaultOpen array
- [ ] Items in array start expanded

### Task 6: Implement Animation [AC 3.6.2]
- [ ] Use max-height transition for height animation
- [ ] Duration: 200ms ease-out
- [ ] Chevron rotation: 180deg

### Task 7: Implement Keyboard Navigation [AC 3.6.6]
- [ ] Add onkeydown handler
- [ ] Toggle on Enter or Space
- [ ] Prevent default for Space

### Task 8: Implement Accessibility [AC 3.6.7]
- [ ] Add aria-expanded on headers
- [ ] Add aria-controls linking to content
- [ ] Add role="region" on content panels

### Task 9: Gold Accent Styling [AC 3.6.8]
- [ ] Add left border on expanded items
- [ ] Use secondary (gold) color
- [ ] Apply bg-base-50 background

### Task 10: Create CMS Wrapper
- [ ] Create `src/components/cms/Collapse.astro`
- [ ] Use `client:visible` directive
- [ ] Create `src/lib/cms/mappers/collapse.ts`

### Task 11: Add to Design Gallery
- [ ] Add collapse with sample FAQ items
- [ ] Show single and multiple expand modes

## Dev Notes

### Architecture Context
- Collapse/Accordion is a Svelte island component
- Uses `client:visible` to defer JS until visible
- FAQ sections are the primary use case

### Svelte 5 Patterns
```typescript
let { items = [], allowMultiple = false } = $props();
let openItems = $state<Set<number>>(new Set(defaultOpen));
```

### Animation Technique
Using max-height transition (not height) because:
- height: auto cannot be animated
- max-height with overflow: hidden works well
- Set max-height high enough for content

### Testing Approach
- Test single expand mode
- Test multiple expand mode
- Test keyboard navigation
- Test default open items

## Dependencies

- **Blocked by**: Story 1.1 (Svelte integration)
- **Blocks**: Story 4.2 (Personal Banking FAQ)
- **Can parallel with**: Other Epic 3 components

## Definition of Done

- [ ] `src/design/components/Collapse.svelte` created with Svelte 5 runes
- [ ] `src/components/cms/Collapse.astro` wrapper with `client:visible`
- [ ] `src/lib/cms/mappers/collapse.ts` transforms CMS data
- [ ] Single expand mode works (default)
- [ ] Multiple expand mode works
- [ ] Default open items render expanded
- [ ] Smooth height animation on toggle
- [ ] Chevron rotates on toggle
- [ ] Keyboard navigation (Enter/Space)
- [ ] ARIA attributes for accessibility
- [ ] Gold accent on expanded items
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
