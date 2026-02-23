<script lang="ts">
  /**
   * AccountsSummary Module
   * Wraps existing AccountSummary in SectionCard
   */
  import SectionCard from '../../SectionCard.svelte';
  import type { Account } from '../../types';

  interface Props {
    accounts: Account[];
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
    line: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>`,
    investment: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>`,
  };

  const accountColorClasses: Record<string, { card: string; icon: string }> = {
    checking: { card: 'account-card-checking', icon: 'account-icon-checking' },
    savings: { card: 'account-card-savings', icon: 'account-icon-savings' },
    credit: { card: 'account-card-credit', icon: 'account-icon-credit' },
    line: { card: 'account-card-line', icon: 'account-icon-line' },
    investment: { card: 'account-card-investment', icon: 'account-icon-investment' },
  };

  const sectionIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" /></svg>`;
</script>

<SectionCard title="Your Accounts" icon={sectionIcon} actionLabel="View All" actionHref="/accounts">
  <div class="accounts-grid">
    {#each accounts as account (account.id)}
      {@const classes = accountColorClasses[account.type] || accountColorClasses.checking}
      <div class="account-card {classes.card}">
        <div class="account-card-inner">
          <!-- Header -->
          <div class="account-header">
            <span class="account-icon {classes.icon}">
              {@html accountIcons[account.type] || accountIcons.checking}
            </span>
            <div class="account-info">
              <h3 class="account-name">{account.name}</h3>
              <p class="account-number">{account.accountNumber}</p>
            </div>
          </div>

          <!-- Balance -->
          <div class="account-balance-section">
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
</SectionCard>

<style>
  .accounts-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  @media (min-width: 640px) {
    .accounts-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 1024px) {
    .accounts-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .account-card {
    background: var(--bg-card, #ffffff);
    border-radius: var(--radius-lg, 16px);
    box-shadow: var(--shadow-card, 0 2px 8px rgba(10, 22, 40, 0.04));
    transition: all var(--transition-slow, 300ms ease);
    border: 1px solid var(--border, rgba(10, 22, 40, 0.08));
    position: relative;
    overflow: hidden;
  }

  .account-card:hover {
    box-shadow: var(--shadow-card-hover, 0 10px 30px rgba(10, 22, 40, 0.08));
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
    background: var(--accent, #d4af37);
  }

  .account-card-savings::before {
    background: var(--success, #059669);
  }

  .account-card-credit::before {
    background: var(--warning, #d97706);
  }

  .account-card-line::before {
    background: var(--accent-secondary, #0d4d56);
  }

  .account-card-investment::before {
    background: #7c3aed;
  }

  .account-card-inner {
    padding: 1.25rem;
  }

  .account-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  /* Icon container */
  .account-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: var(--radius-md, 12px);
    flex-shrink: 0;
  }

  .account-icon :global(svg) {
    width: 24px;
    height: 24px;
  }

  .account-icon-checking {
    background: var(--accent-light, rgba(212, 175, 55, 0.1));
    color: var(--accent, #d4af37);
  }

  .account-icon-savings {
    background: var(--success-light, rgba(5, 150, 105, 0.1));
    color: var(--success, #059669);
  }

  .account-icon-credit {
    background: var(--warning-light, rgba(217, 119, 6, 0.1));
    color: var(--warning, #d97706);
  }

  .account-icon-line {
    background: var(--accent-secondary-light, rgba(13, 77, 86, 0.1));
    color: var(--accent-secondary, #0d4d56);
  }

  .account-icon-investment {
    background: rgba(124, 58, 237, 0.1);
    color: #7c3aed;
  }

  .account-info {
    flex: 1;
    min-width: 0;
  }

  .account-name {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-weight: 600;
    color: var(--text-primary, #0a1628);
    font-size: 0.9375rem;
    letter-spacing: -0.01em;
    margin: 0;
  }

  .account-number {
    font-size: 0.75rem;
    color: var(--text-muted, #6b7280);
    margin-top: 0.125rem;
    font-family: ui-monospace, monospace;
  }

  .account-balance-section {
    margin-top: 1rem;
  }

  .account-balance {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 1.75rem;
    font-weight: 800;
    color: var(--text-primary, #0a1628);
    letter-spacing: -0.025em;
    margin: 0;
  }

  .balance-label {
    font-size: 0.8125rem;
    color: var(--text-secondary, #4b5563);
    margin-top: 0.25rem;
    font-weight: 500;
  }
</style>
