<script lang="ts">
  /**
   * SectionCard - Unified card wrapper for dashboard modules
   * Variants: default (left column), compact (right rail), highlight (accent border)
   */
  interface Props {
    title: string;
    icon?: string;
    actionLabel?: string;
    actionHref?: string;
    variant?: 'default' | 'compact';
    highlight?: boolean;
    loading?: boolean;
  }

  let {
    title,
    icon,
    actionLabel,
    actionHref,
    variant = 'default',
    highlight = false,
    loading = false,
  }: Props = $props();

  const isCompact = variant === 'compact';
</script>

<div
  class="section-card"
  class:section-card-compact={isCompact}
  class:section-card-highlight={highlight}
>
  <header class="section-card-header" class:section-card-header-compact={isCompact}>
    {#if icon}
      <span class="section-card-icon" class:section-card-icon-compact={isCompact}>
        {@html icon}
      </span>
    {/if}
    <h2 class="section-card-title" class:section-card-title-compact={isCompact}>
      {title}
    </h2>
    {#if actionLabel}
      <a href={actionHref || '#'} class="section-card-action">
        {actionLabel} <span class="action-arrow">→</span>
      </a>
    {/if}
  </header>

  <div class="section-card-content" class:section-card-content-compact={isCompact}>
    {#if loading}
      <div class="section-card-loading">
        <div class="skeleton-line"></div>
        <div class="skeleton-line skeleton-line-short"></div>
      </div>
    {:else}
      <slot />
    {/if}
  </div>
</div>

<style>
  /* Base card styles - matches existing card system */
  .section-card {
    background: var(--bg-card, #ffffff);
    border-radius: var(--radius-xl, 20px);
    box-shadow: var(--shadow-card, 0 2px 8px rgba(10, 22, 40, 0.04), 0 1px 2px rgba(10, 22, 40, 0.06));
    border: 1px solid var(--border, rgba(10, 22, 40, 0.08));
    overflow: hidden;
    transition: box-shadow var(--transition-slow, 300ms ease), border-color var(--transition-slow, 300ms ease);
  }

  .section-card:hover {
    box-shadow: var(--shadow-card-hover, 0 10px 30px rgba(10, 22, 40, 0.08), 0 4px 8px rgba(10, 22, 40, 0.04));
  }

  /* Compact variant for right rail */
  .section-card-compact {
    border-radius: var(--radius-lg, 16px);
  }

  /* Highlight variant - subtle accent border */
  .section-card-highlight {
    border-color: var(--accent, #d4af37);
    border-width: 1.5px;
  }

  .section-card-highlight:hover {
    border-color: var(--accent-hover, #c9a227);
  }

  /* Header styles */
  .section-card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border, rgba(10, 22, 40, 0.08));
  }

  .section-card-header-compact {
    padding: 1rem 1.25rem;
    gap: 0.5rem;
  }

  /* Icon styles */
  .section-card-icon {
    width: 36px;
    height: 36px;
    min-width: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--accent-light, rgba(212, 175, 55, 0.1));
    border-radius: var(--radius-sm, 8px);
    color: var(--accent, #d4af37);
  }

  .section-card-icon :global(svg) {
    width: 20px;
    height: 20px;
  }

  .section-card-icon-compact {
    width: 32px;
    height: 32px;
    min-width: 32px;
  }

  .section-card-icon-compact :global(svg) {
    width: 18px;
    height: 18px;
  }

  /* Title styles */
  .section-card-title {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-primary, #0a1628);
    flex: 1;
    margin: 0;
    letter-spacing: -0.01em;
  }

  .section-card-title-compact {
    font-size: 0.9375rem;
  }

  /* Action link styles */
  .section-card-action {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.875rem;
    color: var(--accent, #d4af37);
    font-weight: 500;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 0.25rem;
    transition: color var(--transition-fast, 150ms ease);
  }

  .section-card-action:hover {
    color: var(--accent-hover, #c9a227);
  }

  .action-arrow {
    transition: transform var(--transition-fast, 150ms ease);
  }

  .section-card-action:hover .action-arrow {
    transform: translateX(2px);
  }

  /* Content styles */
  .section-card-content {
    padding: 1.5rem;
  }

  .section-card-content-compact {
    padding: 1rem 1.25rem;
  }

  /* Loading skeleton */
  .section-card-loading {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .skeleton-line {
    height: 1rem;
    background: var(--bg-secondary, #f8f6f1);
    border-radius: var(--radius-sm, 8px);
    animation: skeleton-pulse 1.5s ease-in-out infinite;
  }

  .skeleton-line-short {
    width: 60%;
  }

  @keyframes skeleton-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
</style>
