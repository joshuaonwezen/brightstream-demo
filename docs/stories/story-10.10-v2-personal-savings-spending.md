---
id: story-10.10
epic: 10
title: V2 Personal Account - Savings & Spending
status: ready
priority: high
points: 5
assignee: unassigned
tags: [component, v2, personal, svelte, dark-theme, charts]
created: 2026-01-15
dependencies: [story-10.9]
blocks: []
---

# Story 10.10: V2 Personal Account - Savings & Spending

## User Story

As a **user with a personal account**,
I want **to see my savings goals and spending insights**,
So that **I can track my financial progress**.

## Requirements Covered

- **FR-3.3**: V2 Personal: Savings goals, spending insights
- **FR-3.5**: V2: Both pages share dark theme styling but differ in content modules

## Acceptance Criteria

### AC 10.10.1: Savings Goals Module

**Given** I am assigned to `variant_v2` and viewing Personal My Account
**When** the Savings Goals module renders
**Then** I see:
  - Section header "Savings Goals"
  - 2-3 savings goals displayed
  - Each goal shows:
    - Goal name/title
    - Target amount
    - Current amount saved
    - Progress bar (visual indicator)
    - Percentage complete

### AC 10.10.2: Progress Bar Visualization

**Given** a savings goal with progress
**When** viewing the progress bar
**Then** the bar fills proportionally to percent complete
**And** uses accent color (`--accent`) for filled portion
**And** uses muted background (`--bg-hover`) for unfilled portion
**And** the bar is visually prominent (min height 0.5rem)

### AC 10.10.3: Spending Insights Module

**Given** I am assigned to `variant_v2` and viewing Personal My Account
**When** the Spending Insights module renders
**Then** I see:
  - Section header "Spending Breakdown"
  - Donut/pie chart visualization showing spending by category
  - Top 3-5 spending categories listed with:
    - Category name
    - Category icon
    - Amount spent
    - Percentage of total

### AC 10.10.4: Chart Visualization

**Given** the spending chart renders
**When** viewing the component
**Then** a donut or pie chart displays
**And** each segment is color-coded
**And** segments are proportional to spending amount
**And** colors use theme-appropriate palette

### AC 10.10.5: Quick Actions

**Given** the V2 Personal component renders
**When** viewing the page
**Then** Quick Actions buttons are displayed:
  - "Transfer Money"
  - "Pay Bills"
  - "Deposit Funds"
**And** buttons use accent color styling
**And** buttons have hover states

### AC 10.10.6: Integrated Layout

**Given** all V2 Personal modules are implemented
**When** viewing the full Personal My Account page
**Then** modules are arranged in a coherent grid:
  - Balance Overview (top, full-width)
  - Transactions (left column)
  - Savings Goals (right column)
  - Spending Insights (bottom)
  - Quick Actions (bottom or sidebar)

## Technical Notes

### Updated Personal.astro Layout

```astro
---
/**
 * V2 Personal Account Dashboard
 * Variant for My Account A/B test - Dark theme with enhanced modules
 */
import BalanceOverview from './BalanceOverview.svelte';
import TransactionList from './TransactionList.svelte';
import SavingsGoals from './SavingsGoals.svelte';
import SpendingInsights from './SpendingInsights.svelte';
import QuickActions from './QuickActions.svelte';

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
    <!-- Balance Overview - Full width top -->
    <div class="balance-section">
      <BalanceOverview client:load />
    </div>

    <!-- Two columns: Transactions & Savings -->
    <div class="transactions-section">
      <TransactionList client:load />
    </div>

    <div class="savings-section">
      <SavingsGoals client:load />
    </div>

    <!-- Spending Insights - Full width -->
    <div class="spending-section">
      <SpendingInsights client:load />
    </div>

    <!-- Quick Actions - Sidebar or bottom -->
    <div class="actions-section">
      <QuickActions client:load />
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
    grid-template-columns: 1fr;
  }

  @media (min-width: 768px) {
    .dashboard-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .balance-section {
      grid-column: 1 / -1;
    }

    .spending-section {
      grid-column: 1 / -1;
    }

    .actions-section {
      grid-column: 1 / -1;
    }
  }

  .balance-section,
  .transactions-section,
  .savings-section,
  .spending-section,
  .actions-section {
    background-color: var(--bg-card);
    border-radius: 0.75rem;
    border: 1px solid var(--border);
    padding: 1.5rem;
  }
</style>
```

### SavingsGoals.svelte Component

