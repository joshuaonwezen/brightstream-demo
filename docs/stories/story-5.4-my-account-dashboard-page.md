---
id: story-5.4
epic: 5
title: My Account Dashboard Page
status: done
priority: critical
points: 5
assignee: ''
tags: [my-account, dashboard, svelte, page, hardcoded]
created: 2025-12-15
---

# Story 5.4: My Account Dashboard Page

## User Story

As a **demo presenter**,
I want **a polished My Account dashboard showing user profile, accounts, and transactions**,
So that **I can demonstrate a realistic authenticated banking experience**.

## Requirements Covered

- **FR26**: My Account dashboard displays user profile, account balances, 10-15 mock transactions
- **FR34**: My Account page is hardcoded (not CMS-managed)

## Acceptance Criteria

### Page Setup

#### AC 5.4.1: Hardcoded Route

**Given** the My Account URL (`/account`)
**When** a user navigates to the page
**Then** the page renders as a hardcoded Astro route (not CMS-managed)
**And** the page bypasses the catch-all CMS router

#### AC 5.4.2: Auth Guard

**Given** no user data in localStorage
**When** visiting `/account` directly
**Then** the user is redirected to homepage
**Or** a "Please log in" message is shown with a button to open login modal

### Dashboard Layout

#### AC 5.4.3: Welcome Message

**Given** a logged-in user navigates to `/account`
**When** the dashboard renders
**Then** a welcome message displays: "Welcome back, {firstName}!"

#### AC 5.4.4: Dashboard Sections

**Given** the dashboard loads with user data
**When** it renders
**Then** the dashboard displays:
  - User profile card (photo, name, email, location)
  - Account summary (3 account cards)
  - Recent transactions list (10-15 items)

### Profile Section

#### AC 5.4.5: Profile Card Display

**Given** loaded user data
**When** the profile card renders
**Then** it displays:
  - User's photo in circular avatar (80px)
  - Full name (first + last) in heading-2 typography
  - Email address in muted text
  - Location (City, State) in muted text
  - Subtle card background

#### AC 5.4.6: Avatar Styling

**Given** the profile card
**When** it renders
**Then** the avatar has:
  - Circular shape (rounded-full)
  - Primary color ring/border
  - Consistent size across breakpoints

### Account Summary Section

#### AC 5.4.7: Account Cards Display

**Given** loaded account data
**When** the account summary renders
**Then** three account cards display in a row (desktop)
**And** cards stack vertically on mobile

#### AC 5.4.8: Account Card Content

**Given** each account card
**When** it renders
**Then** it shows:
  - Account type icon (different for each type)
  - Account name (Primary Checking, High-Yield Savings, Prism Rewards Card)
  - Masked account number (****1234)
  - Current balance formatted as currency ($X,XXX.XX)

#### AC 5.4.9: Account Card Styling

**Given** account cards
**When** they render
**Then** each card has:
  - Distinct icon per account type
  - Subtle background/border
  - Hover effect (subtle lift)

### Transaction Section

#### AC 5.4.10: Transaction List Display

**Given** loaded transaction data
**When** the transactions list renders
**Then** transactions display in a clean table/list format
**And** 10-15 transactions are shown

#### AC 5.4.11: Transaction Row Content

**Given** each transaction
**When** it renders
**Then** it shows:
  - Merchant name
  - Category badge
  - Transaction date (formatted as "Dec 15, 2025")
  - Amount with color coding

#### AC 5.4.12: Amount Formatting

**Given** transaction amounts
**When** they render
**Then** debits show as red negative amounts (-$XX.XX)
**And** credits show as green positive amounts (+$XX.XX)

#### AC 5.4.13: Transaction Sorting (Optional)

**Given** the transaction list
**When** user clicks a column header
**Then** transactions sort by that column
**And** clicking again reverses sort order

### Responsive Behavior

#### AC 5.4.14: Mobile Layout

**Given** a mobile viewport (< 768px)
**When** the dashboard renders
**Then** profile section displays at top
**And** account cards stack vertically
**And** transactions list remains scrollable

#### AC 5.4.15: Tablet Layout

**Given** a tablet viewport (768px - 1023px)
**When** the dashboard renders
**Then** layout adjusts appropriately
**And** all content remains accessible

### Loading & Error States

#### AC 5.4.16: Loading State

**Given** the dashboard component
**When** data is being loaded
**Then** skeleton loading states show for all sections

#### AC 5.4.17: Error Handling

**Given** data fails to load
**When** an error occurs
**Then** a friendly error message displays
**And** user can retry or go back to homepage

## Technical Notes

