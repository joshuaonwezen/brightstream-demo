<script lang="ts">
  /**
   * AccountHeader - Brightstream Authenticated Page Header
   * Provides branded gradient header for account pages matching marketing visual language.
   * Uses midnight->teal gradient background with serif typography.
   */
  interface Props {
    accountType: 'personal' | 'business';
    userName?: string;
  }

  let { accountType, userName = '' }: Props = $props();

  const subtitles = {
    personal: 'Your Personal Account Overview',
    business: 'Your Business Account Overview'
  };
</script>

<div class="account-header">
  <div class="account-header-content">
    <!-- Icon Container -->
    <div class="account-icon">
      {#if accountType === 'business'}
        <!-- Briefcase icon for Business -->
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
        </svg>
      {:else}
        <!-- Wallet icon for Personal -->
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
          <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path>
          <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z"></path>
        </svg>
      {/if}
    </div>

    <!-- Text Content -->
    <div class="account-text">
      <h1 class="account-greeting">
        Welcome back{userName ? `, ${userName}` : ''}
      </h1>
      <p class="account-subtitle">
        {subtitles[accountType]}
      </p>
    </div>
  </div>
</div>

<style>
  .account-header {
    /* Layout handled by parent section */
  }

  .account-header-content {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }

  .account-icon {
    /* Gradient icon container matching marketing pattern */
    width: 70px;
    height: 70px;
    min-width: 70px;
    background: linear-gradient(135deg, #d4af37, #b8941f);
    border-radius: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
  }

  .account-icon svg {
    width: 32px;
    height: 32px;
    stroke: #0a1628;
  }

  .account-greeting {
    /* Serif heading - Playfair Display */
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
    font-weight: 700;
    color: #fefdfb;
    letter-spacing: -0.02em;
    line-height: 1.2;
    margin: 0;
  }

  .account-subtitle {
    /* Sans body - Jost */
    font-family: 'Jost', system-ui, sans-serif;
    color: rgba(248, 246, 241, 0.8);
    font-size: 1.125rem;
    font-weight: 300;
    margin-top: 0.375rem;
    margin-bottom: 0;
  }

  /* Responsive: stack on small screens */
  @media (max-width: 640px) {
    .account-header-content {
      flex-direction: column;
      text-align: center;
    }

    .account-greeting {
      font-size: 1.5rem;
    }

    .account-subtitle {
      font-size: 1rem;
    }
  }
</style>
