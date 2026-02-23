---
id: story-9.2
epic: 9
title: Demo Controls Panel UI
status: done
priority: high
points: 3
assignee: ''
tags: [demo-controls, ui, svelte, fixed-panel]
created: 2026-01-06
updated: 2026-01-06
---

# Story 9.2: Demo Controls Panel UI

## User Story

As a **demo presenter**,
I want **a Demo Controls panel fixed at the bottom of the page**,
So that **I can access demo functions without disrupting the demo flow**.

## Requirements Covered

- **FR35**: System shall display a Demo Controls panel fixed at the bottom of the page
- **NFR10**: Demo Controls panel shall be discrete but visible (non-intrusive to demo flow)

## Acceptance Criteria

### AC 9.2.1: Panel Visibility on All Pages

**Given** I am on any page of the demo site
**When** the page loads
**Then** a Demo Controls panel is visible fixed at the bottom of the viewport
**And** the panel is discrete (minimal height, subtle styling) but clearly visible

### AC 9.2.2: Panel Content Structure

**Given** the Demo Controls panel is displayed
**When** I view its contents
**Then** I see placeholder areas for: Reset button, Persona selector
**And** the panel does not obstruct page content when scrolling

### AC 9.2.3: Panel in Preview Mode

**Given** the Demo Controls panel exists
**When** I am in CMS preview mode
**Then** the panel is still visible (not hidden in preview)

### AC 9.2.4: Collapse/Expand Toggle

**Given** the Demo Controls panel is visible
**When** I click the collapse toggle
**Then** the panel minimizes to a small indicator
**And** I can click the indicator to expand it again

### AC 9.2.5: Non-Intrusive Positioning

**Given** I am scrolling through page content
**When** I reach the footer
**Then** the Demo Controls panel does not overlap footer content
**And** the panel remains accessible but discrete

### AC 9.2.6: Z-Index Hierarchy

**Given** the Demo Controls panel is visible
**When** I open a modal (login, signup)
**Then** the modal appears above the Demo Controls panel
**And** the Demo Controls panel is below modals but above page content

## Technical Notes

### DemoControls Component (src/components/ui/DemoControls.svelte)

