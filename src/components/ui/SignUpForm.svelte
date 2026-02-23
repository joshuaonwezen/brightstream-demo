<script lang="ts">
  import { trackRegistrationStep } from '../../lib/demo/odp';
  import { fetchRandomUser, type RandomUserProfile } from '../../lib/demo/randomUser';

  export interface SignupFormData {
    accountType: 'personal' | 'business';
    randomUser: RandomUserProfile;
    // User overrides for editable fields
    overrides: {
      firstName: string;
      lastName: string;
      email: string;
    };
  }

  interface Props {
    isLoading: boolean;
    onSubmit: (data: SignupFormData) => void;
    onSwitchMode: () => void;
  }

  let { isLoading, onSubmit, onSwitchMode }: Props = $props();

  // Multi-step form state
  let currentStep = $state(1);
  const totalSteps = 2;

  // Form data
  let accountType = $state<'personal' | 'business' | ''>('');
  let termsAccepted = $state(false);
  let randomUser = $state<RandomUserProfile | null>(null);
  let isFetchingUser = $state(false);
  let fetchError = $state('');

  // Editable user fields (pre-populated from random user, can be overridden)
  let firstName = $state('');
  let lastName = $state('');
  let email = $state('');

  // Progress percentage
  let progressWidth = $derived((currentStep / totalSteps) * 100);

  async function nextStep() {
    if (currentStep < totalSteps && accountType !== '') {
      // Track the step we're leaving
      trackRegistrationStep(currentStep as 1 | 2, accountType || undefined);

      // Fetch random user when moving from step 1 to step 2
      isFetchingUser = true;
      fetchError = '';
      try {
        randomUser = await fetchRandomUser();
        // Pre-populate editable fields from random user
        firstName = randomUser.name.first;
        lastName = randomUser.name.last;
        email = randomUser.email;
        currentStep++;
      } catch (err) {
        fetchError = 'Failed to generate user profile. Please try again.';
      } finally {
        isFetchingUser = false;
      }
    }
  }

  function prevStep() {
    if (currentStep > 1) {
      currentStep--;
    }
  }

  function handleSubmit() {
    if (accountType === '' || !randomUser || !email.trim()) return;
    trackRegistrationStep(2, accountType);
    onSubmit({
      accountType,
      randomUser,
      overrides: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
      },
    });
  }
</script>

