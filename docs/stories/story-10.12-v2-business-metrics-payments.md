---
id: story-10.12
epic: 10
title: V2 Business Account - Metrics & Payments
status: ready
priority: high
points: 5
assignee: unassigned
tags: [component, v2, business, svelte, dark-theme]
created: 2026-01-16
dependencies: [story-10.11]
blocks: []
---

# Story 10.12: V2 Business Account - Metrics & Payments

## User Story

As a **user with a business account**,
I want **to see business metrics and payment reminders**,
So that **I can monitor my business health**.

## Requirements Covered

- **FR-3.4**: V2 Business: Business metrics, payment reminders
- **FR-3.5**: V2: Both pages share dark theme styling but differ in content modules
- Architecture Decision: Complete Business V2 dashboard with KPIs and quick actions

## Acceptance Criteria

### AC 10.12.1: Business Metrics Module

**Given** I am assigned to `variant_v2` and viewing Business My Account
**When** the Business Metrics module renders
**Then** I see:
  - Section header "Key Metrics"
  - 3-4 key performance indicators (KPIs) displayed as cards:
    - Revenue (current period)
    - Expenses (current period)
    - Profit Margin (percentage)
    - Outstanding AR (accounts receivable)
  - Each KPI shows:
    - Metric name/label
    - Current value (formatted)
    - Trend indicator (up/down arrow)
    - Comparison to previous period

### AC 10.12.2: KPI Visualization

**Given** a KPI card renders
**When** viewing the component
**Then** the card displays:
  - Large prominent value
  - Trend arrow (↑ up, ↓ down, → neutral)
  - Trend direction styled (green for positive metrics up, red for negative metrics up)
  - Percentage or amount change vs previous period
  - Clean card layout with dark theme styling

### AC 10.12.3: Payment Reminders Module

**Given** I am assigned to `variant_v2` and viewing Business My Account
**When** the Payment Reminders module renders
**Then** I see:
  - Section header "Upcoming Payments"
  - List of 3-5 upcoming payment obligations
  - Each payment shows:
    - Vendor/payee name
    - Amount due
    - Due date (formatted)
    - Days until due
    - Urgency indicator (color-coded: green > 7 days, yellow 3-7 days, red < 3 days)

### AC 10.12.4: Urgency Indicators

**Given** a payment reminder is displayed
**When** viewing the urgency status
**Then** the indicator shows:
  - Green/success color for payments > 7 days away
  - Yellow/warning color for payments 3-7 days away
  - Red/error color for payments < 3 days away or overdue
**And** the color is applied to a badge or the entire card border

### AC 10.12.5: Business Quick Actions

**Given** the V2 Business component renders
**When** viewing the page
**Then** Quick Actions buttons are displayed:
  - "Send Invoice"
  - "Pay Vendor"
  - "Run Report"
**And** buttons use accent color styling
**And** buttons have hover states

### AC 10.12.6: Integrated Layout

**Given** all V2 Business modules are implemented (Stories 10.11 + 10.12)
**When** viewing the full Business My Account page
**Then** modules are arranged in a coherent grid:
  - Cash Flow Chart (top, full-width or left column)
  - Business Metrics (top right or below cash flow)
  - Pending Invoices (left column)
  - Payment Reminders (right column)
  - Quick Actions (bottom or sidebar)

## Technical Notes

### Updated Business.astro Layout

```astro
---
/**
 * V2 Business Account Dashboard
 * Variant for My Account A/B test - Dark theme with business modules
 */
import CashFlowChart from './CashFlowChart.svelte';
import PendingInvoices from './PendingInvoices.svelte';
import BusinessMetrics from './BusinessMetrics.svelte';
import PaymentReminders from './PaymentReminders.svelte';
import BusinessQuickActions from './BusinessQuickActions.svelte';

interface Props {
  class?: string;
}

const { class: className = '' } = Astro.props;
---

<section class:list={['v2-business-dashboard', className]}>
  <header class="dashboard-header">
    <h1>Business Dashboard</h1>
    <p>Your business financial overview at a glance</p>
  </header>

  <div class="dashboard-grid">
    <!-- Cash Flow Chart - Top left -->
    <div class="cashflow-section">
      <CashFlowChart client:load />
    </div>

    <!-- Business Metrics - Top right -->
    <div class="metrics-section">
      <BusinessMetrics client:load />
    </div>

    <!-- Two columns: Invoices & Payments -->
    <div class="invoices-section">
      <PendingInvoices client:load />
    </div>

    <div class="payments-section">
      <PaymentReminders client:load />
    </div>

    <!-- Quick Actions - Full width bottom -->
    <div class="actions-section">
      <BusinessQuickActions client:load />
    </div>
  </div>
</section>

<style>
  .v2-business-dashboard {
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

    .cashflow-section {
      grid-column: 1 / -1;
    }

    .actions-section {
      grid-column: 1 / -1;
    }
  }

  @media (min-width: 1024px) {
    .dashboard-grid {
      grid-template-columns: repeat(3, 1fr);
    }

    .cashflow-section {
      grid-column: span 2;
    }

    .metrics-section {
      grid-column: span 1;
    }

    .invoices-section {
      grid-column: span 2;
    }

    .payments-section {
      grid-column: span 1;
    }

    .actions-section {
      grid-column: 1 / -1;
    }
  }

  .cashflow-section,
  .metrics-section,
  .invoices-section,
  .payments-section,
  .actions-section {
    background-color: var(--bg-card);
    border-radius: 0.75rem;
    border: 1px solid var(--border);
    padding: 1.5rem;
  }
</style>
```

