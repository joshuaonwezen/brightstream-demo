---
id: story-9.4
epic: 9
title: Persona Selection with ODP Identification
status: done
priority: high
points: 5
assignee: ''
tags: [demo-controls, personas, odp, zaius, identification, personalization]
created: 2026-01-06
updated: 2026-01-06
---

# Story 9.4: Persona Selection with ODP Identification

## User Story

As a **demo presenter**,
I want **to select a demo persona from the controls panel with automatic ODP identification**,
So that **I can demonstrate personalisation, segmentation, and targeting features**.

## Requirements Covered

- **FR37**: Demo Controls shall provide a toggle/selector for choosing between predefined demo personas
- **FR39**: When a persona is selected, system shall first clear all cookies and localStorage (reset), then call `Zaius.customer()` API to identify the new user in ODP

## Acceptance Criteria

### AC 9.4.1: Persona Options Display

**Given** I am viewing the Demo Controls panel
**When** I view the persona selector
**Then** I see two options: "Personal Banking" and "Business Banking"
**And** I can see which persona is currently selected (if any)

### AC 9.4.2: First Persona Selection

**Given** no persona is currently selected
**When** I select a persona (e.g., "Personal Banking")
**Then** the system calls `Zaius.customer()` with that persona's identifier
**And** the persona selector shows the selected persona as active

### AC 9.4.3: Switching Personas (Reset-then-Identify)

**Given** a persona is already selected (e.g., "Personal Banking")
**When** I select a different persona (e.g., "Business Banking")
**Then** the system first clears all cookies and localStorage (reset)
**And** then calls `Zaius.customer()` with the new persona's identifier
**And** any previous login state is cleared
**And** the persona selector shows the new selection as active

### AC 9.4.4: Data Available After Selection

**Given** I select a persona
**When** the ODP identification completes
**Then** the persona's data is available for login (Story 9.5)

## Technical Notes

### ODP Integration

The ODP script is already integrated via `src/components/tracking/OdpTracking.astro`. The `window.zaius` object is available globally.

### Zaius.customer() API Call

```typescript
declare global {
  interface Window {
    zaius?: {
      customer: (data: {
        customer_id?: string;
        email?: string;
        first_name?: string;
        last_name?: string;
        [key: string]: any;
      }) => void;
      event: (eventName: string, data?: Record<string, any>) => void;
    };
  }
}

/**
 * Identify persona in ODP
 */
export function identifyPersonaInOdp(persona: DemoPersona): void {
  if (typeof window !== 'undefined' && window.zaius) {
    window.zaius.customer({
      customer_id: persona.id,
      email: persona.profile.email,
      first_name: persona.profile.firstName,
      last_name: persona.profile.lastName,
      // Custom fields for segmentation
      persona_type: persona.type, // 'personal' | 'business'
      demo_user: true,
    });

    // Optionally track persona selection event
    window.zaius.event('demo_persona_selected', {
      persona_id: persona.id,
      persona_type: persona.type,
    });
  }
}
```

### Persona Selector Component

Add to DemoControls.svelte:

```svelte
<script lang="ts">
  import { getAllPersonas, getPersonaById } from '$lib/demo/personas';
  import { resetDemoState, getSelectedPersonaId, setSelectedPersonaId } from '$lib/demo/state';
  import { identifyPersonaInOdp } from '$lib/demo/odp';

  const personas = getAllPersonas();
  let selectedId = $state(getSelectedPersonaId());

  async function selectPersona(personaId: string) {
    const previousId = selectedId;

    // If switching personas, reset first
    if (previousId && previousId !== personaId) {
      resetDemoState();
    }

    // Get persona data
    const persona = getPersonaById(personaId);
    if (!persona) return;

    // Save selection
    setSelectedPersonaId(personaId);
    selectedId = personaId;

    // Identify in ODP
    identifyPersonaInOdp(persona);

    // Dispatch event for other components
    window.dispatchEvent(new CustomEvent('demo:persona-selected', {
      detail: { persona }
    }));
  }
</script>

<div class="flex items-center gap-2">
  <span class="text-white/40 text-xs mr-2">Persona:</span>
  {#each personas as persona}
    <button
      class="btn btn-sm {selectedId === persona.id ? 'btn-primary' : 'btn-ghost text-white/70'}"
      onclick={() => selectPersona(persona.id)}
    >
      {#if selectedId === persona.id}
        <svg><!-- checkmark icon --></svg>
      {/if}
      {persona.displayName}
    </button>
  {/each}
</div>
```

### Create ODP Helper Module

Create `src/lib/demo/odp.ts`:

```typescript
import type { DemoPersona } from './personas';

/**
 * Identify a demo persona in ODP via Zaius.customer()
 */
export function identifyPersonaInOdp(persona: DemoPersona): void {
  if (typeof window === 'undefined' || !window.zaius) {
    console.warn('ODP (Zaius) not available');
    return;
  }

  window.zaius.customer({
    customer_id: persona.id,
    email: persona.credentials.email,
    first_name: persona.profile.firstName,
    last_name: persona.profile.lastName,
    persona_type: persona.type,
    demo_user: true,
  });
}

/**
 * Track persona selection event
 */
export function trackPersonaSelected(persona: DemoPersona): void {
  if (typeof window === 'undefined' || !window.zaius) return;

  window.zaius.event('demo_persona_selected', {
    persona_id: persona.id,
    persona_type: persona.type,
    persona_name: persona.displayName,
  });
}

/**
 * Clear ODP identification (on reset)
 */
export function clearOdpIdentification(): void {
  // Note: Clearing Zaius identity may require specific API calls
  // or simply relies on cookie clearing from reset
  console.log('ODP identification cleared via cookie reset');
}
```

### Visual Indicators

- Unselected: Ghost button style, muted text
- Selected: Primary button style with checkmark icon
- Hover: Subtle highlight effect

### Edge Cases

1. **ODP not loaded**: Log warning, continue with localStorage persistence
2. **Same persona re-selected**: No-op, don't reset
3. **Page refresh**: Read `prism-bank-persona` from localStorage, restore visual state

## Dependencies

- **Blocked by**: Story 9.1 (needs persona data), Story 9.2 (needs panel), Story 9.3 (needs reset function)
- **Blocks**: Story 9.5 (login uses selected persona)
- **Can parallel with**: None

## Definition of Done

- [ ] Persona selector UI added to Demo Controls panel
- [ ] Two personas displayed: "Personal Banking" and "Business Banking"
- [ ] Selected persona visually indicated (checkmark, highlight)
- [ ] Selecting first persona calls `Zaius.customer()` with persona data
- [ ] Switching personas: resets state first, then identifies new persona
- [ ] Selected persona ID persisted in localStorage
- [ ] Page refresh restores persona selection state
- [ ] `demo:persona-selected` event dispatched on selection
- [ ] ODP helper module created (`src/lib/demo/odp.ts`)
- [ ] Works gracefully when ODP is not loaded
