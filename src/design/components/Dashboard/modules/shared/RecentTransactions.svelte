<script lang="ts">
  /**
   * RecentTransactions Module
   * Filterable transaction history wrapped in SectionCard
   */
  import SectionCard from '../../SectionCard.svelte';
  import type { Transaction } from '../../types';

  interface Props {
    transactions: Transaction[];
  }

  let { transactions }: Props = $props();

  type SortKey = 'date' | 'merchant' | 'amount';
  type SortDir = 'asc' | 'desc';

  let sortKey = $state<SortKey>('date');
  let sortDir = $state<SortDir>('desc');

  let sortedTransactions = $derived.by(() => {
    return [...transactions].sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case 'date':
          cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'merchant':
          cmp = a.merchant.localeCompare(b.merchant);
          break;
        case 'amount':
          cmp = a.amount - b.amount;
          break;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  });

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      sortKey = key;
      sortDir = 'desc';
    }
  }

  function formatDate(date: Date | string): string {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(date));
  }

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  }

  const categoryClasses: Record<string, string> = {
    'Shopping': 'category-shopping',
    'Food & Drink': 'category-food',
    'Transportation': 'category-transport',
    'Groceries': 'category-groceries',
    'Entertainment': 'category-entertainment',
    'Health': 'category-health',
    'Home': 'category-home',
    'Income': 'category-income',
    'Transfer': 'category-transfer',
    'Refund': 'category-refund',
  };

  const sectionIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>`;
</script>

<SectionCard title="Recent Transactions" icon={sectionIcon} actionLabel="View All" actionHref="/transactions">
  <div class="transactions-table">
    <div class="table-scroll">
      <table class="transactions-table-inner">
        <thead class="table-header">
          <tr>
            <th class="th-date">
              <button
                class="sort-button"
                type="button"
                onclick={() => toggleSort('date')}
              >
                Date
                {#if sortKey === 'date'}
                  <span class="sort-indicator">{sortDir === 'asc' ? '↑' : '↓'}</span>
                {/if}
              </button>
            </th>
            <th class="th-merchant">
              <button
                class="sort-button"
                type="button"
                onclick={() => toggleSort('merchant')}
              >
                Description
                {#if sortKey === 'merchant'}
                  <span class="sort-indicator">{sortDir === 'asc' ? '↑' : '↓'}</span>
                {/if}
              </button>
            </th>
            <th class="th-category">
              <span class="header-label">Category</span>
            </th>
            <th class="th-amount">
              <button
                class="sort-button sort-button-right"
                type="button"
                onclick={() => toggleSort('amount')}
              >
                Amount
                {#if sortKey === 'amount'}
                  <span class="sort-indicator">{sortDir === 'asc' ? '↑' : '↓'}</span>
                {/if}
              </button>
            </th>
          </tr>
        </thead>
        <tbody class="table-body">
          {#each sortedTransactions as tx (tx.id)}
            <tr class="table-row">
              <td class="td-date">
                {formatDate(tx.date)}
              </td>
              <td class="td-merchant">
                {tx.merchant}
              </td>
              <td class="td-category">
                <span class="category-badge {categoryClasses[tx.category] || 'category-default'}">
                  {tx.category}
                </span>
              </td>
              <td class="td-amount {tx.type === 'credit' ? 'amount-credit' : 'amount-debit'}">
                {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</SectionCard>

<style>
  .transactions-table {
    margin: -1.5rem;
    margin-top: 0;
  }

  .table-scroll {
    overflow-x: auto;
  }

  .transactions-table-inner {
    width: 100%;
    border-collapse: collapse;
  }

  .table-header {
    background: var(--bg-secondary, #f8f6f1);
    border-bottom: 1px solid var(--border-medium, rgba(10, 22, 40, 0.12));
  }

  .table-header th {
    padding: 1rem;
    text-align: left;
  }

  .th-date {
    width: 120px;
  }

  .th-merchant {
    min-width: 200px;
  }

  .th-category {
    width: 140px;
  }

  .th-amount {
    width: 120px;
    text-align: right;
  }

  .sort-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.8125rem;
    font-weight: 700;
    color: var(--text-secondary, #4b5563);
    transition: all var(--transition-fast, 150ms ease);
    background: transparent;
    border: none;
    cursor: pointer;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .sort-button:hover {
    color: var(--text-primary, #0a1628);
  }

  .sort-button-right {
    margin-left: auto;
  }

  .sort-indicator {
    color: var(--accent, #d4af37);
    font-size: 1rem;
  }

  .header-label {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.8125rem;
    font-weight: 700;
    color: var(--text-secondary, #4b5563);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .table-row {
    border-bottom: 1px solid var(--border, rgba(10, 22, 40, 0.08));
    transition: all var(--transition-fast, 150ms ease);
  }

  .table-row:last-child {
    border-bottom: none;
  }

  .table-row:hover {
    background-color: var(--bg-secondary, #f8f6f1);
  }

  .td-date {
    padding: 1rem;
    font-size: 0.875rem;
    color: var(--text-secondary, #4b5563);
    font-weight: 500;
  }

  .td-merchant {
    padding: 1rem;
    font-weight: 600;
    color: var(--text-primary, #0a1628);
    font-size: 0.9375rem;
  }

  .td-category {
    padding: 1rem;
  }

  .td-amount {
    padding: 1rem;
    text-align: right;
    font-family: ui-monospace, monospace;
    font-weight: 700;
    font-size: 1rem;
  }

  .amount-credit {
    color: var(--success, #059669);
  }

  .amount-debit {
    color: var(--error, #dc2626);
  }

  .category-badge {
    display: inline-block;
    padding: 0.375rem 0.75rem;
    border-radius: var(--radius-full, 9999px);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: capitalize;
    border: 1px solid transparent;
  }

  /* Category color variations */
  .category-shopping {
    background-color: var(--accent-light, rgba(212, 175, 55, 0.1));
    color: var(--accent, #d4af37);
    border-color: var(--border-accent, rgba(212, 175, 55, 0.2));
  }

  .category-food,
  .category-groceries {
    background-color: var(--success-light, rgba(5, 150, 105, 0.1));
    color: var(--success, #059669);
    border-color: rgba(5, 150, 105, 0.2);
  }

  .category-transport {
    background-color: var(--accent-secondary-light, rgba(13, 77, 86, 0.1));
    color: var(--accent-secondary, #0d4d56);
    border-color: rgba(13, 77, 86, 0.2);
  }

  .category-entertainment {
    background-color: rgba(124, 58, 237, 0.1);
    color: #7c3aed;
    border-color: rgba(124, 58, 237, 0.2);
  }

  .category-health {
    background-color: var(--error-light, rgba(220, 38, 38, 0.1));
    color: var(--error, #dc2626);
    border-color: rgba(220, 38, 38, 0.2);
  }

  .category-home {
    background-color: var(--warning-light, rgba(217, 119, 6, 0.1));
    color: var(--warning, #d97706);
    border-color: rgba(217, 119, 6, 0.2);
  }

  .category-income,
  .category-refund {
    background-color: var(--success-light, rgba(5, 150, 105, 0.1));
    color: var(--success, #059669);
    border-color: rgba(5, 150, 105, 0.2);
  }

  .category-transfer {
    background-color: var(--accent-light, rgba(212, 175, 55, 0.1));
    color: var(--accent, #d4af37);
    border-color: var(--border-accent, rgba(212, 175, 55, 0.2));
  }

  .category-default {
    background-color: var(--bg-secondary, #f8f6f1);
    color: var(--text-secondary, #4b5563);
    border-color: var(--border, rgba(10, 22, 40, 0.08));
  }
</style>