### Component Structure

```
src/
├── pages/
│   └── account.astro              # Hardcoded page route
└── design/
    └── components/
        └── AccountDashboard/
            ├── AccountDashboard.svelte    # Main dashboard component
            ├── ProfileCard.svelte         # User profile display
            ├── AccountSummary.svelte      # Account cards
            ├── TransactionList.svelte     # Transaction table
            └── index.ts                   # Exports
```

### account.astro

```astro
---
// src/pages/account.astro
// This is a hardcoded route - NOT managed by CMS
import Layout from '../layouts/Layout.astro';
import AccountDashboard from '../design/components/AccountDashboard/AccountDashboard.svelte';

const title = 'My Account | Prism Bank';
const description = 'View your accounts, balances, and recent transactions.';
---

<Layout title={title} description={description}>
  <main class="min-h-screen bg-base-200 py-8">
    <div class="container mx-auto px-4">
      <AccountDashboard client:load />
    </div>
  </main>
</Layout>
```

### AccountDashboard.svelte

```svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import { isAuthenticated, getCurrentUser, type MockUserData } from '$lib/mock/user';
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
    <div class="h-8 w-64 bg-base-300 rounded mb-8"></div>
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div class="h-64 bg-base-300 rounded-xl"></div>
      <div class="lg:col-span-3 h-64 bg-base-300 rounded-xl"></div>
      <div class="lg:col-span-4 h-96 bg-base-300 rounded-xl"></div>
    </div>
  </div>
{:else if notLoggedIn}
  <!-- Not Logged In State -->
  <div class="text-center py-16">
    <div class="text-6xl mb-4">🔒</div>
    <h1 class="text-2xl font-bold mb-2">Please Log In</h1>
    <p class="text-base-content/60 mb-6">
      You need to be logged in to view your account.
    </p>
    <div class="flex gap-4 justify-center">
      <button class="btn btn-primary" onclick={handleLoginClick}>
        Log In
      </button>
      <button class="btn btn-ghost" onclick={goHome}>
        Go Home
      </button>
    </div>
  </div>
{:else if userData}
  <!-- Dashboard Content -->
  <div class="dashboard">
    <!-- Welcome Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-base-content">
        Welcome back, {userData.user.name.first}!
      </h1>
      <p class="text-base-content/60 mt-1">
        Here's an overview of your accounts
      </p>
    </div>

    <!-- Dashboard Grid -->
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
```

### ProfileCard.svelte

```svelte
<script lang="ts">
  import type { MockUser } from '$lib/mock/user';

  interface Props {
    user: MockUser;
  }

  let { user }: Props = $props();
</script>

<div class="card bg-base-100 shadow-lg h-full">
  <div class="card-body items-center text-center">
    <!-- Avatar -->
    <div class="avatar mb-4">
      <div class="w-20 rounded-full ring-2 ring-primary ring-offset-base-100 ring-offset-2">
        <img
          src={user.picture.large}
          alt={`${user.name.first} ${user.name.last}`}
        />
      </div>
    </div>

    <!-- Name -->
    <h2 class="card-title text-xl">
      {user.name.first} {user.name.last}
    </h2>

    <!-- Email -->
    <p class="text-sm text-base-content/60">
      {user.email}
    </p>

    <!-- Location -->
    <p class="text-sm text-base-content/60">
      📍 {user.location.city}, {user.location.state}
    </p>

    <!-- Member Badge -->
    <div class="badge badge-primary badge-outline mt-4">
      Member since 2024
    </div>
  </div>
</div>
```

### AccountSummary.svelte

```svelte
<script lang="ts">
  import type { MockAccount } from '$lib/mock/user';

  interface Props {
    accounts: MockAccount[];
  }

  let { accounts }: Props = $props();

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  }

  const accountIcons: Record<string, string> = {
    checking: '💳',
    savings: '🏦',
    credit: '💰',
  };

  const accountColors: Record<string, string> = {
    checking: 'border-l-primary',
    savings: 'border-l-success',
    credit: 'border-l-warning',
  };
</script>

<div class="account-summary">
  <h2 class="text-xl font-semibold mb-4">Your Accounts</h2>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    {#each accounts as account}
      <div class="card bg-base-100 shadow-md hover:shadow-lg transition-shadow border-l-4 {accountColors[account.type]}">
        <div class="card-body py-4">
          <!-- Header -->
          <div class="flex items-center gap-3">
            <span class="text-2xl">{accountIcons[account.type]}</span>
            <div>
              <h3 class="font-medium text-sm">{account.name}</h3>
              <p class="text-xs text-base-content/50">{account.accountNumber}</p>
            </div>
          </div>

          <!-- Balance -->
          <div class="mt-3">
            <p class="text-2xl font-bold" class:text-success={account.type !== 'credit'} class:text-warning={account.type === 'credit'}>
              {formatCurrency(account.balance)}
            </p>
            <p class="text-xs text-base-content/50">
              {account.type === 'credit' ? 'Current Balance' : 'Available Balance'}
            </p>
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>
```

