<script lang="ts">
  import { onMount } from 'svelte';
  import LoginForm from './LoginForm.svelte';
  import SignUpForm from './SignUpForm.svelte';
  import { setUserData } from '../../lib/demo/state';
  import { getPersonaByAccountType, validateCredentials } from '../../lib/demo/personas';
  import type { SignupFormData } from './SignUpForm.svelte';
  import { trackDemoLogin, identifyPersonaInOdp, identifyRandomUserInOdp, trackRegistration } from '../../lib/demo/odp';

  // Check if we're in browser environment
  const isBrowser = typeof window !== 'undefined';

  // Modal state
  let isOpen = $state(false);
  let mode = $state<'login' | 'signup'>('login');
  let isLoading = $state(false);
  let error = $state('');

  // Modal element ref for focus trap
  let modalRef: HTMLDivElement | null = null;
  let previousActiveElement: Element | null = null;

  // Open modal in login mode
  function openLogin() {
    if (!isBrowser) return;
    mode = 'login';
    isOpen = true;
    error = '';
    previousActiveElement = document.activeElement;
    // Focus first input after render
    setTimeout(() => {
      const firstInput = modalRef?.querySelector('input');
      firstInput?.focus();
    }, 50);
  }

  // Open modal in signup mode
  function openSignup() {
    if (!isBrowser) return;
    mode = 'signup';
    isOpen = true;
    error = '';
    previousActiveElement = document.activeElement;
    // Focus first input after render
    setTimeout(() => {
      const firstInput = modalRef?.querySelector('input');
      firstInput?.focus();
    }, 50);
  }

  // Close modal
  function close() {
    isOpen = false;
    error = '';
    // Return focus to previous element
    if (previousActiveElement instanceof HTMLElement) {
      previousActiveElement.focus();
    }
  }

  // Handle login submission - validates email against personas
  async function handleLogin(email: string, password: string) {
    error = '';
    isLoading = true;

    // Brief delay for UX
    await new Promise(resolve => setTimeout(resolve, 500));

    // Validate credentials (email must match a persona, any non-empty password works)
    const persona = validateCredentials(email, password);
    if (!persona) {
      error = 'Invalid email or password';
      isLoading = false;
      return;
    }

    // Build user data from persona with full profile
    const userData = {
      user: {
        name: {
          first: persona.profile.firstName,
          last: persona.profile.lastName,
        },
        email: persona.profile.email,
        username: persona.credentials.username,
        phone: persona.profile.phone,
        picture: {
          large: persona.profile.avatarUrl,
        },
        location: {
          street: persona.profile.location.street,
          city: persona.profile.location.city,
          state: persona.profile.location.state,
          postcode: persona.profile.location.zip,
          country: persona.profile.location.country,
        },
        dob: persona.profile.dob,
        age: persona.profile.age,
        gender: persona.profile.gender === 'M' ? 'male' : 'female',
        memberSince: persona.profile.memberSince,
      },
      accounts: persona.accounts,
      transactions: persona.transactions,
      accountType: persona.accountType as 'personal' | 'business',
      personaId: persona.id,
      loggedInAt: new Date().toISOString(),
    };

    // Save to localStorage
    setUserData(userData);

    // Identify customer and track login in ODP
    identifyPersonaInOdp(persona);
    trackDemoLogin(persona);

    isLoading = false;
    close();
    window.location.href = `/my-account/${persona.id}`;
  }

  // Handle signup submission - uses pre-fetched random user and persona account data
  async function handleSignup(data: SignupFormData) {
    error = '';
    isLoading = true;

    const { randomUser, accountType, overrides } = data;

    // Get persona based on account type selection (for accounts/transactions)
    const persona = getPersonaByAccountType(accountType);

    // Apply user overrides to the random user profile for ODP identification
    const userForOdp = {
      ...randomUser,
      name: {
        ...randomUser.name,
        first: overrides.firstName || randomUser.name.first,
        last: overrides.lastName || randomUser.name.last,
      },
      email: overrides.email || randomUser.email,
    };

    // Build user data: random user's profile (with overrides) + persona's account data
    const userData = {
      user: {
        name: {
          first: overrides.firstName || randomUser.name.first,
          last: overrides.lastName || randomUser.name.last,
        },
        email: overrides.email || randomUser.email,
        username: overrides.email || randomUser.email,
        phone: randomUser.phone,
        picture: {
          large: randomUser.picture.large,
          medium: randomUser.picture.medium,
          thumbnail: randomUser.picture.thumbnail,
        },
        location: {
          street: `${randomUser.location.street.number} ${randomUser.location.street.name}`,
          city: randomUser.location.city,
          state: randomUser.location.state,
          postcode: randomUser.location.postcode,
          country: randomUser.location.country,
        },
        dob: randomUser.dob.date.split('T')[0],
        age: randomUser.dob.age,
        gender: randomUser.gender,
        memberSince: new Date().toISOString().split('T')[0],
      },
      accounts: persona.accounts,
      transactions: persona.transactions,
      accountType: accountType,
      personaId: `random-${randomUser.login.uuid}`,
      loggedInAt: new Date().toISOString(),
    };

    // Save to localStorage
    setUserData(userData);

    // Identify the user in ODP (with overrides applied)
    identifyRandomUserInOdp(userForOdp, accountType);

    // Track registration event
    trackRegistration(userForOdp, accountType);

    isLoading = false;
    close();
    window.location.href = `/my-account/${accountType}`;
  }

  // Switch between login and signup modes
  function switchMode() {
    mode = mode === 'login' ? 'signup' : 'login';
    error = '';
  }

  // Handle keyboard events
  function handleKeydown(event: KeyboardEvent) {
    if (!isOpen) return;

    if (event.key === 'Escape') {
      close();
      return;
    }

    // Tab trap - keep focus within modal
    if (event.key === 'Tab' && modalRef) {
      const focusableElements = modalRef.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    }
  }

  // Handle backdrop click
  function handleBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      close();
    }
  }

  // Listen for custom events from header
  function handleOpenLogin() {
    openLogin();
  }

  function handleOpenSignup() {
    openSignup();
  }

  onMount(() => {
    // All event listeners are added only on client-side mount
    document.addEventListener('keydown', handleKeydown);
    window.addEventListener('auth:open-login', handleOpenLogin);
    window.addEventListener('auth:open-signup', handleOpenSignup);

    // Return cleanup function (runs on unmount, client-side only)
    return () => {
      document.removeEventListener('keydown', handleKeydown);
      window.removeEventListener('auth:open-login', handleOpenLogin);
      window.removeEventListener('auth:open-signup', handleOpenSignup);
    };
  });
