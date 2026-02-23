<script lang="ts" module>
  /**
   * AccountDashboardV2 - Main V2 dashboard composition
   * Assembles PromoBanner, ProfileCard (reused), AccountSummaryV2, and TransactionList (reused)
   */
  export interface Props {
    accountType?: 'personal' | 'business';
  }
</script>

<script lang="ts">
  import { onMount } from 'svelte';
  import { isAuthenticated, getCurrentUser, type MockUserData } from '../../../../lib/mock/user';
  import ProfileCard from '../ProfileCard.svelte';
  import TransactionList from '../TransactionList.svelte';
  import PromoBanner from './PromoBanner.svelte';
  import AccountSummaryV2 from './AccountSummaryV2.svelte';

  let { accountType = 'personal' }: Props = $props();

  let loading = $state(true);
  let userData = $state<MockUserData | null>(null);
  let notLoggedIn = $state(false);

  onMount(async () => {
    // Check if user is authenticated
    if (!isAuthenticated()) {
      notLoggedIn = true;
      loading = false;
      return;
    }

    // Get user data from localStorage
    userData = getCurrentUser();
    loading = false;
  });

  function handleLoginClick() {
    window.dispatchEvent(new CustomEvent('auth:open-login'));
  }

  function goHome() {
    window.location.href = '/';
  }
</script>

{#if loading}
  <!-- Loading Skeleton with premium styling -->
  <div class="animate-pulse">
    <!-- Promo banner skeleton -->
    <div class="h-32 skeleton-premium rounded-2xl mb-8"></div>

    <div class="h-10 w-72 skeleton-premium rounded mb-8"></div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div class="h-64 skeleton-premium rounded-2xl"></div>
      <div class="lg:col-span-3">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="h-52 skeleton-premium rounded-2xl"></div>
          <div class="h-52 skeleton-premium rounded-2xl"></div>
          <div class="h-52 skeleton-premium rounded-2xl"></div>
        </div>
      </div>
      <div class="lg:col-span-4 h-96 skeleton-premium rounded-2xl"></div>
    </div>
  </div>
{:else if notLoggedIn}
  <!-- Not Logged In State with premium styling -->
  <div class="text-center py-16">
    <div class="not-logged-in-icon-premium">
      <svg class="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    </div>
    <h1 class="not-logged-in-title-premium">Access Required</h1>
    <p class="not-logged-in-text-premium">
      Please log in to access your premium account dashboard.
    </p>
    <div class="flex gap-4 justify-center">
      <button class="btn-premium" onclick={handleLoginClick}>
        Log In
      </button>
      <button class="btn-ghost-premium" onclick={goHome}>
        Go Home
      </button>
    </div>
  </div>
{:else if userData}
  <!-- V2 Premium Dashboard Content -->
  <div class="dashboard-v2">
    <!-- Promotional Banner -->
    <PromoBanner {accountType} userName={userData.user.name.first} />

    <!-- Welcome Header with premium styling -->
    <div class="welcome-section">
      <h1 class="welcome-title-premium">
        Welcome back, <span class="name-highlight">{userData.user.name.first}</span>!
      </h1>
      <p class="welcome-subtitle-premium">
        Here's an overview of your {accountType === 'business' ? 'business ' : ''}accounts
      </p>
    </div>

    <!-- Dashboard Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Profile Card (1 column) - Reuse V1 component -->
      <div class="lg:col-span-1">
        <ProfileCard user={userData.user} />
      </div>

      <!-- Enhanced Account Summary (3 columns) -->
      <div class="lg:col-span-3">
        <AccountSummaryV2 accounts={userData.accounts} />
      </div>

      <!-- Transactions (full width) - Reuse V1 component -->
      <div class="lg:col-span-4">
        <TransactionList transactions={userData.transactions} />
      </div>
    </div>
  </div>
{/if}

<style>
  /* Premium skeleton styling */
  .skeleton-premium {
    background: linear-gradient(
      135deg,
      var(--bg-card, #1e293b) 0%,
      rgba(212, 175, 55, 0.05) 50%,
      var(--bg-card, #1e293b) 100%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border: 1px solid var(--gold-border, rgba(212, 175, 55, 0.1));
  }

  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* Not logged in premium styling */
  .not-logged-in-icon-premium {
    width: 100px;
    height: 100px;
    margin: 0 auto 1.5rem;
    border-radius: 24px;
    background: var(--gradient-premium, linear-gradient(135deg, #0a1628 0%, #0d4d56 100%));
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--gold, #d4af37);
    border: 1px solid var(--gold-border, rgba(212, 175, 55, 0.3));
    box-shadow: var(--shadow-premium, 0 20px 40px rgba(0, 0, 0, 0.3));
  }

  .not-logged-in-title-premium {
    font-size: 2rem;
    font-weight: 800;
    color: var(--text-primary, #f1f5f9);
    margin-bottom: 0.75rem;
    letter-spacing: -0.025em;
  }

  .not-logged-in-text-premium {
    color: var(--text-secondary, #94a3b8);
    margin-bottom: 2rem;
    max-width: 28rem;
    margin-left: auto;
    margin-right: auto;
    line-height: 1.6;
  }

  .btn-premium {
    padding: 1rem 2.5rem;
    background: var(--gold, #d4af37);
    color: var(--midnight, #0a1628);
    font-weight: 600;
    font-size: 1rem;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
  }

  .btn-premium:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(212, 175, 55, 0.4);
  }

  .btn-ghost-premium {
    padding: 1rem 2.5rem;
    background: transparent;
    color: var(--text-secondary, #94a3b8);
    font-weight: 600;
    font-size: 1rem;
    border: 1px solid var(--border, #334155);
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .btn-ghost-premium:hover {
    color: var(--text-primary, #f1f5f9);
    border-color: var(--gold-border, rgba(212, 175, 55, 0.5));
    background: var(--gold-light, rgba(212, 175, 55, 0.1));
  }

  /* Dashboard V2 styling */
  .dashboard-v2 {
    /* Container */
  }

  .welcome-section {
    margin-bottom: 2rem;
  }

  .welcome-title-premium {
    font-size: 2.5rem;
    font-weight: 800;
    color: var(--text-primary, #f1f5f9);
    letter-spacing: -0.03em;
    line-height: 1.2;
    margin: 0;
  }

  .name-highlight {
    background: linear-gradient(135deg, var(--gold, #d4af37) 0%, #f4d03f 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .welcome-subtitle-premium {
    color: var(--text-secondary, #94a3b8);
    margin-top: 0.5rem;
    font-size: 1.125rem;
    font-weight: 400;
  }

  /* Responsive */
  @media (max-width: 768px) {
    .welcome-title-premium {
      font-size: 1.875rem;
    }
  }
</style>
