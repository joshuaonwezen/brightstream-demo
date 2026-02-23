---
id: story-10.9
epic: 10
title: V2 Personal Account - Balance & Transactions
status: ready
priority: high
points: 5
assignee: unassigned
tags: [component, v2, personal, svelte, dark-theme]
created: 2026-01-15
dependencies: [story-10.5, story-10.8]
blocks: []
---

# Story 10.9: V2 Personal Account - Balance & Transactions

## User Story

As a **user with a personal account**,
I want **to see my balance prominently and recent transactions**,
So that **I can quickly understand my financial status**.

## Requirements Covered

- **FR-3.2**: V2: Both pages use dark mode / inverted color theme
- **FR-3.3**: V2 Personal: Balance overview, transactions
- Architecture Decision: Dark theme with enhanced content modules

## Acceptance Criteria

### AC 10.9.1: Dark Theme Applied

**Given** I am assigned to `variant_v2`
**When** I view my Personal My Account page
**Then** the dark theme is applied:
  - Dark background (#1a1a2e or #16213e)
  - Light text (#eaeaea)
  - Cyan accent color (#00d9ff)

### AC 10.9.2: Balance Overview Module

**Given** the Balance Overview module renders
**When** viewing the component
**Then** I see:
  - Account balance prominently displayed (large font, ~2rem)
  - Balance formatted as currency ($X,XXX.XX)
  - Trend indicator showing up/down/neutral vs last period
  - Percentage change displayed next to indicator
  - "vs last month" label for context

### AC 10.9.3: Transaction List Module

**Given** the Transaction List module renders
**When** viewing the component
**Then** I see:
  - Section header "Recent Transactions"
  - Last 5-10 transactions displayed
  - Each transaction shows:
    - Category icon (appropriate emoji or icon)
    - Description/merchant name
    - Amount (positive green, negative default)
    - Date (relative: "Today", "Yesterday", or formatted)
  - Transactions sorted by date (newest first)

### AC 10.9.4: Interactive Elements

**Given** the V2 Personal component renders
**When** hovering over interactive elements
**Then** hover states use theme variables (`--bg-hover`, `--accent-hover`)
**And** transitions are smooth (200ms)

### AC 10.9.5: Mock Data Display

**Given** this is a demo application
**When** the component loads
**Then** realistic mock data is displayed
**And** data includes various transaction categories
**And** balance shows a realistic personal account amount

## Technical Notes

### Component Structure

```
src/design/components/AccountDashboard/V2/
├── Personal.astro              # Main V2 Personal layout
├── BalanceOverview.svelte      # Balance display with trend
└── TransactionList.svelte      # Transaction list
```

### V2 Personal Layout (src/design/components/AccountDashboard/V2/Personal.astro)

```astro
---
/**
 * V2 Personal Account Dashboard
 * Variant for My Account A/B test - Dark theme with enhanced modules
 */
import BalanceOverview from './BalanceOverview.svelte';
import TransactionList from './TransactionList.svelte';

interface Props {
  class?: string;
}

const { class: className = '' } = Astro.props;
---

<section class:list={['v2-personal-dashboard', className]}>
  <header class="dashboard-header">
    <h1>Personal Dashboard</h1>
    <p>Your financial overview at a glance</p>
  </header>

  <div class="dashboard-grid">
    <!-- Balance Overview - Top section -->
    <div class="balance-section">
      <BalanceOverview client:load />
    </div>

    <!-- Transactions - Below balance -->
    <div class="transactions-section">
      <TransactionList client:load />
    </div>
  </div>
</section>

<style>
  .v2-personal-dashboard {
    padding: 1.5rem;
  }

  .dashboard-header {
    margin-bottom: 2rem;
  }

  .dashboard-header h1 {
    font-size: 1.75rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.5rem;
  }

  .dashboard-header p {
    color: var(--text-secondary);
    font-size: 0.95rem;
  }

  .dashboard-grid {
    display: grid;
    gap: 1.5rem;
  }

  .balance-section,
  .transactions-section {
    background-color: var(--bg-card);
    border-radius: 0.75rem;
    border: 1px solid var(--border);
    padding: 1.5rem;
  }
</style>
```

### Balance Overview Component (src/design/components/AccountDashboard/V2/BalanceOverview.svelte)

```svelte
<script lang="ts">
  // Mock data - in production would come from state/API
  const balance = 12458.32;
  const previousBalance = 11892.15;

  // Calculate trend
  $: change = balance - previousBalance;
  $: changePercent = ((change / previousBalance) * 100).toFixed(1);
  $: trend = change > 0 ? 'up' : change < 0 ? 'down' : 'neutral';

  // Format currency
  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  }
</script>

<div class="balance-overview">
  <div class="balance-label">Total Balance</div>
  <div class="balance-amount">{formatCurrency(balance)}</div>

  <div class="trend-indicator" class:up={trend === 'up'} class:down={trend === 'down'}>
    {#if trend === 'up'}
      <span class="trend-icon">↑</span>
    {:else if trend === 'down'}
      <span class="trend-icon">↓</span>
    {:else}
      <span class="trend-icon">→</span>
    {/if}
    <span class="trend-value">{Math.abs(Number(changePercent))}%</span>
    <span class="trend-label">vs last month</span>
  </div>
</div>

<style>
  .balance-overview {
    text-align: center;
    padding: 1rem 0;
  }

  .balance-label {
    color: var(--text-secondary);
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.5rem;
  }

  .balance-amount {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 1rem;
  }

  .trend-indicator {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    background-color: var(--bg-hover);
    font-size: 0.875rem;
  }

  .trend-indicator.up {
    color: var(--success);
  }

  .trend-indicator.down {
    color: var(--error);
  }

  .trend-icon {
    font-weight: 700;
  }

  .trend-value {
    font-weight: 600;
  }

  .trend-label {
    color: var(--text-muted);
  }
</style>
```

### Transaction List Component (src/design/components/AccountDashboard/V2/TransactionList.svelte)

```svelte
<script lang="ts">
  interface Transaction {
    id: string;
    description: string;
    amount: number;
    category: string;
    date: Date;
  }

  // Mock transactions
  const transactions: Transaction[] = [
    { id: '1', description: 'Grocery Store', amount: -87.32, category: 'groceries', date: new Date() },
    { id: '2', description: 'Salary Deposit', amount: 3500.00, category: 'income', date: new Date() },
    { id: '3', description: 'Electric Bill', amount: -124.50, category: 'utilities', date: new Date(Date.now() - 86400000) },
    { id: '4', description: 'Coffee Shop', amount: -5.75, category: 'food', date: new Date(Date.now() - 86400000) },
    { id: '5', description: 'Gas Station', amount: -45.00, category: 'transport', date: new Date(Date.now() - 172800000) },
    { id: '6', description: 'Online Shopping', amount: -156.99, category: 'shopping', date: new Date(Date.now() - 259200000) },
  ];

  const categoryIcons: Record<string, string> = {
    groceries: '🛒',
    income: '💰',
    utilities: '⚡',
    food: '☕',
    transport: '⛽',
    shopping: '🛍️',
    default: '💳',
  };

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      signDisplay: 'auto',
    }).format(amount);
  }

  function formatDate(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
</script>

<div class="transaction-list">
  <h3 class="section-title">Recent Transactions</h3>

  <ul class="transactions">
    {#each transactions as tx (tx.id)}
      <li class="transaction-item">
        <span class="tx-icon">{categoryIcons[tx.category] || categoryIcons.default}</span>
        <div class="tx-details">
          <span class="tx-description">{tx.description}</span>
          <span class="tx-date">{formatDate(tx.date)}</span>
        </div>
        <span class="tx-amount" class:positive={tx.amount > 0}>
          {formatCurrency(tx.amount)}
        </span>
      </li>
    {/each}
  </ul>
</div>

<style>
  .transaction-list {
    /* Container */
  }

  .section-title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 1rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }

  .transactions {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .transaction-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.875rem 0;
    border-bottom: 1px solid var(--border-light);
    transition: background-color 200ms ease;
  }

  .transaction-item:last-child {
    border-bottom: none;
  }

  .transaction-item:hover {
    background-color: var(--bg-hover);
    margin: 0 -1rem;
    padding-left: 1rem;
    padding-right: 1rem;
    border-radius: 0.5rem;
  }

  .tx-icon {
    font-size: 1.5rem;
    width: 2.5rem;
    height: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--bg-hover);
    border-radius: 0.5rem;
  }

  .tx-details {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .tx-description {
    color: var(--text-primary);
    font-weight: 500;
  }

  .tx-date {
    color: var(--text-muted);
    font-size: 0.75rem;
  }

  .tx-amount {
    font-weight: 600;
    color: var(--text-primary);
    font-variant-numeric: tabular-nums;
  }

  .tx-amount.positive {
    color: var(--success);
  }
</style>
```

### Mock Data Approach

For the demo, we use hardcoded mock data in each component. This can be refactored later to:

1. Read from demo state
2. Fetch from API
3. Use a shared mock data service

## Tasks/Subtasks

### Task 1: Create V2 Directory Structure
- [ ] Create `src/design/components/AccountDashboard/V2/` directory

### Task 2: Create Personal.astro Layout [AC 10.9.1]
- [ ] Create `V2/Personal.astro`
- [ ] Add dashboard header
- [ ] Create grid layout for modules
- [ ] Apply theme-aware styles using CSS variables

### Task 3: Create BalanceOverview.svelte [AC 10.9.2]
- [ ] Create `V2/BalanceOverview.svelte`
- [ ] Display balance in large format
- [ ] Add trend indicator (up/down/neutral)
- [ ] Show percentage change
- [ ] Add "vs last month" context

### Task 4: Create TransactionList.svelte [AC 10.9.3]
- [ ] Create `V2/TransactionList.svelte`
- [ ] Display section header
- [ ] Render transaction items
- [ ] Add category icons
- [ ] Format amounts and dates
- [ ] Style positive amounts green

### Task 5: Implement Interactive States [AC 10.9.4]
- [ ] Add hover states to transactions
- [ ] Use theme variables for hover colors
- [ ] Add smooth transitions

### Task 6: Add Mock Data [AC 10.9.5]
- [ ] Define realistic mock balance
- [ ] Define realistic mock transactions
- [ ] Include various categories

## Dev Notes

### Why Svelte for Interactive Components?

- **State management**: Reactive updates for data changes
- **Transitions**: Built-in transition support
- **Interactivity**: Hover states, click handlers
- **Future**: Easy to add real-time updates

### Theme Variable Usage

All colors should use CSS variables from theme.css:
- `var(--bg-card)` for card backgrounds
- `var(--text-primary)` for main text
- `var(--success)` for positive amounts
- `var(--border)` for dividers

This ensures the component automatically adapts to the dark theme context.

### Accessibility Considerations

- Ensure sufficient color contrast in dark theme
- Use semantic HTML (headings, lists)
- Trend indicators should have text labels, not just icons

## Dependencies

- **Blocked by**: Story 10.5 (Variant Resolution), Story 10.8 (Theme System)
- **Blocks**: None
- **Can parallel with**: Story 10.10 (V2 Personal Savings), Story 10.11-10.12 (V2 Business)

## Definition of Done

- [ ] `V2/Personal.astro` layout created
- [ ] `V2/BalanceOverview.svelte` displays balance with trend
- [ ] `V2/TransactionList.svelte` shows recent transactions
- [ ] Dark theme applied via CSS variables
- [ ] Balance prominently displayed (large font)
- [ ] Trend indicator shows up/down/neutral
- [ ] Transactions show icon, description, amount, date
- [ ] Positive amounts styled green
- [ ] Hover states implemented
- [ ] Mock data displays correctly
- [ ] Components accessible from route handler
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/design/components/AccountDashboard/V2/Personal.astro` - V2 Personal layout
- `src/design/components/AccountDashboard/V2/BalanceOverview.svelte` - Balance module
- `src/design/components/AccountDashboard/V2/TransactionList.svelte` - Transactions module

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
