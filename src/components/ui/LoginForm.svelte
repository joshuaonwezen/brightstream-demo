<script lang="ts">
  import { trackSignInClick } from '../../lib/demo/odp';

  interface Props {
    isLoading: boolean;
    onSubmit: (email: string, password: string) => void;
    onSwitchMode: () => void;
  }

  let { isLoading, onSubmit, onSwitchMode }: Props = $props();

  // Form state
  let email = $state('');
  let password = $state('');

  function handleSubmit(e: Event) {
    e.preventDefault();
    trackSignInClick();
    onSubmit(email, password);
  }

  function quickLogin(demoEmail: string) {
    email = demoEmail;
    password = 'demo';
    trackSignInClick();
    onSubmit(email, password);
  }
</script>

<div class="login-form">
  <h2 class="modal-title" id="auth-modal-title">
    Welcome Back
  </h2>

  <!-- Quick login buttons - prominent at top -->
  <div class="quick-login-section">
    <p class="quick-login-label">Quick login:</p>
    <div class="demo-accounts">
      <button type="button" class="demo-account-btn" onclick={() => quickLogin('personal@brightstream.com')} disabled={isLoading}>
        Personal Account
      </button>
      <button type="button" class="demo-account-btn" onclick={() => quickLogin('business@brightstream.com')} disabled={isLoading}>
        Business Account
      </button>
    </div>
  </div>

  <div class="divider">
    <span>or sign in manually</span>
  </div>

  <form onsubmit={handleSubmit}>
    <div class="form-row">
      <div class="form-group">
        <label for="email">Email</label>
        <input
          type="email"
          id="email"
          bind:value={email}
          placeholder="Enter email"
          required
        />
      </div>
      <div class="form-group">
        <label for="password">Password</label>
        <input
          type="password"
          id="password"
          bind:value={password}
          placeholder="Any password"
          required
        />
      </div>
    </div>

    <button
      type="submit"
      class="btn-modal-primary"
      disabled={isLoading}
    >
      {#if isLoading}
        <span class="loading-state">
          <svg class="animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Signing in...
        </span>
      {:else}
        Sign In
      {/if}
    </button>
  </form>

  <!-- Switch to signup -->
  <div class="switch-mode">
    <p>
      Don't have an account?
      <button type="button" onclick={onSwitchMode}>
        Sign up
      </button>
    </p>
  </div>
</div>

<style>
  .login-form {
    width: 100%;
  }

  .modal-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.75rem;
    font-weight: 700;
    color: #0a1628;
    margin-bottom: 1rem;
    letter-spacing: -0.5px;
    text-align: center;
  }

  /* Quick login section - prominent */
  .quick-login-section {
    margin-bottom: 1.25rem;
    padding: 1rem;
    background: #f0fdf4;
    border-radius: 12px;
    border: 1px solid #bbf7d0;
  }

  .quick-login-label {
    font-size: 0.85rem;
    color: #166534;
    margin-bottom: 0.75rem;
    font-weight: 500;
    text-align: center;
  }

  .demo-accounts {
    display: flex;
    gap: 0.75rem;
  }

  .demo-account-btn {
    flex: 1;
    padding: 0.7rem 1rem;
    border: 2px solid #d4af37;
    border-radius: 25px;
    background: transparent;
    color: #0a1628;
    font-family: 'Jost', sans-serif;
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .demo-account-btn:hover:not(:disabled) {
    background: #d4af37;
    color: #0a1628;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
  }

  .demo-account-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Divider */
  .divider {
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
  }

  .divider::before,
  .divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #e2e8f0;
  }

  .divider span {
    padding: 0 1rem;
    font-size: 0.8rem;
    color: #94a3b8;
    white-space: nowrap;
  }

  /* Form row - side by side inputs */
  .form-row {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .form-group {
    flex: 1;
  }

  .form-group label {
    display: block;
    font-weight: 500;
    color: #0a1628;
    margin-bottom: 0.4rem;
    font-size: 0.85rem;
  }

  .form-group input {
    width: 100%;
    padding: 0.7rem 1rem;
    border: 2px solid #f8f6f1;
    border-radius: 12px;
    font-family: 'Jost', sans-serif;
    font-size: 0.95rem;
    color: #0a1628;
    background: #fefdfb;
    transition: all 0.3s ease;
    outline: none;
  }

  .form-group input::placeholder {
    color: #94a3b8;
  }

  .form-group input:focus {
    border-color: #d4af37;
    box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
  }

  .btn-modal-primary {
    width: 100%;
    padding: 0.85rem 2rem;
    border: none;
    border-radius: 50px;
    font-family: 'Jost', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    letter-spacing: 0.3px;
    background: #d4af37;
    color: #0a1628;
    box-shadow: 0 6px 20px rgba(212, 175, 55, 0.3);
  }

  .btn-modal-primary:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(212, 175, 55, 0.4);
  }

  .btn-modal-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .loading-state {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  .loading-state svg {
    width: 1.25rem;
    height: 1.25rem;
  }

  /* Switch mode link */
  .switch-mode {
    margin-top: 1.25rem;
    padding-top: 1rem;
    border-top: 1px solid #f8f6f1;
    text-align: center;
  }

  .switch-mode p {
    font-size: 0.9rem;
    color: #64748b;
  }

  .switch-mode button {
    background: none;
    border: none;
    color: #d4af37;
    font-weight: 500;
    cursor: pointer;
    margin-left: 0.25rem;
  }

  .switch-mode button:hover {
    text-decoration: underline;
  }

  /* Mobile: stack inputs vertically */
  @media (max-width: 480px) {
    .form-row {
      flex-direction: column;
      gap: 0.75rem;
    }
  }
</style>
