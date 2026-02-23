---
id: story-5.3
epic: 5
title: Header Authentication State
status: done
priority: critical
points: 3
assignee: ''
tags: [header, authentication, state, svelte, navigation]
created: 2025-12-15
---

# Story 5.3: Header Authentication State

## User Story

As a **demo presenter**,
I want **the header to dynamically show authentication state**,
So that **the demo flows naturally from anonymous to logged-in user**.

## Requirements Covered

- **FR33**: Header shows user avatar and "Sign Out" when logged in
- **FR27**: "Sign Out" clears localStorage and redirects to homepage

## Acceptance Criteria

### Logged Out State

#### AC 5.3.1: Default Header (Logged Out)

**Given** no user in localStorage (logged out state)
**When** the header renders
**Then** the header displays:
  - "Log In" text link (triggers login modal)
  - "Get Started" primary button (triggers sign-up modal)

#### AC 5.3.2: Button Styling (Logged Out)

**Given** the logged-out header state
**When** it renders
**Then** "Log In" is a text link or ghost button
**And** "Get Started" is a primary filled button (Prism blue)

### Logged In State

#### AC 5.3.3: Logged In Header

**Given** user data exists in localStorage (`prism-bank-user`)
**When** the header renders
**Then** the header displays:
  - User's avatar (circular, from randomuser.me photo)
  - User's first name (visible on desktop, hidden on mobile)
  - Dropdown indicator or "Sign Out" link

#### AC 5.3.4: Buttons Hidden When Logged In

**Given** user is logged in
**When** the header renders
**Then** "Get Started" and "Log In" buttons are hidden

#### AC 5.3.5: User Menu Dropdown

**Given** the user clicks on their avatar/name
**When** the dropdown opens
**Then** it shows:
  - "My Account" link (navigates to `/account`)
  - "Sign Out" option
  - Optional: user's full name and email at top

### Sign Out Flow

#### AC 5.3.6: Sign Out Action

**Given** the user clicks "Sign Out"
**When** the action completes
**Then** localStorage key `prism-bank-user` is cleared
**And** the page redirects to homepage (`/`)

#### AC 5.3.7: Header Reverts

**Given** the user has signed out
**When** the homepage loads
**Then** the header shows logged-out state (Log In + Get Started)

### Mobile Behavior

#### AC 5.3.8: Mobile Logged Out

**Given** a mobile viewport (< 768px)
**When** the header renders in logged-out state
**Then** "Log In" and "Get Started" are accessible via mobile menu

#### AC 5.3.9: Mobile Logged In

**Given** a mobile viewport
**When** the header renders in logged-in state
**Then** the avatar is visible in the mobile menu
**And** "My Account" and "Sign Out" options are accessible

### Auth State Detection

#### AC 5.3.10: Immediate Auth Check

**Given** any page loads
**When** the header component mounts
**Then** localStorage is checked immediately for `prism-bank-user`
**And** the correct state (logged in/out) is displayed without flash

#### AC 5.3.11: Cross-Tab Sync (Optional)

**Given** the user is logged in on one tab
**When** they sign out in another tab
**Then** the first tab updates to logged-out state (if storage event is implemented)

## Technical Notes

### Component Structure

```
src/components/ui/
├── Header.astro              # Main header (updated)
├── HeaderAuth.svelte         # Auth state component (Svelte island)
├── UserMenu.svelte           # Logged-in dropdown menu
└── AuthModal.svelte          # From Story 5.2
```

### HeaderAuth.svelte

```svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import UserMenu from './UserMenu.svelte';
  import { isAuthenticated, getCurrentUser, clearMockUserData, type MockUserData } from '$lib/mock/user';

  let authChecked = $state(false);
  let isLoggedIn = $state(false);
  let userData = $state<MockUserData | null>(null);

  // Modal trigger functions (will be set by parent)
  interface Props {
    onOpenLogin?: () => void;
    onOpenSignup?: () => void;
  }

  let { onOpenLogin, onOpenSignup }: Props = $props();

  onMount(() => {
    // Check auth state on mount
    isLoggedIn = isAuthenticated();
    if (isLoggedIn) {
      userData = getCurrentUser();
    }
    authChecked = true;

    // Optional: Listen for storage changes (cross-tab sync)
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
    clearMockUserData();
    window.location.href = '/';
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
    <!-- Logged Out State -->
    <button
      class="btn btn-ghost text-base-content"
      onclick={onOpenLogin}
    >
      Log In
    </button>
    <button
      class="btn btn-primary"
      onclick={onOpenSignup}
    >
      Get Started
    </button>
  {/if}
</div>
```

### UserMenu.svelte

