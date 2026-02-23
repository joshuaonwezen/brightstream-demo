<script lang="ts">
  import type { MockAccount } from '../../../lib/mock/user';

  interface Props {
    accounts: MockAccount[];
  }

  let { accounts }: Props = $props();

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  }

  const accountIcons: Record<string, string> = {
    checking: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>`,
    savings: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
    credit: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>`,
  };

  const accountColorClasses: Record<string, { card: string; icon: string }> = {
    checking: { card: 'account-card-checking', icon: 'account-icon-checking' },
    savings: { card: 'account-card-savings', icon: 'account-icon-savings' },
    credit: { card: 'account-card-credit', icon: 'account-icon-credit' },
  };
</script>

<div class="account-summary">
  <h2 class="summary-title">Your Accounts</h2>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    {#each accounts as account}
      {@const classes = accountColorClasses[account.type]}
      <div class="account-card {classes.card}">
        <div class="p-5">
          <!-- Header -->
          <div class="flex items-center gap-3">
            <span class="{classes.icon}">
              {@html accountIcons[account.type]}
            </span>
            <div>
              <h3 class="account-name">{account.name}</h3>
              <p class="account-number">{account.accountNumber}</p>
            </div>
          </div>

          <!-- Balance -->
          <div class="mt-4">
            <p class="account-balance">
              {formatCurrency(account.balance)}
            </p>
            <p class="balance-label">
              {account.type === 'credit' ? 'Current Balance' : 'Available Balance'}
            </p>
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>

<style>
  .account-summary {
    /* Container styles */
  }

  .summary-title {
    font-size: 1.375rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 1.5rem;
    letter-spacing: -0.015em;
  }

  .account-card {
    background: var(--bg-card);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-card);
    transition: all var(--transition-slow);
    border: 1px solid var(--border);
    position: relative;
    overflow: hidden;
  }

  .account-card:hover {
    box-shadow: var(--shadow-card-hover);
    transform: translateY(-4px);
  }

  /* Accent stripe at top of card */
  .account-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    pointer-events: none;
  }

  .account-card-checking::before {
    background: var(--accent);
  }

  .account-card-savings::before {
    background: var(--success);
  }

  .account-card-credit::before {
    background: var(--warning);
  }

  /* Icon container */
  .account-icon-checking,
  .account-icon-savings,
  .account-icon-credit {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: var(--radius-md);
    flex-shrink: 0;
  }

  .account-icon-checking {
    background: var(--accent-light);
    color: var(--accent);
  }

  .account-icon-savings {
    background: var(--success-light);
    color: var(--success);
  }

  .account-icon-credit {
    background: var(--warning-light);
    color: var(--warning);
  }

  .account-name {
    font-weight: 600;
    color: var(--text-primary);
    font-size: 0.9375rem;
    letter-spacing: -0.01em;
  }

  .account-number {
    font-size: 0.75rem;
    color: var(--text-muted);
    margin-top: 0.125rem;
    font-family: monospace;
  }

  .account-balance {
    font-size: 1.875rem;
    font-weight: 800;
    color: var(--text-primary);
    letter-spacing: -0.025em;
  }

  .balance-label {
    font-size: 0.8125rem;
    color: var(--text-secondary);
    margin-top: 0.375rem;
    font-weight: 500;
  }
</style>
