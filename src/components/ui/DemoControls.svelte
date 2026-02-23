<script lang="ts">
  /**
   * Demo Controls Panel
   * Appears when scrolling to the bottom of the page (near footer)
   * Provides persona switching and reset functionality
   *
   * Story 9.2: Demo Controls Panel UI
   * Story 9.3: Reset Functionality
   * Story 9.4: Persona Selection with ODP Identification
   */

  import { onMount } from 'svelte';
  import { getAllPersonas, getPersona, type DemoPersona } from '../../lib/demo/personas';
  import {
    resetDemoState,
    getSelectedPersonaId,
    setSelectedPersonaId,
  } from '../../lib/demo/state';
  import { identifyPersonaInOdp } from '../../lib/demo/odp';

  // State
  let isVisible = $state(false);
  let selectedPersonaId = $state<string | null>(null);
  let isResetting = $state(false);

  // Get personas for selector
  const personas = getAllPersonas();

  // Initialize from localStorage on mount
  $effect(() => {
    if (typeof window !== 'undefined') {
      selectedPersonaId = getSelectedPersonaId();
    }
  });

  // Listen for reset events
  $effect(() => {
    if (typeof window === 'undefined') return;

    const handleReset = () => {
      selectedPersonaId = null;
    };

    window.addEventListener('demo:reset', handleReset);
    return () => window.removeEventListener('demo:reset', handleReset);
  });

  // Scroll detection - show when near bottom of page
  onMount(() => {
    const checkScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Show when within 200px of the bottom of the page
      const distanceFromBottom = documentHeight - (scrollTop + windowHeight);
      isVisible = distanceFromBottom < 200;
    };

    // Check initially and on scroll
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  });

  // Handle reset
  async function handleReset() {
    isResetting = true;

    // Clear all state (localStorage, cookies)
    resetDemoState();

    // Clear local component state
    selectedPersonaId = null;

    // Wait 1000ms to allow ODP to catch up before the page refreshes
    // This prevents race conditions where the page reloads before RTS reacts
    await new Promise((resolve) => setTimeout(resolve, 1000));
    isResetting = false;

    // Reload page to ensure clean state
    window.location.reload();
  }

  // Handle persona selection
  let isSelectingPersona = $state(false);

  async function handlePersonaSelect(personaType: string) {
    const previousId = selectedPersonaId;

    // If same persona, do nothing
    if (previousId === personaType) return;

    // Prevent double-clicks while processing
    if (isSelectingPersona) return;
    isSelectingPersona = true;

    // If switching personas, reset first (but don't reload)
    if (previousId && previousId !== personaType) {
      // Clear user data but keep page
      if (typeof window !== 'undefined') {
        localStorage.removeItem('prism-bank-user');
        window.dispatchEvent(
          new CustomEvent('demo:user-changed', { detail: { user: null } })
        );
      }
    }

    // Get persona data
    const persona = getPersona(personaType);
    if (!persona) {
      isSelectingPersona = false;
      return;
    }

    // Save selection
    setSelectedPersonaId(personaType);
    selectedPersonaId = personaType;

    // Identify in ODP
    identifyPersonaInOdp(persona);

    // Dispatch event for other components
    window.dispatchEvent(
      new CustomEvent('demo:persona-selected', {
        detail: { persona },
      })
    );

    // Wait 1000ms for ODP to sync identity to RTS before reloading
    // This ensures personalization is ready when the page refreshes
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Reload page so personalization takes effect
    window.location.reload();
  }
</script>

<div class="demo-controls-panel" class:visible={isVisible}>
  <div class="demo-controls-content">
    <span class="demo-label">Demo Controls</span>

    <!-- Reset Button -->
    <button
      class="reset-btn"
      class:resetting={isResetting}
      onclick={handleReset}
      disabled={isResetting}
    >
      {#if isResetting}
        <svg
          class="spin"
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
        Resetting...
      {:else}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
          />
          <path d="M3 3v5h5" />
        </svg>
        Reset
      {/if}
    </button>

    <!-- Persona Selector -->
    <div class="persona-selector">
      <span class="selector-label">Persona:</span>
      {#each personas as persona}
        <button
          class="persona-btn"
          class:active={selectedPersonaId === persona.id}
          onclick={() => handlePersonaSelect(persona.id)}
        >
          <img
            src={persona.profile.avatarUrl}
            alt={persona.displayName}
            class="persona-avatar"
          />
          <span class="persona-name">{persona.displayName}</span>
          {#if selectedPersonaId === persona.id}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              class="check-icon"
            >
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          {/if}
        </button>
      {/each}
    </div>
  </div>
</div>

<style>
  .demo-controls-panel {
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%) translateY(100%);
    background: rgba(10, 22, 40, 0.95);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(212, 175, 55, 0.3);
    border-bottom: none;
    border-radius: 12px 12px 0 0;
    padding: 0.75rem 1.5rem;
    z-index: 40;
    color: white;
    opacity: 0;
    transition: all 0.3s ease;
    max-width: 90vw;
  }

  .demo-controls-panel.visible {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }

  .demo-controls-content {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .demo-label {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: rgba(212, 175, 55, 0.8);
    font-weight: 500;
  }

  .reset-btn {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.4rem 0.75rem;
    background: rgba(240, 131, 137, 0.15);
    border: 1px solid rgba(240, 131, 137, 0.4);
    border-radius: 6px;
    color: #f08389;
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .reset-btn:hover:not(:disabled) {
    background: rgba(240, 131, 137, 0.25);
    border-color: #f08389;
  }

  .reset-btn:disabled {
    opacity: 0.7;
    cursor: wait;
  }

  .reset-btn.resetting {
    opacity: 0.7;
  }

  .spin {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .persona-selector {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .selector-label {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.6);
  }

  .persona-btn {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.3rem 0.6rem;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 16px;
    color: rgba(255, 255, 255, 0.9);
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .persona-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(212, 175, 55, 0.4);
  }

  .persona-btn.active {
    background: rgba(212, 175, 55, 0.15);
    border-color: rgba(212, 175, 55, 0.6);
  }

  .persona-avatar {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    object-fit: cover;
  }

  .persona-name {
    white-space: nowrap;
  }

  .check-icon {
    color: #d4af37;
    margin-left: 0.15rem;
  }

  /* Responsive */
  @media (max-width: 640px) {
    .demo-controls-panel {
      padding: 0.5rem 1rem;
      left: 0;
      right: 0;
      transform: translateX(0) translateY(100%);
      border-radius: 0;
      max-width: 100%;
    }

    .demo-controls-panel.visible {
      transform: translateX(0) translateY(0);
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

    .demo-label {
      display: none;
    }
  }
</style>