```svelte
<script lang="ts">
  import type { MockUser } from '$lib/mock/user';

  interface Props {
    user: MockUser;
    onSignOut: () => void;
  }

  let { user, onSignOut }: Props = $props();

  let isDropdownOpen = $state(false);

  function toggleDropdown() {
    isDropdownOpen = !isDropdownOpen;
  }

  function handleClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-menu')) {
      isDropdownOpen = false;
    }
  }
</script>

<svelte:window on:click={handleClickOutside} />

<div class="user-menu relative">
  <button
    class="flex items-center gap-2 hover:bg-base-200 rounded-full p-1 pr-3 transition-colors"
    onclick={toggleDropdown}
    aria-expanded={isDropdownOpen}
    aria-haspopup="true"
  >
    <div class="avatar">
      <div class="w-10 rounded-full ring-2 ring-primary ring-offset-1">
        <img
          src={user.picture.large}
          alt={`${user.name.first} ${user.name.last}`}
        />
      </div>
    </div>
    <span class="hidden md:inline font-medium">
      {user.name.first}
    </span>
    <svg
      class="w-4 h-4 transition-transform"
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
      class="absolute right-0 mt-2 w-56 bg-base-100 rounded-xl shadow-xl border border-base-200 py-2 z-50"
      role="menu"
    >
      <!-- User Info -->
      <div class="px-4 py-3 border-b border-base-200">
        <p class="font-medium">{user.name.first} {user.name.last}</p>
        <p class="text-sm text-base-content/60 truncate">{user.email}</p>
      </div>

      <!-- Menu Items -->
      <a
        href="/account"
        class="flex items-center gap-3 px-4 py-2 hover:bg-base-200 transition-colors"
        role="menuitem"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        My Account
      </a>

      <button
        class="flex items-center gap-3 w-full px-4 py-2 hover:bg-base-200 transition-colors text-error"
        onclick={onSignOut}
        role="menuitem"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Sign Out
      </button>
    </div>
  {/if}
</div>
```

### Header.astro Integration

```astro
---
// src/components/ui/Header.astro
import HeaderAuth from './HeaderAuth.svelte';
import AuthModal from './AuthModal.svelte';
// ... other imports
---

<header class="sticky top-0 z-40 bg-base-100/95 backdrop-blur-sm border-b border-base-200">
  <div class="container mx-auto px-4">
    <nav class="flex items-center justify-between h-16">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2">
        <span class="text-xl font-bold text-primary">Prism Bank</span>
      </a>

      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center gap-6">
        <a href="/" class="nav-link">Home</a>
        <a href="/personal-banking" class="nav-link">Personal</a>
        <a href="/business-banking" class="nav-link">Business</a>
        <a href="/about" class="nav-link">About</a>
      </div>

      <!-- Auth Section -->
      <HeaderAuth client:load />

      <!-- Mobile Menu Button -->
      <button class="md:hidden btn btn-ghost btn-square">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </nav>
  </div>
</header>

<!-- Auth Modal (global instance) -->
<AuthModal client:load />
```

### Wiring Modal Triggers

The HeaderAuth component needs to communicate with the AuthModal. Options:

1. **Custom Events**: Dispatch events that bubble up to Layout
2. **Global Store**: Use a shared Svelte store
3. **Window Functions**: Expose functions on window object

Recommended approach using custom events:

```svelte
<!-- In HeaderAuth.svelte -->
<script>
  function openLogin() {
    window.dispatchEvent(new CustomEvent('auth:open-login'));
  }

  function openSignup() {
    window.dispatchEvent(new CustomEvent('auth:open-signup'));
  }
</script>

<!-- In AuthModal.svelte -->
<script>
  onMount(() => {
    window.addEventListener('auth:open-login', openLogin);
    window.addEventListener('auth:open-signup', openSignup);

    return () => {
      window.removeEventListener('auth:open-login', openLogin);
      window.removeEventListener('auth:open-signup', openSignup);
    };
  });
</script>
```

### Client Directive

Use `client:load` for HeaderAuth to ensure immediate auth state check:

```astro
<HeaderAuth client:load />
```

This prevents flash of wrong state and enables localStorage access immediately.

## Dependencies

- **Blocked by**: Story 5.1 (needs auth functions), Story 5.2 (needs modal component)
- **Blocks**: Story 5.5 (integration testing)
- **Can parallel with**: Story 5.4 (Dashboard page)

## Definition of Done

- [x] `HeaderAuth.svelte` created with auth state detection
- [x] `UserMenu.svelte` created with dropdown functionality
- [x] Logged-out state shows "Log In" and "Get Started" buttons
- [x] Logged-in state shows user avatar and first name
- [x] Dropdown menu has "My Account" and "Sign Out" options
- [x] "Log In" button triggers login modal
- [x] "Get Started" button triggers signup modal
- [x] "Sign Out" clears localStorage and redirects to homepage
- [x] Auth state checked immediately on mount (no flash)
- [x] Mobile menu includes auth options
- [x] Dropdown closes on click outside
- [x] Proper ARIA attributes on dropdown
- [x] `client:load` used for immediate hydration