### TransactionList.svelte

```svelte
<script lang="ts">
  import type { MockTransaction } from '$lib/mock/user';

  interface Props {
    transactions: MockTransaction[];
  }

  let { transactions }: Props = $props();

  type SortKey = 'date' | 'merchant' | 'amount';
  type SortDir = 'asc' | 'desc';

  let sortKey = $state<SortKey>('date');
  let sortDir = $state<SortDir>('desc');

  let sortedTransactions = $derived(() => {
    return [...transactions].sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case 'date':
          cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'merchant':
          cmp = a.merchant.localeCompare(b.merchant);
          break;
        case 'amount':
          cmp = a.amount - b.amount;
          break;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  });

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      sortKey = key;
      sortDir = 'desc';
    }
  }

  function formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(date));
  }

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  }
</script>

<div class="transaction-list">
  <h2 class="text-xl font-semibold mb-4">Recent Transactions</h2>

  <div class="card bg-base-100 shadow-md overflow-hidden">
    <div class="overflow-x-auto">
      <table class="table table-zebra">
        <thead class="bg-base-200">
          <tr>
            <th>
              <button
                class="flex items-center gap-1 hover:text-primary"
                onclick={() => toggleSort('date')}
              >
                Date
                {#if sortKey === 'date'}
                  <span>{sortDir === 'asc' ? '↑' : '↓'}</span>
                {/if}
              </button>
            </th>
            <th>
              <button
                class="flex items-center gap-1 hover:text-primary"
                onclick={() => toggleSort('merchant')}
              >
                Description
                {#if sortKey === 'merchant'}
                  <span>{sortDir === 'asc' ? '↑' : '↓'}</span>
                {/if}
              </button>
            </th>
            <th>Category</th>
            <th class="text-right">
              <button
                class="flex items-center gap-1 hover:text-primary ml-auto"
                onclick={() => toggleSort('amount')}
              >
                Amount
                {#if sortKey === 'amount'}
                  <span>{sortDir === 'asc' ? '↑' : '↓'}</span>
                {/if}
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {#each sortedTransactions() as tx}
            <tr>
              <td class="text-sm text-base-content/70">
                {formatDate(tx.date)}
              </td>
              <td class="font-medium">
                {tx.merchant}
              </td>
              <td>
                <span class="badge badge-ghost badge-sm">
                  {tx.category}
                </span>
              </td>
              <td class="text-right font-mono" class:text-success={tx.type === 'credit'} class:text-error={tx.type === 'debit'}>
                {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>
```

### Styling Notes

- Page uses `bg-base-200` for contrast with card backgrounds
- Cards use `bg-base-100` with `shadow-md` or `shadow-lg`
- Account cards have colored left border for visual distinction
- Transaction amounts use `font-mono` for alignment
- Table uses daisyUI `table-zebra` for alternating rows
- Loading skeleton uses `animate-pulse` with gray placeholders

### Route Priority

The `/account` route in `src/pages/account.astro` takes priority over the catch-all `[...page].astro` CMS router because:
1. Exact routes are matched before dynamic routes
2. Astro processes files in `src/pages/` before catch-all routes

## Dependencies

- **Blocked by**: Story 5.1 (Mock User Data Service)
- **Blocks**: Story 5.5 (Auth Flow Integration testing)
- **Can parallel with**: Story 5.2, Story 5.3

## Definition of Done

- [x] `src/pages/account.astro` created as hardcoded route
- [x] `AccountDashboard.svelte` created with main dashboard layout
- [x] `ProfileCard.svelte` displays user info with avatar
- [x] `AccountSummary.svelte` displays three account cards
- [x] `TransactionList.svelte` displays sortable transactions
- [x] Welcome message shows user's first name
- [x] Auth guard redirects/shows message when not logged in
- [x] Loading skeleton displays during data load
- [x] Account cards show correct icons and colors
- [x] Transaction amounts colored (green credits, red debits)
- [x] Sorting works on transactions (date, merchant, amount)
- [x] Mobile responsive layout (stacked cards, scrollable table)
- [x] Page uses `client:load` for immediate data access
- [x] Route takes priority over CMS catch-all
