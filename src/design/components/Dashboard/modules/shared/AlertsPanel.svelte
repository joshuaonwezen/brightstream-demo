<script lang="ts">
  /**
   * AlertsPanel Module
   * Important notices requiring user attention
   * Uses compact variant for right rail placement
   */
  import SectionCard from '../../SectionCard.svelte';
  import type { Alert } from '../../types';

  interface Props {
    alerts: Alert[];
  }

  let { alerts }: Props = $props();

  // Local state for dismissed alerts
  let dismissedIds = $state<Set<string>>(new Set());

  const visibleAlerts = $derived(
    alerts.filter(a => !dismissedIds.has(a.id)).slice(0, 5)
  );

  function dismissAlert(id: string) {
    dismissedIds = new Set([...dismissedIds, id]);
  }

  function formatTime(timestamp: Date | string): string {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  const alertTypeStyles: Record<string, { bg: string; border: string; icon: string }> = {
    info: {
      bg: 'alert-bg-info',
      border: 'alert-border-info',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg>`,
    },
    warning: {
      bg: 'alert-bg-warning',
      border: 'alert-border-warning',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" /></svg>`,
    },
    error: {
      bg: 'alert-bg-error',
      border: 'alert-border-error',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" /></svg>`,
    },
    success: {
      bg: 'alert-bg-success',
      border: 'alert-border-success',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>`,
    },
  };

  const sectionIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" /></svg>`;
</script>

<SectionCard title="Alerts" icon={sectionIcon} variant="compact">
  {#if visibleAlerts.length === 0}
    <div class="empty-state">
      <span class="empty-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      </span>
      <p class="empty-text">All caught up! No new alerts.</p>
    </div>
  {:else}
    <div class="alerts-list">
      {#each visibleAlerts as alert (alert.id)}
        {@const styles = alertTypeStyles[alert.type] || alertTypeStyles.info}
        <div class="alert-item {styles.bg} {styles.border}" class:alert-unread={!alert.isRead}>
          <div class="alert-icon-wrap">
            {@html styles.icon}
          </div>
          <div class="alert-content">
            <div class="alert-header">
              <h4 class="alert-title">{alert.title}</h4>
              <span class="alert-time">{formatTime(alert.timestamp)}</span>
            </div>
            <p class="alert-message">{alert.message}</p>
            {#if alert.actionLabel}
              <a href={alert.actionHref || '#'} class="alert-action">
                {alert.actionLabel} →
              </a>
            {/if}
          </div>
          {#if alert.dismissible}
            <button
              class="alert-dismiss"
              type="button"
              onclick={() => dismissAlert(alert.id)}
              aria-label="Dismiss alert"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          {/if}
        </div>
      {/each}
    </div>
  {/if}
</SectionCard>

<style>
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.5rem 1rem;
    text-align: center;
  }

  .empty-icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--success-light, rgba(5, 150, 105, 0.1));
    border-radius: var(--radius-full, 9999px);
    color: var(--success, #059669);
    margin-bottom: 0.75rem;
  }

  .empty-icon :global(svg) {
    width: 24px;
    height: 24px;
  }

  .empty-text {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.875rem;
    color: var(--text-secondary, #4b5563);
    margin: 0;
  }

  .alerts-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .alert-item {
    display: flex;
    gap: 0.75rem;
    padding: 0.875rem;
    border-radius: var(--radius-md, 12px);
    border-width: 1px;
    border-style: solid;
    position: relative;
  }

  .alert-unread::before {
    content: '';
    position: absolute;
    top: 0.875rem;
    left: 0.5rem;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent, #d4af37);
  }

  .alert-icon-wrap {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .alert-icon-wrap :global(svg) {
    width: 20px;
    height: 20px;
  }

  .alert-content {
    flex: 1;
    min-width: 0;
  }

  .alert-header {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    margin-bottom: 0.25rem;
  }

  .alert-title {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--text-primary, #0a1628);
    margin: 0;
    flex: 1;
  }

  .alert-time {
    font-size: 0.75rem;
    color: var(--text-muted, #6b7280);
    flex-shrink: 0;
  }

  .alert-message {
    font-size: 0.8125rem;
    color: var(--text-secondary, #4b5563);
    margin: 0;
    line-height: 1.4;
  }

  .alert-action {
    display: inline-block;
    margin-top: 0.5rem;
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--accent, #d4af37);
    text-decoration: none;
    transition: color var(--transition-fast, 150ms ease);
  }

  .alert-action:hover {
    color: var(--accent-hover, #c9a227);
  }

  .alert-dismiss {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    border-radius: var(--radius-sm, 8px);
    color: var(--text-muted, #6b7280);
    cursor: pointer;
    transition: all var(--transition-fast, 150ms ease);
    flex-shrink: 0;
  }

  .alert-dismiss:hover {
    background: var(--bg-secondary, #f8f6f1);
    color: var(--text-primary, #0a1628);
  }

  .alert-dismiss :global(svg) {
    width: 16px;
    height: 16px;
  }

  /* Alert type backgrounds and borders */
  .alert-bg-info {
    background: rgba(59, 130, 246, 0.05);
  }
  .alert-border-info {
    border-color: rgba(59, 130, 246, 0.15);
    color: #3b82f6;
  }

  .alert-bg-warning {
    background: var(--warning-light, rgba(217, 119, 6, 0.05));
  }
  .alert-border-warning {
    border-color: rgba(217, 119, 6, 0.15);
    color: var(--warning, #d97706);
  }

  .alert-bg-error {
    background: var(--error-light, rgba(220, 38, 38, 0.05));
  }
  .alert-border-error {
    border-color: rgba(220, 38, 38, 0.15);
    color: var(--error, #dc2626);
  }

  .alert-bg-success {
    background: var(--success-light, rgba(5, 150, 105, 0.05));
  }
  .alert-border-success {
    border-color: rgba(5, 150, 105, 0.15);
    color: var(--success, #059669);
  }
</style>
