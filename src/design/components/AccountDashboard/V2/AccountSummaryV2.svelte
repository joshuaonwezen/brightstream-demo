<script lang="ts">
  /**
   * AccountSummaryV2 - Enhanced account cards grid for V2 dashboard
   * Uses AccountCardEnhanced for premium styling
   */
  import type { MockAccount } from '../../../../lib/mock/user';
  import AccountCardEnhanced from './AccountCardEnhanced.svelte';

  interface Props {
    accounts: MockAccount[];
  }

  let { accounts }: Props = $props();
</script>

<div class="account-summary-v2">
  <div class="summary-header">
    <h2 class="summary-title">Your Accounts</h2>
    <div class="title-accent"></div>
  </div>

  <div class="accounts-grid">
    {#each accounts as account (account.id)}
      <AccountCardEnhanced {account} />
    {/each}
  </div>
</div>

<style>
  .account-summary-v2 {
    /* Container styles */
  }

  .summary-header {
    margin-bottom: 1.75rem;
  }

  .summary-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-primary, #f1f5f9);
    margin: 0 0 0.5rem 0;
    letter-spacing: -0.02em;
  }

  .title-accent {
    width: 60px;
    height: 3px;
    background: linear-gradient(90deg, var(--gold, #d4af37) 0%, transparent 100%);
    border-radius: 2px;
  }

  .accounts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  @media (max-width: 640px) {
    .accounts-grid {
      grid-template-columns: 1fr;
      gap: 1rem;
    }
  }
</style>
