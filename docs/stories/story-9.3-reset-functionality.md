---
id: story-9.3
epic: 9
title: Reset Functionality
status: done
priority: high
points: 2
assignee: ''
tags: [demo-controls, reset, localStorage, cookies, state-management]
created: 2026-01-06
updated: 2026-01-06
---

# Story 9.3: Reset Functionality

## User Story

As a **demo presenter**,
I want **a Reset button that clears all demo state**,
So that **I can quickly return to a clean state between demos**.

## Requirements Covered

- **FR36**: Demo Controls shall include a Reset button that clears all cookies and localStorage
- **NFR12**: Demo state shall be easily resettable for repeated demos

## Acceptance Criteria

### AC 9.3.1: Reset Button Clears State

**Given** I am viewing the Demo Controls panel
**When** I click the Reset button
**Then** all localStorage items related to the demo are cleared
**And** all cookies are cleared
**And** any selected persona is deselected
**And** any logged-in state is cleared

### AC 9.3.2: UI Updates After Reset

**Given** I have a persona selected and am logged in
**When** I click the Reset button
**Then** the persona selector shows no selection
**And** the header shows logged-out state
**And** navigating to /account shows not-logged-in state

### AC 9.3.3: Visual Confirmation

**Given** I click the Reset button
**When** the reset completes
**Then** I see visual confirmation (button state change or brief message)

## Technical Notes

### State Management Module

Create `src/lib/demo/state.ts`:

```typescript
/**
 * Reset all demo state - clears localStorage and cookies
 */
export function resetDemoState(): void {
  // Clear localStorage keys
  const keysToRemove = [
    'prism-bank-user',
    'prism-bank-persona',
    'prism-demo-controls-collapsed',
  ];

  keysToRemove.forEach(key => {
    localStorage.removeItem(key);
  });

  // Clear all cookies
  document.cookie.split(';').forEach(cookie => {
    const name = cookie.split('=')[0].trim();
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  });

  // Dispatch event for other components to react
  window.dispatchEvent(new CustomEvent('demo:reset'));
}

/**
 * Get current selected persona ID from localStorage
 */
export function getSelectedPersonaId(): string | null {
  return localStorage.getItem('prism-bank-persona');
}

/**
 * Set selected persona ID in localStorage
 */
export function setSelectedPersonaId(id: string | null): void {
  if (id) {
    localStorage.setItem('prism-bank-persona', id);
  } else {
    localStorage.removeItem('prism-bank-persona');
  }
}
```

### Reset Button Component

Add to DemoControls.svelte:

```svelte
<script lang="ts">
  import { resetDemoState } from '$lib/demo/state';

  let isResetting = $state(false);
  let showConfirmation = $state(false);

  async function handleReset() {
    isResetting = true;

    // Perform reset
    resetDemoState();

    // Show confirmation briefly
    showConfirmation = true;

    // Reload page after brief delay to ensure all components update
    setTimeout(() => {
      window.location.reload();
    }, 500);
  }
</script>

<button
  class="btn btn-sm btn-ghost text-white/80 hover:text-white hover:bg-white/10"
  onclick={handleReset}
  disabled={isResetting}
>
  {#if isResetting}
    <span class="loading loading-spinner loading-xs"></span>
    Resetting...
  {:else if showConfirmation}
    <svg><!-- checkmark icon --></svg>
    Reset!
  {:else}
    <svg><!-- refresh icon --></svg>
    Reset Demo
  {/if}
</button>
```

### Event Handling

Components should listen for the `demo:reset` event:

```typescript
// In HeaderAuth.svelte or similar
window.addEventListener('demo:reset', () => {
  // Update local state to reflect logged-out status
  isLoggedIn = false;
  user = null;
});
```

### localStorage Keys to Clear

| Key | Purpose |
|-----|---------|
| `prism-bank-user` | Current logged-in user data |
| `prism-bank-persona` | Selected persona ID |
| `prism-demo-controls-collapsed` | Panel collapse state (optional to clear) |

### Cookies to Clear

Clear all cookies on the domain to ensure clean state for:
- ODP tracking cookies
- Any session-related cookies
- Preview mode cookies (if applicable)

## Dependencies

- **Blocked by**: Story 9.2 (needs panel UI)
- **Blocks**: Story 9.4 (persona switch uses reset)
- **Can parallel with**: Story 9.1 (data layer)

## Definition of Done

- [ ] `src/lib/demo/state.ts` created with reset function
- [ ] Reset button added to Demo Controls panel
- [ ] Clicking reset clears all relevant localStorage keys
- [ ] Clicking reset clears all cookies
- [ ] Visual feedback shown during and after reset
- [ ] Header updates to logged-out state after reset
- [ ] Persona selector shows no selection after reset
- [ ] `demo:reset` custom event dispatched
- [ ] Page reloads or components update to reflect clean state
- [ ] /account redirects to homepage or shows logged-out state after reset
