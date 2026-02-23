<script lang="ts">
  /**
   * DashboardContainer
   * Loads user data from localStorage and renders DashboardLayout
   * Bridges mock data system with new config-driven dashboard
   */
  import { onMount } from 'svelte';
  import DashboardLayout from './DashboardLayout.svelte';
  import type { AccountType, DashboardData, Account, Transaction, UserProfile } from './types';
  import { getCurrentUser, type MockUserData } from '../../../lib/mock/user';
  import { mockAlerts, mockBusinessAlerts, mockInvoices, mockInvoicesSummary, mockApprovals, getBusinessProfile } from './mockData';

  interface Props {
    accountType: AccountType;
  }

  let { accountType }: Props = $props();

  let userData = $state<MockUserData | null>(null);
  let isLoading = $state(true);

  onMount(() => {
    userData = getCurrentUser();
    isLoading = false;
  });

  // Transform MockUserData to DashboardData
  const dashboardData = $derived.by((): DashboardData => {
    if (!userData) {
      return {
        accounts: [],
        transactions: [],
        alerts: [],
      };
    }

    // Map mock accounts to dashboard Account type
    const accounts: Account[] = userData.accounts.map(acc => ({
      id: acc.id,
      type: acc.type as Account['type'],
      name: acc.name,
      balance: acc.balance,
      accountNumber: acc.accountNumber,
    }));

    // Map mock transactions to dashboard Transaction type
    const transactions: Transaction[] = userData.transactions.map(tx => ({
      id: tx.id,
      date: tx.date,
      merchant: tx.merchant,
      category: tx.category,
      amount: tx.amount,
      type: tx.type,
    }));

    // Use business-specific data for business accounts
    const isBusiness = accountType === 'business';

    // Build user profile from mock data
    const profile: UserProfile = {
      id: userData.user.username,
      firstName: userData.user.name.first,
      lastName: userData.user.name.last,
      email: userData.user.email,
      avatar: userData.user.picture?.large,
      location: userData.user.location ? {
        city: userData.user.location.city,
        state: userData.user.location.state,
      } : undefined,
      memberSince: userData.user.memberSince || userData.loggedInAt,
      // Add business-specific profile data
      ...(isBusiness ? getBusinessProfile() : {}),
    };

    return {
      profile,
      accounts,
      transactions,
      alerts: isBusiness ? mockBusinessAlerts : mockAlerts,
      invoices: isBusiness ? mockInvoices : undefined,
      invoicesSummary: isBusiness ? mockInvoicesSummary : undefined,
      approvals: isBusiness ? mockApprovals : undefined,
    };
  });
</script>

{#if isLoading}
  <div class="dashboard-loading">
    <div class="loading-spinner"></div>
    <p class="loading-text">Loading dashboard...</p>
  </div>
{:else if !userData}
  <div class="dashboard-error">
    <p>Unable to load account data. Please try logging in again.</p>
    <a href="/login" class="error-link">Return to Login</a>
  </div>
{:else}
  <DashboardLayout {accountType} data={dashboardData} />
{/if}

<style>
  .dashboard-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 4rem 2rem;
    text-align: center;
  }

  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 3px solid var(--border, rgba(10, 22, 40, 0.08));
    border-top-color: var(--accent, #d4af37);
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .loading-text {
    margin-top: 1rem;
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.9375rem;
    color: var(--text-secondary, #4b5563);
  }

  .dashboard-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 4rem 2rem;
    text-align: center;
  }

  .dashboard-error p {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 1rem;
    color: var(--text-secondary, #4b5563);
    margin-bottom: 1rem;
  }

  .error-link {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--accent, #d4af37);
    text-decoration: none;
  }

  .error-link:hover {
    text-decoration: underline;
  }
</style>