```svelte
<script lang="ts">
  interface SavingsGoal {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
  }

  // Mock savings goals
  const goals: SavingsGoal[] = [
    { id: '1', name: 'Emergency Fund', targetAmount: 10000, currentAmount: 7250 },
    { id: '2', name: 'Vacation', targetAmount: 3000, currentAmount: 1850 },
    { id: '3', name: 'New Car', targetAmount: 25000, currentAmount: 12500 },
  ];

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function calculateProgress(current: number, target: number): number {
    return Math.min((current / target) * 100, 100);
  }
</script>

<div class="savings-goals">
  <h3 class="section-title">Savings Goals</h3>

  <div class="goals-list">
    {#each goals as goal (goal.id)}
      <div class="goal-item">
        <div class="goal-header">
          <span class="goal-name">{goal.name}</span>
          <span class="goal-progress-text">
            {calculateProgress(goal.currentAmount, goal.targetAmount).toFixed(0)}%
          </span>
        </div>

        <div class="goal-amounts">
          <span class="current-amount">{formatCurrency(goal.currentAmount)}</span>
          <span class="target-amount">of {formatCurrency(goal.targetAmount)}</span>
        </div>

        <div class="progress-bar-container">
          <div
            class="progress-bar-fill"
            style="width: {calculateProgress(goal.currentAmount, goal.targetAmount)}%"
          />
        </div>
      </div>
    {/each}
  </div>
</div>

<style>
  .savings-goals {
    /* Container */
  }

  .section-title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 1.25rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }

  .goals-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .goal-item {
    /* Goal container */
  }

  .goal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  }

  .goal-name {
    font-weight: 600;
    color: var(--text-primary);
    font-size: 0.95rem;
  }

  .goal-progress-text {
    font-weight: 700;
    color: var(--accent);
    font-size: 0.875rem;
  }

  .goal-amounts {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
    font-size: 0.875rem;
  }

  .current-amount {
    font-weight: 600;
    color: var(--text-primary);
  }

  .target-amount {
    color: var(--text-muted);
  }

  .progress-bar-container {
    width: 100%;
    height: 0.625rem;
    background-color: var(--bg-hover);
    border-radius: 9999px;
    overflow: hidden;
  }

  .progress-bar-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent), var(--accent-bright));
    border-radius: 9999px;
    transition: width 500ms ease;
  }
</style>
```

### SpendingInsights.svelte Component

```svelte
<script lang="ts">
  interface SpendingCategory {
    category: string;
    amount: number;
    color: string;
    icon: string;
  }

  // Mock spending data
  const spending: SpendingCategory[] = [
    { category: 'Groceries', amount: 487, color: '#00d9ff', icon: '🛒' },
    { category: 'Restaurants', amount: 312, color: '#ff6b9d', icon: '🍽️' },
    { category: 'Transportation', amount: 245, color: '#ffa726', icon: '🚗' },
    { category: 'Entertainment', amount: 156, color: '#ab47bc', icon: '🎬' },
    { category: 'Utilities', amount: 198, color: '#66bb6a', icon: '⚡' },
  ];

  $: totalSpending = spending.reduce((sum, item) => sum + item.amount, 0);

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  }

  function calculatePercentage(amount: number): number {
    return (amount / totalSpending) * 100;
  }

  // Simple donut chart using conic-gradient
  $: chartGradient = (() => {
    let currentPercent = 0;
    const stops = spending.map(item => {
      const percent = calculatePercentage(item.amount);
      const start = currentPercent;
      currentPercent += percent;
      return `${item.color} ${start}% ${currentPercent}%`;
    });
    return `conic-gradient(${stops.join(', ')})`;
  })();
</script>

<div class="spending-insights">
  <h3 class="section-title">Spending Breakdown</h3>

  <div class="spending-content">
    <!-- Donut Chart -->
    <div class="chart-container">
      <div class="donut-chart" style="background: {chartGradient}">
        <div class="donut-hole">
          <div class="total-label">Total</div>
          <div class="total-amount">{formatCurrency(totalSpending)}</div>
        </div>
      </div>
    </div>

    <!-- Category List -->
    <div class="category-list">
      {#each spending as item}
        <div class="category-item">
          <div class="category-info">
            <span class="category-icon">{item.icon}</span>
            <span class="category-name">{item.category}</span>
          </div>
          <div class="category-data">
            <span class="category-amount">{formatCurrency(item.amount)}</span>
            <span class="category-percent" style="color: {item.color}">
              {calculatePercentage(item.amount).toFixed(0)}%
            </span>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .spending-insights {
    /* Container */
  }

  .section-title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 1.25rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }

  .spending-content {
    display: grid;
    gap: 2rem;
    grid-template-columns: 1fr;
  }

  @media (min-width: 640px) {
    .spending-content {
      grid-template-columns: auto 1fr;
      align-items: center;
    }
  }

  .chart-container {
    display: flex;
    justify-content: center;
  }

  .donut-chart {
    width: 180px;
    height: 180px;
    border-radius: 50%;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .donut-hole {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background-color: var(--bg-card);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .total-label {
    font-size: 0.75rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .total-amount {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--text-primary);
  }

  .category-list {
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
  }

  .category-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.625rem 0;
  }

  .category-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .category-icon {
    font-size: 1.25rem;
  }

  .category-name {
    font-weight: 500;
    color: var(--text-primary);
    font-size: 0.95rem;
  }

  .category-data {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .category-amount {
    font-weight: 600;
    color: var(--text-primary);
    font-variant-numeric: tabular-nums;
  }

  .category-percent {
    font-weight: 700;
    font-size: 0.875rem;
    min-width: 2.5rem;
    text-align: right;
  }
</style>
```

