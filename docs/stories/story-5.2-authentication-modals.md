---
id: story-5.2
epic: 5
title: Authentication Modals
status: done
priority: critical
points: 5
assignee: ''
tags: [authentication, modal, svelte, login, signup]
created: 2025-12-15
---

# Story 5.2: Authentication Modals (Svelte)

## User Story

As a **demo presenter**,
I want **polished Sign Up and Log In modals triggered from the header**,
So that **I can demonstrate a realistic authentication journey**.

## Requirements Covered

- **FR30**: Header "Get Started" button opens professional sign-up modal overlay
- **FR31**: Header "Log In" button opens login modal with pre-populated credentials
- **FR32**: Login auto-redirects to `/account` page after authentication

## Acceptance Criteria

### Sign Up Modal (Get Started)

#### AC 5.2.1: Modal Trigger

**Given** the header "Get Started" button is clicked
**When** the modal opens
**Then** a professional overlay modal appears with backdrop blur

#### AC 5.2.2: Sign Up Form Fields

**Given** the sign-up modal is open
**When** it renders
**Then** the modal displays a sign-up form with fields:
  - First Name (text input)
  - Last Name (text input)
  - Email Address (email input)
  - Password (password input with show/hide toggle)
  - Confirm Password (password input)

#### AC 5.2.3: Sign Up Form Actions

**Given** the sign-up modal is open
**When** it renders
**Then** a prominent "Create Account" button is displayed
**And** text links to "Already have an account? Log in" (switches to login modal)

#### AC 5.2.4: Modal Dismissal

**Given** the sign-up modal is open
**When** user clicks outside the modal or presses Escape
**Then** the modal closes without action

#### AC 5.2.5: Sign Up Submission

**Given** the user submits the sign-up form
**When** any values are entered (validation is cosmetic only)
**Then** a brief loading spinner shows (500ms-1s)
**And** user data is fetched from randomuser.me (overriding form values for demo)
**And** data is saved to localStorage under `prism-bank-user`
**And** the modal closes
**And** the user is redirected to `/account`

### Log In Modal

#### AC 5.2.6: Login Modal Trigger

**Given** the header "Log In" button is clicked
**When** the modal opens
**Then** a professional overlay modal appears with backdrop blur

#### AC 5.2.7: Pre-populated Credentials

**Given** the login modal opens
**When** it renders
**Then** a random user is fetched from randomuser.me
**And** the username field shows the user's login.username value
**And** the password field shows bullet characters (8-12 masked dots)
**And** the user can click "Sign In" immediately without typing

#### AC 5.2.8: Login Form Layout

**Given** the login modal is open
**When** it renders
**Then** it displays:
  - Username field (pre-populated, editable)
  - Password field (pre-populated with masked dots)
  - "Forgot Password?" link (no action, visual only)
  - "Sign In" prominent button
  - "Don't have an account? Sign up" link (switches to sign-up modal)

#### AC 5.2.9: Login Submission

**Given** the user clicks "Sign In"
**When** the form submits
**Then** a brief loading spinner shows (500ms-1s)
**And** the pre-fetched user data is saved to localStorage
**And** the modal closes
**And** the user is redirected to `/account`

### Modal Behavior

#### AC 5.2.10: Modal Switch

**Given** either modal is open
**When** user clicks the switch link ("Already have an account?" / "Don't have an account?")
**Then** the current modal content transitions to the other form
**And** no page navigation occurs

#### AC 5.2.11: Focus Management

**Given** a modal opens
**When** it becomes visible
**Then** focus moves to the first input field
**And** Tab key cycles through focusable elements within the modal
**And** focus is trapped within the modal

#### AC 5.2.12: Animation

**Given** the modal opens or closes
**When** the transition occurs
**Then** smooth fade/scale animations play (200ms ease-out)

#### AC 5.2.13: Accessibility

**Given** the modal is open
**When** screen reader users interact
**Then** proper ARIA attributes are set (role="dialog", aria-modal="true", aria-labelledby)
**And** the backdrop is marked aria-hidden

## Technical Notes

### Component Structure

```
src/components/ui/
├── AuthModal.svelte           # Main modal component
├── LoginForm.svelte           # Login form content
├── SignUpForm.svelte          # Sign up form content
└── auth-store.ts              # Auth modal state management
```

### AuthModal.svelte

