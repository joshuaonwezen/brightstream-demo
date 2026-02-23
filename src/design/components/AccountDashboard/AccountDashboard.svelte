<script lang="ts">
  import { onMount } from 'svelte';
  import { isAuthenticated, getCurrentUser, type MockUserData } from '../../../lib/mock/user';
  import ProfileCard from './ProfileCard.svelte';
  import AccountSummary from './AccountSummary.svelte';
  import TransactionList from './TransactionList.svelte';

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
  <!-- Loading Skeleton -->
  <div class="animate-pulse">
    <div class="h-8 w-64 skeleton-bg rounded mb-8"></div>
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div class="h-64 skeleton-bg rounded-xl"></div>
      <div class="lg:col-span-3 h-64 skeleton-bg rounded-xl"></div>
      <div class="lg:col-span-4 h-96 skeleton-bg rounded-xl"></div>
    </div>
  </div>
{:else if notLoggedIn}
  <!-- Not Logged In State -->
  <div class="text-center py-16">
    <div class="w-24 h-24 mx-auto mb-6 rounded-full not-logged-in-icon flex items-center justify-center">
      <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    </div>
    <h1 class="not-logged-in-title">Please Log In</h1>
    <p class="not-logged-in-text">
      You need to be logged in to view your account dashboard.
    </p>
    <div class="flex gap-4 justify-center">
      <button class="btn-dark px-6 py-3" onclick={handleLoginClick}>
        Log In
      </button>
      <button class="btn-ghost" onclick={goHome}>
        Go Home
      </button>
    </div>
  </div>
{:else if userData}
  <!-- Dashboard Content -->
  <div class="dashboard">
    <!-- Dashboard Grid (Welcome header moved to AccountHeader component) -->
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Profile Card (1 column) -->
      <div class="lg:col-span-1">
        <ProfileCard user={userData.user} />
      </div>

      <!-- Account Summary (3 columns) -->
      <div class="lg:col-span-3">
        <AccountSummary accounts={userData.accounts} />
      </div>

      <!-- Transactions (full width) -->
      <div class="lg:col-span-4">
        <TransactionList transactions={userData.transactions} />
      </div>
    </div>
  </div>
{/if}

<style>
  /* Light theme styles */
  .skeleton-bg {
    background: var(--bg-secondary);
    border: 1px solid var(--border);
  }

  .not-logged-in-icon {
    background: var(--bg-secondary);
    color: var(--text-muted);
    border: 1px solid var(--border);
  }

  .not-logged-in-title {
    font-size: 1.75rem;
    font-weight: 800;
    color: var(--text-primary);
    margin-bottom: 0.75rem;
    letter-spacing: -0.02em;
  }

  .not-logged-in-text {
    color: var(--text-secondary);
    margin-bottom: 2rem;
    max-width: 28rem;
    margin-left: auto;
    margin-right: auto;
    line-height: 1.6;
  }

  .btn-ghost {
    padding: 0.875rem 1.75rem;
    color: var(--text-secondary);
    font-weight: 600;
    transition: all var(--transition-base);
    background: transparent;
    border: 1px solid var(--border-medium);
    border-radius: var(--radius-md);
    cursor: pointer;
  }

  .btn-ghost:hover {
    color: var(--text-primary);
    background-color: var(--bg-secondary);
    border-color: var(--border-medium);
  }

  /* Note: Welcome header styles moved to AccountHeader.svelte */
</style>
