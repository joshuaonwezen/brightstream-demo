<script lang="ts">
  /**
   * QuickActions Module
   * Primary CTAs for common banking tasks
   * Supports different action sets for personal/business accounts
   */
  import SectionCard from '../../SectionCard.svelte';
  import { getQuickActions } from '../../config';
  import type { AccountType } from '../../types';

  interface Props {
    accountType: AccountType;
  }

  let { accountType }: Props = $props();

  const actions = $derived(getQuickActions(accountType));

  // SVG icons for quick actions
  const icons: Record<string, string> = {
    'arrows-right-left': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" /></svg>`,
    'document-text': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>`,
    'arrow-down-tray': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>`,
    'document-chart-bar': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25M9 16.5v.75m3-3v3M15 12v5.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>`,
    'building-office': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>`,
    'paper-airplane': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" /></svg>`,
  };

  const sectionIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>`;
</script>

<SectionCard title="Quick Actions" icon={sectionIcon} variant="compact">
  <div class="quick-actions-grid">
    {#each actions as action (action.id)}
      <button class="quick-action-btn" type="button">
        <span class="quick-action-icon">
          {@html icons[action.icon] || ''}
        </span>
        <span class="quick-action-label">{action.label}</span>
      </button>
    {/each}
  </div>
</SectionCard>

<style>
  /* Compact 2-column grid for right rail placement */
  .quick-actions-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem;
  }

  .quick-action-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.375rem;
    padding: 0.75rem 0.5rem;
    background: var(--bg-secondary, #f8f6f1);
    border: 1px solid var(--border, rgba(10, 22, 40, 0.08));
    border-radius: var(--radius-md, 12px);
    cursor: pointer;
    transition: all var(--transition-fast, 150ms ease);
  }

  .quick-action-btn:hover {
    background: var(--bg-card, #ffffff);
    border-color: var(--accent, #d4af37);
    box-shadow: 0 2px 8px rgba(10, 22, 40, 0.06);
  }

  .quick-action-btn:active {
    transform: scale(0.98);
  }

  .quick-action-icon {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--accent-light, rgba(212, 175, 55, 0.1));
    border-radius: var(--radius-sm, 8px);
    color: var(--accent, #d4af37);
  }

  .quick-action-icon :global(svg) {
    width: 18px;
    height: 18px;
  }

  .quick-action-label {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-primary, #0a1628);
    text-align: center;
    line-height: 1.2;
  }
</style>
