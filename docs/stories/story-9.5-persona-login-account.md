---
id: story-9.5
epic: 9
title: Persona-Based Login & My Account
status: done
priority: high
points: 5
assignee: ''
tags: [demo-controls, personas, authentication, my-account, login, mock-auth]
created: 2026-01-06
updated: 2026-01-06
---

# Story 9.5: Persona-Based Login & My Account

## User Story

As a **demo presenter**,
I want **to log in using known credentials for each persona and see their account data**,
So that **I can demonstrate the My Account section with consistent, predictable data**.

## Requirements Covered

- **FR40**: Each demo persona shall have predefined username and password credentials
- **FR41**: When valid credentials are entered, user shall be considered logged in as that persona (mocked auth)
- **FR42**: Logged-in user shall access My Account with data corresponding to their persona
- **NFR11**: No backend or real user persistence required - all data client-side

## Acceptance Criteria

### AC 9.5.1: Enter Credentials

**Given** I have selected a persona in Demo Controls
**When** I open the login modal
**Then** I can enter the predefined username and password for that persona

### AC 9.5.2: Valid Login

**Given** I enter valid credentials for the selected persona
**When** I submit the login form
**Then** I am logged in as that persona (mocked authentication)
**And** I am redirected to /account
**And** the header shows the persona's name/avatar

### AC 9.5.3: Invalid Login

**Given** I enter invalid credentials
**When** I submit the login form
**Then** I see an error message
**And** I am not logged in

### AC 9.5.4: My Account Displays Persona Data

**Given** I am logged in as a persona
**When** I view the My Account dashboard
**Then** I see that persona's profile information (name, email, location, member since)
**And** I see that persona's 3 bank accounts with correct balances
**And** I see that persona's transaction history

### AC 9.5.5: Switching Between Personas

**Given** I am logged in as "Personal Banking" persona
**When** I log out and log in as "Business Banking" persona
**Then** the My Account dashboard shows completely different data
**And** the data matches the Business Banking persona's hardcoded information

### AC 9.5.6: No Persona Selected

**Given** no persona is selected in Demo Controls
**When** I attempt to log in
**Then** login is not available OR shows appropriate message to select a persona first

## Technical Notes

### Modify AuthModal.svelte

Update `src/components/ui/AuthModal.svelte` to validate against persona credentials:

```svelte
<script lang="ts">
  import { validateCredentials, getPersonaByEmail } from '$lib/demo/personas';
  import { getSelectedPersonaId } from '$lib/demo/state';

  let email = $state('');
  let password = $state('');
  let error = $state('');
  let isSubmitting = $state(false);

  async function handleLogin() {
    error = '';
    isSubmitting = true;

    // Check if persona is selected
    const selectedPersonaId = getSelectedPersonaId();
    if (!selectedPersonaId) {
      error = 'Please select a persona from Demo Controls first';
      isSubmitting = false;
      return;
    }

    // Validate credentials
    const persona = validateCredentials(email, password);

    if (!persona) {
      error = 'Invalid email or password';
      isSubmitting = false;
      return;
    }

    // Check credentials match selected persona
    if (persona.id !== selectedPersonaId) {
      error = `Please use credentials for the selected persona`;
      isSubmitting = false;
      return;
    }

    // Login successful - store user data
    const userData = {
      user: {
        name: {
          first: persona.profile.firstName,
          last: persona.profile.lastName,
        },
        email: persona.profile.email,
        username: persona.credentials.email,
        picture: {
          large: persona.profile.avatarUrl,
        },
        location: persona.profile.location,
      },
      accounts: persona.accounts,
      transactions: persona.transactions,
      personaId: persona.id,
      loggedInAt: new Date().toISOString(),
    };

    localStorage.setItem('prism-bank-user', JSON.stringify(userData));

    // Dispatch login event
    window.dispatchEvent(new CustomEvent('auth:login', { detail: userData }));

    // Redirect to account
    window.location.href = '/account';
  }
</script>
```

### Update getMockUserData()

Modify `src/lib/mock/user.ts` to use persona data when available:

```typescript
export function getCurrentUser(): MockUserData | null {
  if (typeof window === 'undefined') return null;

  const stored = localStorage.getItem('prism-bank-user');
  if (!stored) return null;

  const data = JSON.parse(stored);

  // Convert date strings back to Date objects for transactions
  if (data.transactions) {
    data.transactions = data.transactions.map((t: any) => ({
      ...t,
      date: new Date(t.date),
    }));
  }

  return data;
}
```

### Credential Reference

| Persona | Email | Password |
|---------|-------|----------|
| Personal Banking | personal@prismbank.demo | demo1234 |
| Business Banking | business@prismbank.demo | demo1234 |

### Login Form Pre-population (Optional)

Consider pre-populating email field based on selected persona:

```svelte
<script>
  import { getPersonaById } from '$lib/demo/personas';
  import { getSelectedPersonaId } from '$lib/demo/state';

  // Pre-populate email if persona is selected
  $effect(() => {
    const personaId = getSelectedPersonaId();
    if (personaId) {
      const persona = getPersonaById(personaId);
      if (persona) {
        email = persona.credentials.email;
      }
    }
  });
</script>
```

### AccountDashboard Updates

Ensure `AccountDashboard.svelte` reads from `prism-bank-user` localStorage:

```svelte
<script lang="ts">
  import { getCurrentUser, type MockUserData } from '$lib/mock/user';

  let userData: MockUserData | null = $state(null);
  let loading = $state(true);

  $effect(() => {
    userData = getCurrentUser();
    loading = false;

    if (!userData) {
      // Redirect to homepage if not logged in
      window.location.href = '/';
    }
  });
</script>
```

### Error States

1. **No persona selected**: "Please select a persona from Demo Controls first"
2. **Invalid credentials**: "Invalid email or password"
3. **Wrong persona credentials**: "Please use credentials for the selected persona"

### Visual Hint in Login Modal

Consider showing a hint about available credentials:

```svelte
{#if selectedPersonaId}
  <div class="text-sm text-gray-500 mt-2">
    Hint: Use {selectedPersonaEmail} with password "demo1234"
  </div>
{/if}
```

## Dependencies

- **Blocked by**: Story 9.1 (persona data), Story 9.4 (persona selection)
- **Blocks**: None (final story in epic)
- **Can parallel with**: None

## Definition of Done

- [ ] AuthModal validates against persona credentials instead of random user
- [ ] Valid credentials log in user and store persona data in localStorage
- [ ] Invalid credentials show error message
- [ ] Login requires a persona to be selected first
- [ ] Logged-in state stores persona data in `prism-bank-user` localStorage
- [ ] Header shows correct persona name/avatar after login
- [ ] My Account dashboard displays persona's profile information
- [ ] My Account displays persona's 3 accounts with correct balances
- [ ] My Account displays persona's transaction history
- [ ] Switching personas and logging in shows different data
- [ ] Redirect to /account after successful login
- [ ] Not-logged-in users redirected from /account to homepage