```svelte
<script lang="ts">
  import { getAllPersonas, type DemoPersona } from '$lib/demo/personas';

  // State
  let isExpanded = $state(true);
  let selectedPersona = $state<string | null>(null);

  // Get personas for selector
  const personas = getAllPersonas();

  // Toggle panel
  function togglePanel() {
    isExpanded = !isExpanded;
  }

  // Placeholder handlers (implemented in Stories 9.3, 9.4)
  function handleReset() {
    // Story 9.3 will implement this
    console.log('Reset clicked');
  }

  function handlePersonaSelect(personaType: string) {
    // Story 9.4 will implement this
    selectedPersona = personaType;
    console.log('Persona selected:', personaType);
  }
</script>

{#if isExpanded}
  <div class="demo-controls-panel">
    <div class="demo-controls-header">
      <span class="demo-label">Demo Controls</span>
      <button class="collapse-btn" onclick={togglePanel} aria-label="Minimize controls">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
    </div>

    <div class="demo-controls-content">
      <!-- Reset Button -->
      <button class="reset-btn" onclick={handleReset}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
          <path d="M3 3v5h5"/>
        </svg>
        Reset
      </button>

      <!-- Persona Selector -->
      <div class="persona-selector">
        <span class="selector-label">Persona:</span>
        {#each personas as persona}
          <button
            class="persona-btn"
            class:active={selectedPersona === persona.type}
            onclick={() => handlePersonaSelect(persona.type)}
          >
            <img src={persona.profile.avatarUrl} alt={persona.displayName} class="persona-avatar" />
            <span class="persona-name">{persona.displayName}</span>
          </button>
        {/each}
      </div>
    </div>
  </div>
{:else}
  <button class="demo-controls-minimized" onclick={togglePanel} aria-label="Expand demo controls">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="3" y="3" width="7" height="7"/>
      <rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/>
    </svg>
    Demo
  </button>
{/if}

<style>
  .demo-controls-panel {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(25, 28, 31, 0.95);
    backdrop-filter: blur(8px);
    border-top: 1px solid rgba(127, 132, 246, 0.3);
    padding: 0.5rem 1rem;
    z-index: 40;
    color: white;
  }

  .demo-controls-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  }

  .demo-label {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: rgba(255, 255, 255, 0.6);
  }

  .collapse-btn {
    background: none;
    border: none;
    color: rgba(255, 255, 255, 0.6);
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 4px;
    transition: all 0.15s ease;
  }

  .collapse-btn:hover {
    color: white;
    background: rgba(255, 255, 255, 0.1);
  }

  .demo-controls-content {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .reset-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: rgba(240, 131, 137, 0.2);
    border: 1px solid rgba(240, 131, 137, 0.5);
    border-radius: 6px;
    color: #F08389;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .reset-btn:hover {
    background: rgba(240, 131, 137, 0.3);
    border-color: #F08389;
  }

  .persona-selector {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .selector-label {
    font-size: 0.875rem;
    color: rgba(255, 255, 255, 0.7);
  }

  .persona-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.375rem 0.75rem;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 20px;
    color: white;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .persona-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(127, 132, 246, 0.5);
  }

  .persona-btn.active {
    background: rgba(127, 132, 246, 0.2);
    border-color: #7F84F6;
  }

  .persona-avatar {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    object-fit: cover;
  }

  .persona-name {
    white-space: nowrap;
  }

  .demo-controls-minimized {
    position: fixed;
    bottom: 1rem;
    right: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    background: rgba(25, 28, 31, 0.95);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(127, 132, 246, 0.3);
    border-radius: 20px;
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.75rem;
    cursor: pointer;
    z-index: 40;
    transition: all 0.15s ease;
  }

  .demo-controls-minimized:hover {
    background: rgba(25, 28, 31, 1);
    border-color: #7F84F6;
    color: white;
  }

  /* Responsive */
  @media (max-width: 640px) {
    .demo-controls-panel {
      padding: 0.5rem;
    }

    .demo-controls-content {
      gap: 0.75rem;
    }

    .persona-name {
      display: none;
    }

    .selector-label {
      display: none;
    }
  }
</style>
```

### Integration with Layout (src/layouts/Layout.astro)

Add the DemoControls component to the main layout:

```astro
---
import DemoControls from '../components/ui/DemoControls.svelte';
// ... other imports
---

<html>
  <!-- ... head and body content -->

  <!-- Demo Controls Panel -->
  <DemoControls client:load />
</html>
```

### Styling Guidelines

- **Background**: Semi-transparent dark (`rgba(25, 28, 31, 0.95)`) with backdrop blur
- **Border**: Subtle prism-blue accent (`rgba(127, 132, 246, 0.3)`)
- **Z-Index**: 40 (above content, below modals at 50)
- **Height**: Minimal (~60px expanded, ~40px minimized button)
- **Position**: Fixed bottom, full width when expanded

### Client Directive

Use `client:load` directive since the panel should be immediately interactive on page load.

## Dependencies

- **Blocked by**: Story 9.1 (needs persona data for selector display)
- **Blocks**: Story 9.3 (Reset button functionality), Story 9.4 (Persona selection functionality)
- **Can parallel with**: Story 9.1 (with placeholder data)

## Definition of Done

- [ ] `src/components/ui/DemoControls.svelte` created with Svelte 5 runes
- [ ] Panel displays fixed at bottom of viewport on all pages
- [ ] Panel includes Reset button placeholder
- [ ] Panel includes Persona selector with both personas displayed
- [ ] Collapse/expand toggle works correctly
- [ ] Minimized state shows small floating button
- [ ] Panel styling matches Prism Bank design (dark, glass effect)
- [ ] Panel is responsive (mobile-friendly)
- [ ] Z-index correctly below modals, above page content
- [ ] Component added to Layout.astro with `client:load`
- [ ] Panel visible in CMS preview mode