```svelte
<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import LoginForm from './LoginForm.svelte';
  import SignUpForm from './SignUpForm.svelte';

  // Modal state
  let isOpen = $state(false);
  let mode = $state<'login' | 'signup'>('login');
  let isLoading = $state(false);

  // Pre-fetched user data for login
  let pendingUserData = $state<any>(null);

  // Exported functions to open modal
  export function openLogin() {
    mode = 'login';
    isOpen = true;
    fetchUserForLogin();
  }

  export function openSignup() {
    mode = 'signup';
    isOpen = true;
  }

  export function close() {
    isOpen = false;
    pendingUserData = null;
  }

  async function fetchUserForLogin() {
    try {
      const response = await fetch('https://randomuser.me/api/?nat=us');
      const data = await response.json();
      pendingUserData = data.results[0];
    } catch (error) {
      console.error('Failed to fetch user:', error);
    }
  }

  async function handleLogin() {
    if (!pendingUserData) return;

    isLoading = true;
    await new Promise(resolve => setTimeout(resolve, 750)); // Brief delay for UX

    // Import and use the mock user service
    const { getMockUserData } = await import('$lib/mock/user');
    await getMockUserData(); // This will save to localStorage

    isLoading = false;
    close();
    window.location.href = '/account';
  }

  async function handleSignup() {
    isLoading = true;
    await new Promise(resolve => setTimeout(resolve, 750));

    const { getMockUserData } = await import('$lib/mock/user');
    await getMockUserData();

    isLoading = false;
    close();
    window.location.href = '/account';
  }

  function switchMode() {
    mode = mode === 'login' ? 'signup' : 'login';
    if (mode === 'login' && !pendingUserData) {
      fetchUserForLogin();
    }
  }

  // Keyboard handling
  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && isOpen) {
      close();
    }
  }

  // Trap focus within modal
  onMount(() => {
    document.addEventListener('keydown', handleKeydown);
  });

  onDestroy(() => {
    document.removeEventListener('keydown', handleKeydown);
  });
</script>

{#if isOpen}
  <!-- Backdrop -->
  <div
    class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
    onclick={close}
    aria-hidden="true"
  ></div>

  <!-- Modal -->
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-4"
    role="dialog"
    aria-modal="true"
    aria-labelledby="auth-modal-title"
  >
    <div
      class="bg-base-100 rounded-2xl shadow-2xl w-full max-w-md p-8 transform transition-all"
      onclick={(e) => e.stopPropagation()}
    >
      {#if mode === 'login'}
        <LoginForm
          {pendingUserData}
          {isLoading}
          onSubmit={handleLogin}
          onSwitchMode={switchMode}
        />
      {:else}
        <SignUpForm
          {isLoading}
          onSubmit={handleSignup}
          onSwitchMode={switchMode}
        />
      {/if}
    </div>
  </div>
{/if}

<style>
  /* Animation styles */
  .transition-opacity {
    animation: fadeIn 200ms ease-out;
  }

  .transition-all {
    animation: scaleIn 200ms ease-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
</style>
```

### LoginForm.svelte

```svelte
<script lang="ts">
  interface Props {
    pendingUserData: any;
    isLoading: boolean;
    onSubmit: () => void;
    onSwitchMode: () => void;
  }

  let { pendingUserData, isLoading, onSubmit, onSwitchMode }: Props = $props();

  // Generate masked password (8-12 bullets)
  const passwordLength = 8 + Math.floor(Math.random() * 5);
  const maskedPassword = '•'.repeat(passwordLength);
</script>

<div class="login-form">
  <h2 id="auth-modal-title" class="text-2xl font-bold text-center mb-2">
    Welcome Back
  </h2>
  <p class="text-center text-base-content/60 mb-8">
    Sign in to your Prism Bank account
  </p>

  <form onsubmit={(e) => { e.preventDefault(); onSubmit(); }}>
    <div class="form-control mb-4">
      <label class="label" for="username">
        <span class="label-text">Username</span>
      </label>
      <input
        type="text"
        id="username"
        class="input input-bordered w-full"
        value={pendingUserData?.login?.username || 'loading...'}
        readonly
      />
    </div>

    <div class="form-control mb-6">
      <label class="label" for="password">
        <span class="label-text">Password</span>
      </label>
      <input
        type="password"
        id="password"
        class="input input-bordered w-full"
        value={maskedPassword}
        readonly
      />
      <label class="label">
        <a href="#" class="label-text-alt link link-hover text-primary">
          Forgot password?
        </a>
      </label>
    </div>

    <button
      type="submit"
      class="btn btn-primary w-full"
      disabled={isLoading || !pendingUserData}
    >
      {#if isLoading}
        <span class="loading loading-spinner loading-sm"></span>
        Signing in...
      {:else}
        Sign In
      {/if}
    </button>
  </form>

  <div class="divider my-6">or</div>

  <p class="text-center text-sm">
    Don't have an account?
    <button
      type="button"
      class="link link-primary font-medium"
      onclick={onSwitchMode}
    >
      Sign up
    </button>
  </p>
</div>
```

