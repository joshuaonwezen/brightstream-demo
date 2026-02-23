<script lang="ts">
  import type { MockTransaction } from '../../../lib/mock/user';

  interface Props {
    transactions: MockTransaction[];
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

  function formatDate(date: Date): string {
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
</script>

<div class="transaction-list">
  <h2 class="list-title">Recent Transactions</h2>

  <div class="table-wrapper">
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead class="table-header">
          <tr>
            <th class="text-left p-4">
              <button
                class="sort-button"
                onclick={() => toggleSort('date')}
              >
                Date
                {#if sortKey === 'date'}
                  <span class="sort-indicator">{sortDir === 'asc' ? '\u2191' : '\u2193'}</span>
                {/if}
              </button>
            </th>
            <th class="text-left p-4">
              <button
                class="sort-button"
                onclick={() => toggleSort('merchant')}
              >
                Description
                {#if sortKey === 'merchant'}
                  <span class="sort-indicator">{sortDir === 'asc' ? '\u2191' : '\u2193'}</span>
                {/if}
              </button>
            </th>
            <th class="text-left p-4">
              <span class="header-label">Category</span>
            </th>
            <th class="text-right p-4">
              <button
                class="sort-button ml-auto"
                onclick={() => toggleSort('amount')}
              >
                Amount
                {#if sortKey === 'amount'}
                  <span class="sort-indicator">{sortDir === 'asc' ? '\u2191' : '\u2193'}</span>
                {/if}
              </button>
            </th>
          </tr>
        </thead>
        <tbody class="table-body">
          {#each sortedTransactions as tx}
            <tr class="table-row">
              <td class="table-cell-date">
                {formatDate(tx.date)}
              </td>
              <td class="table-cell-merchant">
                {tx.merchant}
              </td>
              <td class="p-4">
                <span class="category-badge {categoryClasses[tx.category] || 'category-default'}">
                  {tx.category}
                </span>
              </td>
              <td class="table-cell-amount {tx.type === 'credit' ? 'amount-credit' : 'amount-debit'}">
                {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<style>
  .transaction-list {
    /* Container */
  }

  .list-title {
    font-size: 1.375rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 1.5rem;
    letter-spacing: -0.015em;
  }

  .table-wrapper {
    background: var(--bg-card);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-card);
    overflow: hidden;
    border: 1px solid var(--border);
  }

  .table-header {
    background: var(--bg-secondary);
    border-bottom: 1px solid var(--border-medium);
  }

  .sort-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.8125rem;
    font-weight: 700;
    color: var(--text-secondary);
    transition: all var(--transition-fast);
    background: transparent;
    border: none;
    cursor: pointer;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .sort-button:hover {
    color: var(--text-primary);
  }

  .sort-indicator {
    color: var(--accent);
    font-size: 1rem;
  }

  .header-label {
    font-size: 0.8125rem;
    font-weight: 700;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .table-body {
    /* Table body styles */
  }

  .table-row {
    border-bottom: 1px solid var(--border);
    transition: all var(--transition-fast);
  }

  .table-row:last-child {
    border-bottom: none;
  }

  .table-row:hover {
    background-color: var(--bg-secondary);
  }

  .table-cell-date {
    padding: 1.125rem 1rem;
    font-size: 0.875rem;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .table-cell-merchant {
    padding: 1.125rem 1rem;
    font-weight: 600;
    color: var(--text-primary);
    font-size: 0.9375rem;
  }

  .table-cell-amount {
    padding: 1.125rem 1rem;
    text-align: right;
    font-family: ui-monospace, monospace;
    font-weight: 700;
    font-size: 1rem;
  }

  .amount-credit {
    color: var(--success);
  }

  .amount-debit {
    color: var(--error);
  }

  .category-badge {
    display: inline-block;
    padding: 0.375rem 0.75rem;
    border-radius: var(--radius-full);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: capitalize;
    border: 1px solid transparent;
  }

  /* Category color variations - light theme */
  .category-shopping {
    background-color: var(--accent-light);
    color: var(--accent);
    border-color: var(--border-accent);
  }

  .category-food,
  .category-groceries {
    background-color: var(--success-light);
    color: var(--success);
    border-color: rgba(5, 150, 105, 0.2);
  }

  .category-transport {
    background-color: var(--accent-secondary-light);
    color: var(--accent-secondary);
    border-color: rgba(13, 77, 86, 0.2);
  }

  .category-entertainment {
    background-color: rgba(124, 58, 237, 0.1);
    color: #7c3aed;
    border-color: rgba(124, 58, 237, 0.2);
  }

  .category-health {
    background-color: var(--error-light);
    color: var(--error);
    border-color: rgba(220, 38, 38, 0.2);
  }

  .category-home {
    background-color: var(--warning-light);
    color: var(--warning);
    border-color: rgba(217, 119, 6, 0.2);
  }

  .category-income,
  .category-refund {
    background-color: var(--success-light);
    color: var(--success);
    border-color: rgba(5, 150, 105, 0.2);
  }

  .category-transfer {
    background-color: var(--accent-light);
    color: var(--accent);
    border-color: var(--border-accent);
  }

  .category-default {
    background-color: var(--bg-secondary);
    color: var(--text-secondary);
    border-color: var(--border);
  }
</style>
