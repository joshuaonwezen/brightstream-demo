<script lang="ts">
  /**
   * DashboardLayout - Config-driven dashboard orchestrator
   * Layout: Hero row (sidebar + main) + full-width content + optional rail
   * Matches Business dashboard pattern for consistency
   */
  import type { AccountType, DashboardData } from './types';
  import { getDashboardConfig } from './config';

  // Module components - shared
  import ProfileCard from './modules/shared/ProfileCard.svelte';
  import QuickActions from './modules/shared/QuickActions.svelte';
  import AccountsSummary from './modules/shared/AccountsSummary.svelte';
  import RecentTransactions from './modules/shared/RecentTransactions.svelte';
  import AlertsPanel from './modules/shared/AlertsPanel.svelte';

  // Module components - business only
  import PendingApprovals from './modules/business/PendingApprovals.svelte';
  import InvoicesOverview from './modules/business/InvoicesOverview.svelte';

  interface Props {
    accountType: AccountType;
    data: DashboardData;
  }

  let { accountType, data }: Props = $props();

  // Get config for this account type
  const config = $derived(getDashboardConfig(accountType));
  const hasRail = $derived(config.rail && config.rail.length > 0);

  // Module component map for dynamic rendering
  const moduleComponents = {
    'profile-card': ProfileCard,
    'quick-actions': QuickActions,
    'accounts-summary': AccountsSummary,
    'recent-transactions': RecentTransactions,
    'alerts': AlertsPanel,
    'pending-approvals': PendingApprovals,
    'invoices-overview': InvoicesOverview,
  } as const;

  // Get props for each module based on its ID
  function getModuleProps(moduleId: string) {
    switch (moduleId) {
      case 'profile-card':
        return { profile: data.profile, accountType };
      case 'quick-actions':
        return { accountType };
      case 'accounts-summary':
        return { accounts: data.accounts };
      case 'recent-transactions':
        return { transactions: data.transactions };
      case 'alerts':
        return { alerts: data.alerts };
      case 'pending-approvals':
        return { approvals: data.approvals || [] };
      case 'invoices-overview':
        return { invoices: data.invoices || [], summary: data.invoicesSummary };
      default:
        return {};
    }
  }

  function renderModule(moduleId: string) {
    return moduleComponents[moduleId as keyof typeof moduleComponents];
  }
</script>

<div class="dashboard-layout" class:has-rail={hasRail}>
  <!-- Hero Row: Sidebar (Profile) + Main (Accounts) side by side -->
  <div class="dashboard-hero">
    <div class="hero-sidebar">
      {#if renderModule(config.hero.sidebar)}
        <svelte:component this={renderModule(config.hero.sidebar)} {...getModuleProps(config.hero.sidebar)} />
      {/if}
    </div>
    <div class="hero-main">
      {#if renderModule(config.hero.main)}
        <svelte:component this={renderModule(config.hero.main)} {...getModuleProps(config.hero.main)} />
      {/if}
    </div>
  </div>

  <!-- Content Area: Full-width sections (or with rail on business) -->
  <div class="dashboard-content-area">
    <div class="dashboard-content">
      {#each config.content as moduleId (moduleId)}
        {#if renderModule(moduleId)}
          <svelte:component this={renderModule(moduleId)} {...getModuleProps(moduleId)} />
        {/if}
      {/each}
    </div>

    <!-- Optional Rail (Business only) -->
    {#if hasRail}
      <div class="dashboard-rail">
        {#each config.rail as moduleId (moduleId)}
          {#if renderModule(moduleId)}
            <svelte:component this={renderModule(moduleId)} {...getModuleProps(moduleId)} />
          {/if}
        {/each}
      </div>
    {/if}
  </div>
</div>

<style>
  .dashboard-layout {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  /* Hero Row: Profile sidebar + Accounts main */
  .dashboard-hero {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  @media (min-width: 768px) {
    .dashboard-hero {
      grid-template-columns: 280px 1fr;
      gap: 1.5rem;
      align-items: start;
    }
  }

  @media (min-width: 1024px) {
    .dashboard-hero {
      grid-template-columns: 300px 1fr;
      gap: 2rem;
    }
  }

  .hero-sidebar {
    /* ProfileCard fills this */
  }

  .hero-main {
    /* AccountsSummary fills this */
  }

  /* Content Area */
  .dashboard-content-area {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  /* With rail (business): content + rail side by side */
  .has-rail .dashboard-content-area {
    @media (min-width: 1024px) {
      grid-template-columns: 1fr 320px;
      gap: 2rem;
    }
  }

  .dashboard-content {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .dashboard-rail {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  /* On mobile, rail appears after content */
  @media (max-width: 1023px) {
    .dashboard-rail {
      order: 2;
    }
  }
</style>
