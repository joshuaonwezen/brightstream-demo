<script lang="ts">
  /**
   * InvoicesOverview Module (Business only)
   * Outstanding, due soon, and recent invoices
   */
  import SectionCard from '../../SectionCard.svelte';
  import type { Invoice, InvoicesSummary } from '../../types';

  interface Props {
    invoices: Invoice[];
    summary?: InvoicesSummary;
  }

  let { invoices, summary }: Props = $props();

  // Show most recent 5 invoices, prioritizing overdue/outstanding
  const displayInvoices = $derived.by(() => {
    const sorted = [...invoices].sort((a, b) => {
      // Prioritize overdue, then outstanding
      const statusOrder = { overdue: 0, sent: 1, viewed: 2, partial: 3, draft: 4, paid: 5 };
      const orderA = statusOrder[a.status] ?? 5;
      const orderB = statusOrder[b.status] ?? 5;
      if (orderA !== orderB) return orderA - orderB;
      // Then by due date
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    });
    return sorted.slice(0, 5);
  });

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function formatDate(date: Date | string): string {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
    }).format(new Date(date));
  }

  const statusStyles: Record<string, { class: string; label: string }> = {
    draft: { class: 'status-draft', label: 'Draft' },
    sent: { class: 'status-sent', label: 'Sent' },
    viewed: { class: 'status-viewed', label: 'Viewed' },
    partial: { class: 'status-partial', label: 'Partial' },
    paid: { class: 'status-paid', label: 'Paid' },
    overdue: { class: 'status-overdue', label: 'Overdue' },
  };

  const sectionIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>`;
</script>

<SectionCard title="Invoices" icon={sectionIcon} actionLabel="View All" actionHref="/invoices">
  <!-- Summary Metrics -->
  {#if summary}
    <div class="invoice-metrics">
      <div class="metric">
        <span class="metric-value">{formatCurrency(summary.outstanding)}</span>
        <span class="metric-label">Outstanding</span>
      </div>
      <div class="metric metric-warning">
        <span class="metric-value">{summary.overdueCount}</span>
        <span class="metric-label">Overdue</span>
      </div>
      <div class="metric metric-success">
        <span class="metric-value">{formatCurrency(summary.paidThisMonth)}</span>
        <span class="metric-label">Paid This Month</span>
      </div>
    </div>
  {/if}

  <!-- Invoice List -->
  {#if displayInvoices.length === 0}
    <div class="empty-state">
      <p class="empty-text">No invoices yet. Create your first invoice to get paid faster.</p>
      <button class="btn-create" type="button">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Create Invoice
      </button>
    </div>
  {:else}
    <div class="invoices-list">
      {#each displayInvoices as invoice (invoice.id)}
        {@const style = statusStyles[invoice.status] || statusStyles.draft}
        <div class="invoice-row">
          <div class="invoice-main">
            <div class="invoice-customer">{invoice.customerName}</div>
            <div class="invoice-meta">
              <span class="invoice-number">#{invoice.number}</span>
              <span class="invoice-separator">·</span>
              <span class="invoice-due">Due {formatDate(invoice.dueDate)}</span>
            </div>
          </div>
          <div class="invoice-right">
            <span class="invoice-amount">{formatCurrency(invoice.amount)}</span>
            <span class="invoice-status {style.class}">{style.label}</span>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</SectionCard>

<style>
  .invoice-metrics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    padding-bottom: 1.25rem;
    margin-bottom: 1.25rem;
    border-bottom: 1px solid var(--border, rgba(10, 22, 40, 0.08));
  }

  .metric {
    text-align: center;
  }

  .metric-value {
    display: block;
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--text-primary, #0a1628);
    letter-spacing: -0.02em;
  }

  .metric-warning .metric-value {
    color: var(--warning, #d97706);
  }

  .metric-success .metric-value {
    color: var(--success, #059669);
  }

  .metric-label {
    display: block;
    font-size: 0.75rem;
    color: var(--text-muted, #6b7280);
    margin-top: 0.25rem;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    font-weight: 500;
  }

  .invoices-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .invoice-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.75rem;
    background: var(--bg-secondary, #f8f6f1);
    border-radius: var(--radius-md, 12px);
    transition: all var(--transition-fast, 150ms ease);
    cursor: pointer;
  }

  .invoice-row:hover {
    background: var(--bg-card, #ffffff);
    box-shadow: 0 2px 8px rgba(10, 22, 40, 0.06);
  }

  .invoice-main {
    flex: 1;
    min-width: 0;
  }

  .invoice-customer {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--text-primary, #0a1628);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .invoice-meta {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    margin-top: 0.125rem;
    font-size: 0.75rem;
    color: var(--text-muted, #6b7280);
  }

  .invoice-number {
    font-family: ui-monospace, monospace;
  }

  .invoice-separator {
    color: var(--border-medium, rgba(10, 22, 40, 0.2));
  }

  .invoice-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.25rem;
    flex-shrink: 0;
  }

  .invoice-amount {
    font-family: ui-monospace, monospace;
    font-size: 0.9375rem;
    font-weight: 700;
    color: var(--text-primary, #0a1628);
  }

  .invoice-status {
    display: inline-block;
    padding: 0.125rem 0.5rem;
    border-radius: var(--radius-full, 9999px);
    font-size: 0.6875rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .status-draft {
    background: var(--bg-secondary, #f8f6f1);
    color: var(--text-muted, #6b7280);
  }

  .status-sent {
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
  }

  .status-viewed {
    background: var(--accent-light, rgba(212, 175, 55, 0.1));
    color: var(--accent, #d4af37);
  }

  .status-partial {
    background: var(--warning-light, rgba(217, 119, 6, 0.1));
    color: var(--warning, #d97706);
  }

  .status-paid {
    background: var(--success-light, rgba(5, 150, 105, 0.1));
    color: var(--success, #059669);
  }

  .status-overdue {
    background: var(--error-light, rgba(220, 38, 38, 0.1));
    color: var(--error, #dc2626);
  }

  .empty-state {
    text-align: center;
    padding: 1rem 0;
  }

  .empty-text {
    font-size: 0.875rem;
    color: var(--text-secondary, #4b5563);
    margin-bottom: 1rem;
  }

  .btn-create {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.625rem 1rem;
    background: var(--accent, #d4af37);
    color: white;
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.875rem;
    font-weight: 600;
    border: none;
    border-radius: var(--radius-md, 12px);
    cursor: pointer;
    transition: all var(--transition-fast, 150ms ease);
  }

  .btn-create:hover {
    background: var(--accent-hover, #c9a227);
  }

  .btn-create :global(svg) {
    width: 18px;
    height: 18px;
  }
</style>