### BusinessMetrics Component (src/design/components/AccountDashboard/V2/BusinessMetrics.svelte)

```svelte
<script lang="ts">
  interface Metric {
    id: string;
    label: string;
    value: number;
    previousValue: number;
    format: 'currency' | 'percentage';
    positiveIsGood: boolean;
  }

  // Mock business metrics
  const metrics: Metric[] = [
    {
      id: 'revenue',
      label: 'Revenue',
      value: 145800,
      previousValue: 132500,
      format: 'currency',
      positiveIsGood: true,
    },
    {
      id: 'expenses',
      label: 'Expenses',
      value: 98200,
      previousValue: 95400,
      format: 'currency',
      positiveIsGood: false,
    },
    {
      id: 'profit',
      label: 'Profit Margin',
      value: 32.6,
      previousValue: 28.0,
      format: 'percentage',
      positiveIsGood: true,
    },
    {
      id: 'ar',
      label: 'Outstanding AR',
      value: 89500,
      previousValue: 102300,
      format: 'currency',
      positiveIsGood: false,
    },
  ];

  function formatValue(value: number, format: 'currency' | 'percentage'): string {
    if (format === 'currency') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    } else {
      return `${value.toFixed(1)}%`;
    }
  }

  function calculateChange(current: number, previous: number): number {
    return ((current - previous) / previous) * 100;
  }

  function getTrend(current: number, previous: number): 'up' | 'down' | 'neutral' {
    const change = current - previous;
    if (Math.abs(change) < 0.01) return 'neutral';
    return change > 0 ? 'up' : 'down';
  }

  function getTrendColor(
    trend: 'up' | 'down' | 'neutral',
    positiveIsGood: boolean
  ): string {
    if (trend === 'neutral') return 'var(--text-muted)';
    if (trend === 'up') return positiveIsGood ? 'var(--success)' : 'var(--error)';
    return positiveIsGood ? 'var(--error)' : 'var(--success)';
  }
</script>

<div class="business-metrics">
  <h3 class="section-title">Key Metrics</h3>

  <div class="metrics-grid">
    {#each metrics as metric (metric.id)}
      {@const trend = getTrend(metric.value, metric.previousValue)}
      {@const change = calculateChange(metric.value, metric.previousValue)}
      {@const trendColor = getTrendColor(trend, metric.positiveIsGood)}

      <div class="metric-card">
        <div class="metric-label">{metric.label}</div>
        <div class="metric-value">{formatValue(metric.value, metric.format)}</div>
        <div class="metric-change" style="color: {trendColor}">
          {#if trend === 'up'}
            <span class="trend-icon">↑</span>
          {:else if trend === 'down'}
            <span class="trend-icon">↓</span>
          {:else}
            <span class="trend-icon">→</span>
          {/if}
          <span class="change-value">{Math.abs(change).toFixed(1)}%</span>
        </div>
      </div>
    {/each}
  </div>
</div>

<style>
  .business-metrics {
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

  .metrics-grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: 1fr;
  }

  @media (min-width: 640px) {
    .metrics-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  .metric-card {
    padding: 1rem;
    background-color: var(--bg-hover);
    border-radius: 0.5rem;
    border: 1px solid var(--border-light);
  }

  .metric-label {
    font-size: 0.75rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.5rem;
  }

  .metric-value {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.5rem;
    font-variant-numeric: tabular-nums;
  }

  .metric-change {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.875rem;
    font-weight: 600;
  }

  .trend-icon {
    font-weight: 700;
  }

  .change-value {
    font-variant-numeric: tabular-nums;
  }
</style>
```

