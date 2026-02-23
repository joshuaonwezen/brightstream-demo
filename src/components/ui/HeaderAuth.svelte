<script lang="ts">
  import { onMount } from 'svelte';
  import UserMenu from './UserMenu.svelte';
  import { isAuthenticated, getCurrentUser, clearMockUserData, type MockUserData } from '../../lib/mock/user';
  import { trackOpenAccountClick, trackLogout } from '../../lib/demo/odp';

  let authChecked = $state(false);
  let isLoggedIn = $state(false);
  let userData = $state<MockUserData | null>(null);

  onMount(() => {
    // Check auth state immediately on mount
    isLoggedIn = isAuthenticated();
    if (isLoggedIn) {
      userData = getCurrentUser();
    }
    authChecked = true;

    // Listen for storage changes (cross-tab sync)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'prism-bank-user') {
        isLoggedIn = isAuthenticated();
        userData = isLoggedIn ? getCurrentUser() : null;
      }
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  });

  function handleSignOut() {
    trackLogout();
    clearMockUserData();
    window.location.href = '/';
  }

  function openSignup() {
    trackOpenAccountClick('header');
    window.dispatchEvent(new CustomEvent('auth:open-signup'));
  }
</script>

<div class="header-auth flex items-center gap-4">
  {#if !authChecked}
    <!-- Placeholder to prevent layout shift -->
    <div class="w-32 h-10"></div>
  {:else if isLoggedIn && userData}
    <!-- Logged In State -->
    <UserMenu
      user={userData.user}
      onSignOut={handleSignOut}
    />
  {:else}
    <!-- Logged Out State - Brightstream (Get Started only) -->
    <button
      class="nav-cta"
      onclick={openSignup}
    >
      Get Started
    </button>
  {/if}
</div>

<style>
  /* CTA button - matches Brightstream design exactly */
  .nav-cta {
    background: #d4af37;
    color: #0a1628;
    padding: 0.7rem 1.8rem;
    border-radius: 30px;
    font-weight: 500;
    font-size: 0.95rem;
    letter-spacing: 0.5px;
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;
  }

  .nav-cta:hover {
    background: #fefdfb;
    color: #0a1628;
    transform: translateY(-2px);
    box-shadow: 4px 2px 16px rgba(212, 175, 55, 0.3);
  }
</style>