### SignUpForm.svelte

```svelte
<script lang="ts">
  interface Props {
    isLoading: boolean;
    onSubmit: () => void;
    onSwitchMode: () => void;
  }

  let { isLoading, onSubmit, onSwitchMode }: Props = $props();

  let showPassword = $state(false);
</script>

<div class="signup-form">
  <h2 id="auth-modal-title" class="text-2xl font-bold text-center mb-2">
    Create Account
  </h2>
  <p class="text-center text-base-content/60 mb-8">
    Join Prism Bank today
  </p>

  <form onsubmit={(e) => { e.preventDefault(); onSubmit(); }}>
    <div class="grid grid-cols-2 gap-4 mb-4">
      <div class="form-control">
        <label class="label" for="firstName">
          <span class="label-text">First Name</span>
        </label>
        <input
          type="text"
          id="firstName"
          class="input input-bordered w-full"
          placeholder="John"
        />
      </div>
      <div class="form-control">
        <label class="label" for="lastName">
          <span class="label-text">Last Name</span>
        </label>
        <input
          type="text"
          id="lastName"
          class="input input-bordered w-full"
          placeholder="Smith"
        />
      </div>
    </div>

    <div class="form-control mb-4">
      <label class="label" for="email">
        <span class="label-text">Email Address</span>
      </label>
      <input
        type="email"
        id="email"
        class="input input-bordered w-full"
        placeholder="john@example.com"
      />
    </div>

    <div class="form-control mb-4">
      <label class="label" for="signupPassword">
        <span class="label-text">Password</span>
      </label>
      <div class="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          id="signupPassword"
          class="input input-bordered w-full pr-12"
          placeholder="••••••••"
        />
        <button
          type="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60"
          onclick={() => showPassword = !showPassword}
        >
          {showPassword ? '👁️' : '👁️‍🗨️'}
        </button>
      </div>
    </div>

    <div class="form-control mb-6">
      <label class="label" for="confirmPassword">
        <span class="label-text">Confirm Password</span>
      </label>
      <input
        type="password"
        id="confirmPassword"
        class="input input-bordered w-full"
        placeholder="••••••••"
      />
    </div>

    <button
      type="submit"
      class="btn btn-primary w-full"
      disabled={isLoading}
    >
      {#if isLoading}
        <span class="loading loading-spinner loading-sm"></span>
        Creating Account...
      {:else}
        Create Account
      {/if}
    </button>
  </form>

  <div class="divider my-6">or</div>

  <p class="text-center text-sm">
    Already have an account?
    <button
      type="button"
      class="link link-primary font-medium"
      onclick={onSwitchMode}
    >
      Log in
    </button>
  </p>
</div>
```

### Global Modal Instance

The modal should be instantiated once in the Layout and exposed globally:

```astro
---
// In Layout.astro
import AuthModal from '../components/ui/AuthModal.svelte';
---

<AuthModal client:load />

<script>
  // Expose modal controls globally for header buttons
  window.openLoginModal = () => {
    document.querySelector('auth-modal')?.openLogin();
  };
  window.openSignupModal = () => {
    document.querySelector('auth-modal')?.openSignup();
  };
</script>
```

### Styling Notes

- Use daisyUI modal/form components as base
- Primary button uses `btn-primary` (Prism blue)
- Form inputs use `input-bordered` with focus ring
- Backdrop uses `bg-black/50` with `backdrop-blur-sm`
- Modal card uses `rounded-2xl shadow-2xl`
- Animations: 200ms ease-out for both fade and scale

## Dependencies

- **Blocked by**: Story 5.1 (Mock User Data Service)
- **Blocks**: Story 5.3 (Header needs to trigger these modals)
- **Can parallel with**: Story 5.4 (Dashboard can be built separately)

## Definition of Done

- [x] `AuthModal.svelte` created with open/close functionality
- [x] `LoginForm.svelte` displays pre-populated credentials
- [x] `SignUpForm.svelte` displays sign-up form with all fields
- [x] Login modal fetches user from randomuser.me on open
- [x] Username field shows fetched username
- [x] Password field shows 8-12 masked bullets
- [x] Sign Up form has all fields with show/hide password toggle
- [x] Both forms redirect to `/account` after submission
- [x] User data saved to localStorage on submission
- [x] Modal switch works between login and signup
- [x] Escape key closes modal
- [x] Click outside closes modal
- [x] Loading spinner shows during submission
- [x] Smooth animations on open/close (200ms)
- [x] Proper ARIA attributes for accessibility
- [x] Focus trapped within modal when open
