<script lang="ts">
  import type { MockUser } from '../../lib/mock/user';
  import { getCurrentUser } from '../../lib/mock/user';
  import { onMount, onDestroy } from 'svelte';

  interface Props {
    user: MockUser;
    onSignOut: () => void;
  }

  let { user, onSignOut }: Props = $props();

  let isDropdownOpen = $state(false);
  let menuRef: HTMLDivElement | null = null;

  // Get account type for dynamic routing
  let accountType = $state<'personal' | 'business'>('personal');

  function toggleDropdown() {
    isDropdownOpen = !isDropdownOpen;
  }

  function handleClickOutside(event: MouseEvent) {
    if (menuRef && !menuRef.contains(event.target as Node)) {
      isDropdownOpen = false;
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && isDropdownOpen) {
      isDropdownOpen = false;
    }
  }

  onMount(() => {
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeydown);

    // Get account type from user data
    const userData = getCurrentUser();
    if (userData?.accountType) {
      accountType = userData.accountType;
    }
  });

  onDestroy(() => {
    document.removeEventListener('click', handleClickOutside);
    document.removeEventListener('keydown', handleKeydown);
  });
</script>

<div style="position: relative;" bind:this={menuRef}>
  <button
    onclick={toggleDropdown}
    aria-expanded={isDropdownOpen}
    aria-haspopup="true"
    aria-label="User menu"
    style="display: flex; align-items: center; gap: 0.5rem; background: rgba(255,255,255,0.95); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border-radius: 9999px; padding: 0.25rem 0.75rem 0.25rem 0.25rem; border: none; cursor: pointer; transition: all 0.2s ease; box-shadow: 0 2px 8px rgba(0,0,0,0.1);"
  >
    <div>
      <div class="w-9 h-9 rounded-full ring-2 ring-prism-gold ring-offset-1 overflow-hidden">
        <img
          src={user.picture.large}
          alt={`${user.name.first} ${user.name.last}`}
          class="w-full h-full object-cover"
        />
      </div>
    </div>
    <span class="hidden md:inline font-medium text-shark text-sm">
      {user.name.first}
    </span>
    <svg
      style="width: 1rem; height: 1rem; color: rgba(25,28,31,0.5); transition: transform 0.2s;"
      class:rotate-180={isDropdownOpen}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  </button>

  {#if isDropdownOpen}
    <div
      role="menu"
      aria-orientation="vertical"
      style="position: absolute; right: 0; top: calc(100% + 0.75rem); width: 16rem; background: white; border-radius: 1rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 10px 30px -5px rgba(0,0,0,0.2); border: 1px solid rgba(0,0,0,0.06); z-index: 50; overflow: hidden;"
    >
      <!-- User Info Header -->
      <div style="padding: 1rem 1.25rem; background: linear-gradient(180deg, #f8f7f4 0%, #f0efe9 100%); border-bottom: 1px solid rgba(0,0,0,0.06);">
        <p style="font-weight: 600; font-size: 0.95rem; color: #1a2d45; margin: 0;">{user.name.first} {user.name.last}</p>
        <p style="font-size: 0.8rem; color: #6b7280; margin: 0.25rem 0 0 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">{user.email}</p>
      </div>

      <!-- Menu Items -->
      <div style="padding: 0.5rem; background: linear-gradient(180deg, #fdfcfa 0%, #fefdfb 100%);">
        <a
          href={`/my-account/${accountType}`}
          role="menuitem"
          style="display: flex; align-items: center; gap: 0.75rem; width: 100%; padding: 0.75rem 1rem; font-size: 0.875rem; color: #374151; background: transparent; border: none; border-radius: 0.5rem; cursor: pointer; text-decoration: none;"
        >
          <svg style="width: 1.125rem; height: 1.125rem; opacity: 0.7;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          My Account
        </a>

        <button
          onclick={onSignOut}
          role="menuitem"
          style="display: flex; align-items: center; gap: 0.75rem; width: 100%; padding: 0.75rem 1rem; font-size: 0.875rem; color: #b91c1c; background: transparent; border: none; border-radius: 0.5rem; cursor: pointer;"
        >
          <svg style="width: 1.125rem; height: 1.125rem; opacity: 0.7;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign Out
        </button>
      </div>
    </div>
  {/if}
</div>

