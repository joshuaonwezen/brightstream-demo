<script lang="ts">
  /**
   * AccountCardEnhanced - Premium styled account card for V2 dashboard
   * Features gradient backgrounds, gold accents, and quick action buttons
   */
  import type { MockAccount } from '../../../../lib/mock/user';

  interface Props {
    account: MockAccount;
  }

  let { account }: Props = $props();

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  }

  // Credit utilization calculation (mock - assumes $10,000 limit)
  const creditLimit = 10000;
  const utilizationPercent = account.type === 'credit'
    ? Math.min((account.balance / creditLimit) * 100, 100)
    : 0;

  function handleAction(action: string) {
    console.log(`Action: ${action} for account ${account.id}`);
    // In a real app, this would open modals or navigate
  }

  // Icon based on account type
  const accountTypeLabels: Record<string, string> = {
    checking: 'Checking',
    savings: 'Savings',
    credit: 'Credit Card',
  };
</script>

<div class="account-card-enhanced">
  <!-- Decorative radial gradient -->
  <div class="card-radial-overlay"></div>

  <div class="card-content">
    <!-- Header with icon and account info -->
    <div class="card-header">
      <div class="card-icon">
        {#if account.type === 'checking'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
            <line x1="1" y1="10" x2="23" y2="10"/>
          </svg>
        {:else if account.type === 'savings'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/>
            <path d="M2 9v1c0 1.1.9 2 2 2h1"/>
            <path d="M16 11h.01"/>
          </svg>
        {:else}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
            <line x1="1" y1="10" x2="23" y2="10"/>
            <line x1="7" y1="15" x2="7" y2="15"/>
            <line x1="11" y1="15" x2="13" y2="15"/>
          </svg>
        {/if}
      </div>

      <div class="card-info">
        <span class="card-type-label">{accountTypeLabels[account.type]}</span>
        <h3 class="card-name">{account.name}</h3>
        <p class="card-number">{account.accountNumber}</p>
      </div>
    </div>

    <!-- Balance -->
    <div class="card-balance">
      <p class="balance-amount">{formatCurrency(account.balance)}</p>
      <p class="balance-label">
        {account.type === 'credit' ? 'Current Balance' : 'Available Balance'}
      </p>
    </div>

    <!-- Credit utilization bar (only for credit cards) -->
    {#if account.type === 'credit'}
      <div class="utilization-section">
        <div class="utilization-header">
          <span class="utilization-label">Credit Utilization</span>
          <span class="utilization-percent">{utilizationPercent.toFixed(0)}%</span>
        </div>
        <div class="utilization-bar">
          <div class="utilization-fill" style="width: {utilizationPercent}%"></div>
        </div>
        <p class="utilization-detail">
          {formatCurrency(account.balance)} of {formatCurrency(creditLimit)} limit
        </p>
      </div>
    {/if}

    <!-- Quick action buttons -->
    <div class="quick-actions">
      {#if account.type !== 'credit'}
        <button class="action-btn" onclick={() => handleAction('transfer')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17 1l4 4-4 4"/>
            <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
            <path d="M7 23l-4-4 4-4"/>
            <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
          </svg>
          Transfer
        </button>
      {/if}
      <button class="action-btn" onclick={() => handleAction('pay')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
          <line x1="1" y1="10" x2="23" y2="10"/>
        </svg>
        {account.type === 'credit' ? 'Pay Bill' : 'Pay'}
      </button>
      <button class="action-btn" onclick={() => handleAction('details')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="16" x2="12" y2="12"/>
          <line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
        Details
      </button>
    </div>
  </div>

  <!-- Gold accent border on left -->
  <div class="card-accent-border"></div>
</div>

<style>
  .account-card-enhanced {
    position: relative;
    background: var(--gradient-premium, linear-gradient(135deg, #0a1628 0%, #0d4d56 100%));
    border-radius: 20px;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    border: 1px solid var(--gold-border, rgba(212, 175, 55, 0.2));
    box-shadow: var(--shadow-premium, 0 20px 40px rgba(0, 0, 0, 0.3));
  }

  .account-card-enhanced:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-premium-hover, 0 30px 60px rgba(212, 175, 55, 0.2));
    border-color: var(--gold-border, rgba(212, 175, 55, 0.4));
  }

  .card-radial-overlay {
    position: absolute;
    top: -30%;
    right: -20%;
    width: 250px;
    height: 250px;
    background: var(--gradient-gold-radial, radial-gradient(circle at top right, rgba(212, 175, 55, 0.15), transparent 60%));
    pointer-events: none;
  }

  .card-content {
    position: relative;
    padding: 1.75rem;
    z-index: 1;
  }

  .card-header {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .card-icon {
    flex-shrink: 0;
    width: 52px;
    height: 52px;
    background: linear-gradient(135deg, var(--gold, #d4af37) 0%, #b8941f 100%);
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 20px rgba(212, 175, 55, 0.3);
  }

  .card-icon svg {
    width: 24px;
    height: 24px;
    stroke: var(--midnight, #0a1628);
  }

  .card-info {
    flex: 1;
    min-width: 0;
  }

  .card-type-label {
    display: inline-block;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--gold, #d4af37);
    margin-bottom: 0.25rem;
  }

  .card-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--text-primary, #f1f5f9);
    margin: 0;
    letter-spacing: -0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .card-number {
    font-size: 0.8rem;
    color: var(--text-muted, #64748b);
    margin: 0.25rem 0 0 0;
    font-family: monospace;
  }

  .card-balance {
    margin-bottom: 1.25rem;
  }

  .balance-amount {
    font-size: 2rem;
    font-weight: 800;
    color: var(--text-primary, #f1f5f9);
    margin: 0;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  .balance-label {
    font-size: 0.8rem;
    color: var(--text-secondary, #94a3b8);
    margin: 0.375rem 0 0 0;
    font-weight: 500;
  }

  /* Credit utilization styles */
  .utilization-section {
    margin-bottom: 1.25rem;
    padding: 1rem;
    background: rgba(0, 0, 0, 0.2);
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.05);
  }

  .utilization-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  }

  .utilization-label {
    font-size: 0.75rem;
    color: var(--text-secondary, #94a3b8);
    font-weight: 500;
  }

  .utilization-percent {
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--gold, #d4af37);
  }

  .utilization-bar {
    height: 6px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
    overflow: hidden;
  }

  .utilization-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--gold, #d4af37) 0%, var(--deep-teal, #0d4d56) 100%);
    border-radius: 3px;
    transition: width 0.5s ease;
  }

  .utilization-detail {
    font-size: 0.7rem;
    color: var(--text-muted, #64748b);
    margin: 0.5rem 0 0 0;
  }

  /* Quick action buttons */
  .quick-actions {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .action-btn {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.5rem 0.875rem;
    background: var(--gold-light, rgba(212, 175, 55, 0.1));
    border: 1px solid var(--gold-border, rgba(212, 175, 55, 0.3));
    border-radius: 25px;
    color: var(--gold, #d4af37);
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    white-space: nowrap;
  }

  .action-btn svg {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
  }

  .action-btn:hover {
    background: var(--gold, #d4af37);
    color: var(--midnight, #0a1628);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
  }

  /* Gold accent border on left */
  .card-accent-border {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(180deg, var(--gold, #d4af37) 0%, #b8941f 100%);
  }

  /* Responsive */
  @media (max-width: 640px) {
    .card-content {
      padding: 1.25rem;
    }

    .balance-amount {
      font-size: 1.75rem;
    }

    .quick-actions {
      gap: 0.375rem;
    }

    .action-btn {
      padding: 0.4rem 0.75rem;
      font-size: 0.7rem;
    }
  }
</style>
