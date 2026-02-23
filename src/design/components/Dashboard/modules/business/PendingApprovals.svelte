<script lang="ts">
  /**
   * PendingApprovals Module (Business only)
   * Items requiring multi-user approval
   * Uses highlight variant for urgency indication
   */
  import SectionCard from '../../SectionCard.svelte';
  import type { ApprovalRequest } from '../../types';

  interface Props {
    approvals: ApprovalRequest[];
  }

  let { approvals }: Props = $props();

  const pendingApprovals = $derived(
    approvals.filter(a => a.status === 'pending').slice(0, 5)
  );

  const urgentCount = $derived(
    pendingApprovals.filter(a => a.urgency === 'urgent').length
  );

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  }

  function formatDate(date: Date | string): string {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
    }).format(new Date(date));
  }

  const typeIcons: Record<string, string> = {
    payment: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" /></svg>`,
    transfer: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" /></svg>`,
    vendor: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>`,
    expense: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 14.25l6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185ZM9.75 9h.008v.008H9.75V9Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 4.5h.008v.008h-.008V13.5Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg>`,
    card_request: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" /></svg>`,
  };

  const sectionIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" /></svg>`;
</script>

<SectionCard
  title="Pending Approvals"
  icon={sectionIcon}
  variant="compact"
  highlight={urgentCount > 0}
  actionLabel="View All"
  actionHref="/approvals"
>
  {#if pendingApprovals.length === 0}
    <div class="empty-state">
      <span class="empty-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      </span>
      <p class="empty-text">No pending approvals.</p>
    </div>
  {:else}
    <div class="approvals-list">
      {#each pendingApprovals as approval (approval.id)}
        <div class="approval-item" class:approval-urgent={approval.urgency === 'urgent'}>
          <div class="approval-icon">
            {@html typeIcons[approval.type] || typeIcons.payment}
          </div>
          <div class="approval-content">
            <div class="approval-header">
              <h4 class="approval-title">{approval.title}</h4>
              {#if approval.urgency === 'urgent'}
                <span class="urgent-badge">Urgent</span>
              {/if}
            </div>
            <div class="approval-meta">
              <span class="approval-requester">
                {approval.requestedBy.name}
              </span>
              <span class="approval-separator">·</span>
              <span class="approval-date">
                {formatDate(approval.requestedDate)}
              </span>
            </div>
            {#if approval.amount}
              <p class="approval-amount">{formatCurrency(approval.amount)}</p>
            {/if}
          </div>
          <div class="approval-actions">
            <button class="btn-approve" type="button" aria-label="Approve">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </button>
            <button class="btn-reject" type="button" aria-label="Reject">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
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

  .approvals-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .approval-item {
    display: flex;
    gap: 0.75rem;
    padding: 0.875rem;
    background: var(--bg-secondary, #f8f6f1);
    border-radius: var(--radius-md, 12px);
    border: 1px solid var(--border, rgba(10, 22, 40, 0.08));
    transition: all var(--transition-fast, 150ms ease);
  }

  .approval-item:hover {
    border-color: var(--border-medium, rgba(10, 22, 40, 0.12));
  }

  .approval-urgent {
    background: var(--warning-light, rgba(217, 119, 6, 0.05));
    border-color: rgba(217, 119, 6, 0.2);
  }

  .approval-icon {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg-card, #ffffff);
    border-radius: var(--radius-sm, 8px);
    color: var(--accent-secondary, #0d4d56);
    flex-shrink: 0;
  }

  .approval-icon :global(svg) {
    width: 20px;
    height: 20px;
  }

  .approval-content {
    flex: 1;
    min-width: 0;
  }

  .approval-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.25rem;
  }

  .approval-title {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--text-primary, #0a1628);
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .urgent-badge {
    display: inline-flex;
    padding: 0.125rem 0.5rem;
    background: var(--warning, #d97706);
    color: white;
    font-size: 0.625rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-radius: var(--radius-full, 9999px);
    flex-shrink: 0;
  }

  .approval-meta {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    font-size: 0.75rem;
    color: var(--text-muted, #6b7280);
  }

  .approval-separator {
    color: var(--border-medium, rgba(10, 22, 40, 0.2));
  }

  .approval-amount {
    font-family: ui-monospace, monospace;
    font-size: 0.9375rem;
    font-weight: 700;
    color: var(--text-primary, #0a1628);
    margin: 0.375rem 0 0;
  }

  .approval-actions {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
    flex-shrink: 0;
  }

  .btn-approve,
  .btn-reject {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: var(--radius-sm, 8px);
    cursor: pointer;
    transition: all var(--transition-fast, 150ms ease);
  }

  .btn-approve {
    background: var(--success-light, rgba(5, 150, 105, 0.1));
    color: var(--success, #059669);
  }

  .btn-approve:hover {
    background: var(--success, #059669);
    color: white;
  }

  .btn-reject {
    background: var(--error-light, rgba(220, 38, 38, 0.1));
    color: var(--error, #dc2626);
  }

  .btn-reject:hover {
    background: var(--error, #dc2626);
    color: white;
  }

  .btn-approve :global(svg),
  .btn-reject :global(svg) {
    width: 14px;
    height: 14px;
  }
</style>