### QuickActions.svelte Component

```svelte
<script lang="ts">
  interface Action {
    id: string;
    label: string;
    icon: string;
  }

  const actions: Action[] = [
    { id: 'transfer', label: 'Transfer Money', icon: '💸' },
    { id: 'pay-bills', label: 'Pay Bills', icon: '📄' },
    { id: 'deposit', label: 'Deposit Funds', icon: '💰' },
  ];

  function handleAction(actionId: string) {
    // In demo, just log - in production would navigate or open modal
    console.log(`Action clicked: ${actionId}`);
  }
</script>

<div class="quick-actions">
  <h3 class="section-title">Quick Actions</h3>

  <div class="actions-grid">
    {#each actions as action (action.id)}
      <button
        class="action-button"
        on:click={() => handleAction(action.id)}
      >
        <span class="action-icon">{action.icon}</span>
        <span class="action-label">{action.label}</span>
      </button>
    {/each}
  </div>
</div>

<style>
  .quick-actions {
    /* Container */
  }

  .section-title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 1.25rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }

  .actions-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 1rem;
  }

  .action-button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    padding: 1.25rem 1rem;
    background-color: var(--bg-hover);
    border: 2px solid var(--border);
    border-radius: 0.75rem;
    color: var(--text-primary);
    font-weight: 600;
    cursor: pointer;
    transition: all 200ms ease;
  }

  .action-button:hover {
    background-color: var(--accent);
    border-color: var(--accent);
    color: var(--bg-primary);
    transform: translateY(-2px);
  }

  .action-icon {
    font-size: 2rem;
  }

  .action-label {
    font-size: 0.875rem;
    text-align: center;
  }
</style>
```

## Tasks/Subtasks

### Task 1: Create SavingsGoals Component [AC 10.10.1, AC 10.10.2]
- [ ] Create `V2/SavingsGoals.svelte`
- [ ] Define savings goal interface
- [ ] Add mock goals data
- [ ] Render goal name, amounts, progress
- [ ] Implement progress bar with gradient
- [ ] Style with theme variables

### Task 2: Create SpendingInsights Component [AC 10.10.3, AC 10.10.4]
- [ ] Create `V2/SpendingInsights.svelte`
- [ ] Define spending category interface
- [ ] Add mock spending data
- [ ] Implement donut chart using conic-gradient
- [ ] Render category list with icons, amounts, percentages
- [ ] Style with theme variables

### Task 3: Create QuickActions Component [AC 10.10.5]
- [ ] Create `V2/QuickActions.svelte`
- [ ] Define actions array
- [ ] Render action buttons
- [ ] Add click handlers (console.log for demo)
- [ ] Style with accent colors
- [ ] Implement hover states

### Task 4: Update Personal.astro Layout [AC 10.10.6]
- [ ] Import new components
- [ ] Update grid layout for all modules
- [ ] Arrange in coherent structure
- [ ] Ensure responsive design

### Task 5: Test Integration
- [ ] Verify all modules render together
- [ ] Test responsive layout
- [ ] Verify dark theme consistency

## Dev Notes

### Donut Chart Implementation

Using CSS `conic-gradient` is a simple, dependency-free way to create pie/donut charts:

```css
background: conic-gradient(
  #00d9ff 0% 34%,
  #ff6b9d 34% 58%,
  #ffa726 58% 75%,
  ...
);
```

For more complex charts, consider libraries like Chart.js or Recharts.

### Progress Bar Animation

The progress bar uses CSS transitions for smooth animation when data changes:

```css
transition: width 500ms ease;
```

### Quick Actions Future Enhancement

In production, these could:
- Open modals for transfers
- Navigate to bill pay page
- Trigger Plaid integration for deposits

## Dependencies

- **Blocked by**: Story 10.9 (Balance & Transactions modules)
- **Blocks**: None
- **Can parallel with**: Story 10.11-10.12 (V2 Business)

## Definition of Done

- [ ] `V2/SavingsGoals.svelte` created with progress bars
- [ ] `V2/SpendingInsights.svelte` created with donut chart
- [ ] `V2/QuickActions.svelte` created with buttons
- [ ] `V2/Personal.astro` updated with all modules
- [ ] Savings goals show name, amounts, progress bar
- [ ] Progress bars use accent color
- [ ] Donut chart displays spending breakdown
- [ ] Category list shows icon, amount, percentage
- [ ] Quick action buttons have hover states
- [ ] Responsive grid layout works on mobile/desktop
- [ ] All components use theme variables
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/design/components/AccountDashboard/V2/Personal.astro` - Updated layout
- `src/design/components/AccountDashboard/V2/SavingsGoals.svelte` - New component
- `src/design/components/AccountDashboard/V2/SpendingInsights.svelte` - New component
- `src/design/components/AccountDashboard/V2/QuickActions.svelte` - New component

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-15 | Story created | PM Agent |