### PaymentReminders Component (src/design/components/AccountDashboard/V2/PaymentReminders.svelte)

```svelte
<script lang="ts">
  interface Payment {
    id: string;
    vendorName: string;
    amount: number;
    dueDate: Date;
  }

  // Mock upcoming payments
  const payments: Payment[] = [
    { id: '1', vendorName: 'Office Supplies Co', amount: 1250, dueDate: new Date(Date.now() + 2 * 86400000) },
    { id: '2', vendorName: 'Cloud Services Inc', amount: 899, dueDate: new Date(Date.now() + 5 * 86400000) },
    { id: '3', vendorName: 'Equipment Lease', amount: 3500, dueDate: new Date(Date.now() + 8 * 86400000) },
    { id: '4', vendorName: 'Marketing Agency', amount: 5200, dueDate: new Date(Date.now() + 12 * 86400000) },
    { id: '5', vendorName: 'Insurance Premium', amount: 2100, dueDate: new Date(Date.now() + 15 * 86400000) },
  ];

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  }

  function formatDueDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  function getDaysUntilDue(dueDate: Date): number {
    const now = new Date();
    const diff = dueDate.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  function getUrgency(daysUntil: number): 'safe' | 'warning' | 'urgent' {
    if (daysUntil < 0) return 'urgent'; // overdue
    if (daysUntil <= 2) return 'urgent';
    if (daysUntil <= 7) return 'warning';
    return 'safe';
  }

  function getUrgencyLabel(daysUntil: number): string {
    if (daysUntil < 0) return 'Overdue!';
    if (daysUntil === 0) return 'Due Today!';
    if (daysUntil === 1) return 'Due Tomorrow';
    return `Due in ${daysUntil} days`;
  }
</script>

<div class="payment-reminders">
  <h3 class="section-title">Upcoming Payments</h3>

  <ul class="payment-list">
    {#each payments as payment (payment.id)}
      {@const daysUntil = getDaysUntilDue(payment.dueDate)}
      {@const urgency = getUrgency(daysUntil)}

      <li class="payment-item" class:urgent={urgency === 'urgent'}>
        <div class="payment-vendor">
          <span class="vendor-name">{payment.vendorName}</span>
          <span class="due-date">{formatDueDate(payment.dueDate)}</span>
        </div>
        <div class="payment-details">
          <span class="payment-amount">{formatCurrency(payment.amount)}</span>
          <span
            class="urgency-badge"
            class:safe={urgency === 'safe'}
            class:warning={urgency === 'warning'}
            class:urgent={urgency === 'urgent'}
          >
            {getUrgencyLabel(daysUntil)}
          </span>
        </div>
      </li>
    {/each}
  </ul>
</div>

<style>
  .payment-reminders {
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

  .payment-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .payment-item {
    padding: 1rem;
    border: 1px solid var(--border-light);
    border-radius: 0.5rem;
    margin-bottom: 0.875rem;
    transition: all 200ms ease;
  }

  .payment-item:last-child {
    margin-bottom: 0;
  }

  .payment-item:hover {
    background-color: var(--bg-hover);
    border-color: var(--border);
  }

  .payment-item.urgent {
    border-left: 3px solid var(--error);
  }

  .payment-vendor {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    margin-bottom: 0.75rem;
  }

  .vendor-name {
    font-weight: 600;
    color: var(--text-primary);
    font-size: 0.95rem;
  }

  .due-date {
    font-size: 0.75rem;
    color: var(--text-muted);
  }

  .payment-details {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .payment-amount {
    font-weight: 700;
    color: var(--text-primary);
    font-size: 1rem;
    font-variant-numeric: tabular-nums;
  }

  .urgency-badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 600;
  }

  .urgency-badge.safe {
    background-color: rgba(52, 211, 153, 0.15);
    color: var(--success);
  }

  .urgency-badge.warning {
    background-color: rgba(251, 191, 36, 0.15);
    color: #fbbf24;
  }

  .urgency-badge.urgent {
    background-color: rgba(248, 113, 113, 0.15);
    color: var(--error);
  }
</style>
```

### BusinessQuickActions Component (src/design/components/AccountDashboard/V2/BusinessQuickActions.svelte)