<div class="signup-form">
  <!-- Progress Indicator -->
  <div class="progress-container">
    <div class="progress-bar">
      <div class="progress-fill" style="width: {progressWidth}%"></div>
    </div>
    <div class="progress-text">Step {currentStep} of {totalSteps}</div>
  </div>

  <!-- Step 1: Account Type -->
  {#if currentStep === 1}
    <div class="modal-step">
      <h2 class="modal-title">Choose Your Account</h2>
      <p class="modal-subtitle">Select the account type that suits your needs</p>

      <div class="form-group">
        <label for="accountType">Account Type</label>
        <select id="accountType" bind:value={accountType} disabled={isFetchingUser}>
          <option value="">Select an account type</option>
          <option value="personal">Personal Account</option>
          <option value="business">Business Account</option>
        </select>
      </div>

      {#if fetchError}
        <div class="fetch-error">{fetchError}</div>
      {/if}

      <div class="modal-actions">
        <button type="button" class="btn-modal-primary" onclick={nextStep} disabled={!accountType || isFetchingUser}>
          {#if isFetchingUser}
            <span class="loading-state">
              <svg class="animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating profile...
            </span>
          {:else}
            Next
          {/if}
        </button>
      </div>
    </div>
  {/if}

  <!-- Step 2: Terms & Consent -->
  {#if currentStep === 2 && randomUser}
    <div class="modal-step">
      <h2 class="modal-title">Almost There</h2>
      <p class="modal-subtitle">Review your details and accept our terms</p>

      <!-- Editable user fields -->
      <div class="form-row">
        <div class="form-group">
          <label for="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            bind:value={firstName}
            placeholder="First name"
            required
          />
        </div>
        <div class="form-group">
          <label for="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            bind:value={lastName}
            placeholder="Last name"
            required
          />
        </div>
      </div>

      <div class="form-group">
        <label for="email">Email Address</label>
        <input
          type="email"
          id="email"
          bind:value={email}
          placeholder="Email address"
          required
        />
      </div>

      <div class="form-group-checkbox">
        <input type="checkbox" id="termsConsent" bind:checked={termsAccepted} />
        <label for="termsConsent">
          I agree to the <a href="/terms">Terms & Conditions</a> and <a href="/privacy">Privacy Policy</a>.
          I understand that Brightstream Bank will use my information to process my application
          and provide me with account services.
        </label>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn-modal-secondary" onclick={prevStep}>
          Back
        </button>
        <button
          type="button"
          class="btn-modal-primary"
          onclick={handleSubmit}
          disabled={isLoading || !termsAccepted || !firstName.trim() || !lastName.trim() || !email.trim()}
        >
          {#if isLoading}
            <span class="inline-flex items-center gap-2">
              <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          {:else}
            Submit Application
          {/if}
        </button>
      </div>
    </div>
  {/if}

  <!-- Switch to login -->
  <div class="switch-mode">
    <p>
      Already have an account?
      <button type="button" onclick={onSwitchMode}>
        Log in
      </button>
    </p>
  </div>
</div>

<style>
  .signup-form {
    width: 100%;
  }

  /* Progress Indicator */
  .progress-container {
    margin-bottom: 2rem;
  }

  .progress-bar {
    width: 100%;
    height: 6px;
    background: #f8f6f1;
    border-radius: 10px;
    overflow: hidden;
    margin-bottom: 0.8rem;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #d4af37, #8b9d83);
    border-radius: 10px;
    transition: width 0.4s ease;
  }

  .progress-text {
    font-size: 0.9rem;
    color: #64748b;
    text-align: center;
    font-weight: 500;
  }

  /* Modal Steps */
  .modal-step {
    animation: fadeInStep 0.4s ease;
  }

  @keyframes fadeInStep {
    from {
      opacity: 0;
      transform: translateX(20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .modal-title {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 700;
    color: #0a1628;
    margin-bottom: 0.5rem;
    letter-spacing: -0.5px;
  }

  .modal-subtitle {
    font-size: 1rem;
    color: #64748b;
    margin-bottom: 2rem;
    font-weight: 300;
  }

  /* Form Row - side by side inputs */
  .form-row {
    display: flex;
    gap: 1rem;
    margin-bottom: 0;
  }

  .form-row .form-group {
    flex: 1;
    margin-bottom: 1rem;
  }

  /* Form Groups */
  .form-group {
    margin-bottom: 1.5rem;
  }

  .form-group label {
    display: block;
    font-weight: 500;
    color: #0a1628;
    margin-bottom: 0.6rem;
    font-size: 0.95rem;
  }

  .form-group input,
  .form-group select {
    width: 100%;
    padding: 0.9rem 1.2rem;
    border: 2px solid #f8f6f1;
    border-radius: 15px;
    font-family: 'Jost', sans-serif;
    font-size: 1rem;
    color: #0a1628;
    background: #fefdfb;
    transition: all 0.3s ease;
    outline: none;
  }

  .form-group input::placeholder {
    color: #94a3b8;
  }

  .form-group input:focus,
  .form-group select:focus {
    border-color: #d4af37;
    box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1);
  }

  .form-group select {
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%230a1628' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 1.2rem center;
    padding-right: 3rem;
  }

  /* Checkbox Group */
  .form-group-checkbox {
    margin-bottom: 1.5rem;
    display: flex;
    gap: 1rem;
    align-items: flex-start;
  }

  .form-group-checkbox input[type="checkbox"] {
    width: 24px;
    height: 24px;
    min-width: 24px;
    border: 2px solid #f8f6f1;
    border-radius: 6px;
    cursor: pointer;
    margin-top: 0.2rem;
    accent-color: #d4af37;
  }

  .form-group-checkbox label {
    font-size: 0.9rem;
    color: #64748b;
    line-height: 1.6;
    cursor: pointer;
    font-weight: 300;
  }

  .form-group-checkbox label a {
    color: #d4af37;
    text-decoration: none;
    font-weight: 500;
  }

  .form-group-checkbox label a:hover {
    text-decoration: underline;
  }

  /* Modal Actions */
  .modal-actions {
    display: flex;
    gap: 1rem;
    margin-top: 1.5rem;
  }

  .btn-modal-primary,
  .btn-modal-secondary {
    flex: 1;
    padding: 1rem 2rem;
    border: none;
    border-radius: 50px;
    font-family: 'Jost', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    letter-spacing: 0.3px;
  }

  .btn-modal-primary {
    background: #d4af37;
    color: #0a1628;
    box-shadow: 0 8px 25px rgba(212, 175, 55, 0.3);
  }

  .btn-modal-primary:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(212, 175, 55, 0.4);
  }

  .btn-modal-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .btn-modal-secondary {
    background: #f8f6f1;
    color: #0a1628;
  }

  .btn-modal-secondary:hover {
    background: #0a1628;
    color: #fefdfb;
  }

  /* Switch mode link */
  .switch-mode {
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid #f8f6f1;
    text-align: center;
  }

  .switch-mode p {
    font-size: 0.95rem;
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

  /* Loading state */
  .loading-state {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  .loading-state svg {
    width: 1.25rem;
    height: 1.25rem;
  }

  .animate-spin {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .opacity-25 {
    opacity: 0.25;
  }

  .opacity-75 {
    opacity: 0.75;
  }

  /* Fetch error */
  .fetch-error {
    background: #fef2f2;
    border: 1px solid #fecaca;
    color: #dc2626;
    padding: 0.75rem 1rem;
    border-radius: 10px;
    margin-bottom: 1rem;
    font-size: 0.9rem;
  }

  /* Mobile: stack form row inputs vertically */
  @media (max-width: 480px) {
    .form-row {
      flex-direction: column;
      gap: 0;
    }

    .form-row .form-group {
      margin-bottom: 1rem;
    }
  }
</style>