</script>

{#if isOpen}
  <!-- Backdrop -->
  <div
    class="auth-modal-backdrop"
    onclick={handleBackdropClick}
    aria-hidden="true"
  >
    <!-- Modal -->
    <div
      bind:this={modalRef}
      class="auth-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onclick={(e) => e.stopPropagation()}
    >
      <!-- Close button - Brightstream style -->
      <button
        class="modal-close"
        onclick={close}
        aria-label="Close modal"
      >
        &times;
      </button>

      <!-- Error message -->
      {#if error}
        <div class="error-message">
          {error}
        </div>
      {/if}

      <!-- Form content -->
      {#if mode === 'login'}
        <LoginForm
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
  .auth-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(10, 22, 40, 0.8);
    backdrop-filter: blur(8px);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    animation: fadeIn 400ms ease-out;
  }

  .auth-modal {
    position: relative;
    background: #fefdfb;
    border-radius: 30px;
    box-shadow: 0 40px 100px rgba(0, 0, 0, 0.3);
    width: 90%;
    max-width: 550px;
    padding: 3rem;
    animation: scaleIn 400ms ease-out;
  }

  /* Close button - Brightstream style */
  .modal-close {
    position: absolute;
    top: 1.5rem;
    right: 1.5rem;
    width: 40px;
    height: 40px;
    border: none;
    background: #f8f6f1;
    border-radius: 50%;
    font-size: 1.8rem;
    color: #0a1628;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    line-height: 1;
    padding: 0;
  }

  .modal-close:hover {
    background: #0a1628;
    color: #fefdfb;
    transform: rotate(90deg);
  }

  .error-message {
    background: #fef2f2;
    border: 1px solid #fecaca;
    color: #dc2626;
    padding: 0.75rem 1rem;
    border-radius: 10px;
    margin-bottom: 1rem;
    font-size: 0.9rem;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  /* Mobile responsive */
  @media (max-width: 640px) {
    .auth-modal {
      padding: 2rem;
      border-radius: 20px;
    }
  }
</style>