```svelte
<script lang="ts">
  interface Action {
    id: string;
    label: string;
    icon: string;
  }

  const actions: Action[] = [
    { id: 'send-invoice', label: 'Send Invoice', icon: '📄' },
    { id: 'pay-vendor', label: 'Pay Vendor', icon: '💳' },
    { id: 'run-report', label: 'Run Report', icon: '📊' },
  ];

  function handleAction(actionId: string) {
    // In demo, just log - in production would navigate or open modal
    console.log(`Business action clicked: ${actionId}`);
  }
</script>

<div class="business-quick-actions">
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
  .business-quick-actions {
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

### Task 1: Create BusinessMetrics Component [AC 10.12.1, AC 10.12.2]
- [ ] Create `V2/BusinessMetrics.svelte`
- [ ] Define metric interface
- [ ] Add mock metrics data (revenue, expenses, profit, AR)
- [ ] Render metric cards with values and trends
- [ ] Implement trend direction logic (up/down/neutral)
- [ ] Apply trend colors based on positiveIsGood flag
- [ ] Style with theme variables

### Task 2: Create PaymentReminders Component [AC 10.12.3, AC 10.12.4]
- [ ] Create `V2/PaymentReminders.svelte`
- [ ] Define payment interface
- [ ] Add mock payment data with various due dates
- [ ] Calculate days until due
- [ ] Implement urgency logic (> 7 days, 3-7 days, < 3 days)
- [ ] Color-code urgency badges (green/yellow/red)
- [ ] Add left border highlight for urgent payments
- [ ] Style with theme variables

### Task 3: Create BusinessQuickActions Component [AC 10.12.5]
- [ ] Create `V2/BusinessQuickActions.svelte`
- [ ] Define business actions array
- [ ] Render action buttons with business context
- [ ] Add click handlers (console.log for demo)
- [ ] Style with accent colors
- [ ] Implement hover states

### Task 4: Update Business.astro Layout [AC 10.12.6]
- [ ] Import new components (BusinessMetrics, PaymentReminders, BusinessQuickActions)
- [ ] Update grid layout for all modules
- [ ] Arrange in coherent structure (responsive grid)
- [ ] Ensure responsive design for mobile/tablet/desktop

### Task 5: Test Integration
- [ ] Verify all modules render together
- [ ] Test responsive layout on various screen sizes
- [ ] Verify dark theme consistency
- [ ] Test with Story 10.11 components

## Dev Notes

### Metric Trend Logic

Metrics have a `positiveIsGood` flag:
- **Revenue, Profit**: Up is good (green), down is bad (red)
- **Expenses, AR**: Down is good (green), up is bad (red)

This ensures trend colors match business context.

### Payment Urgency Thresholds

Payment urgency follows industry standards:
- **> 7 days**: Safe (green) - plenty of time
- **3-7 days**: Warning (yellow) - upcoming, needs attention
- **< 3 days**: Urgent (red) - immediate action required

### Business Quick Actions Future Enhancement

In production, these could:
- Open invoice creation modal
- Navigate to vendor payment page
- Generate and download financial reports
- Integrate with accounting systems (QuickBooks, Xero)

## Dependencies

- **Blocked by**: Story 10.11 (Cash Flow & Invoices modules)
- **Blocks**: None
- **Can parallel with**: Story 10.9-10.10 (V2 Personal) after Story 10.11 is done

## Definition of Done

- [ ] `V2/BusinessMetrics.svelte` created with KPI cards
- [ ] `V2/PaymentReminders.svelte` created with urgency indicators
- [ ] `V2/BusinessQuickActions.svelte` created with business actions
- [ ] `V2/Business.astro` updated with all modules
- [ ] Metrics show revenue, expenses, profit, AR
- [ ] Trend indicators show up/down/neutral with colors
- [ ] Trend colors match business context (positiveIsGood logic)
- [ ] Payments show vendor, amount, due date, urgency
- [ ] Urgency indicators color-coded (green/yellow/red)
- [ ] Quick action buttons have hover states
- [ ] Responsive grid layout works on mobile/tablet/desktop
- [ ] All components use theme variables
- [ ] Full Business dashboard layout complete
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/design/components/AccountDashboard/V2/Business.astro` - Updated layout with all modules
- `src/design/components/AccountDashboard/V2/BusinessMetrics.svelte` - New component
- `src/design/components/AccountDashboard/V2/PaymentReminders.svelte` - New component
- `src/design/components/AccountDashboard/V2/BusinessQuickActions.svelte` - New component

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-16 | Story created | PM Agent |
