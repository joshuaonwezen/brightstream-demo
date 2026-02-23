---
id: story-10.11
epic: 10
title: V2 Business Account - Cash Flow & Invoices
status: ready
priority: high
points: 5
assignee: unassigned
tags: [component, v2, business, svelte, dark-theme, charts]
created: 2026-01-16
dependencies: [story-10.5, story-10.8]
blocks: []
---

# Story 10.11: V2 Business Account - Cash Flow & Invoices

## User Story

As a **user with a business account**,
I want **to see my cash flow and pending invoices**,
So that **I can manage my business finances**.

## Requirements Covered

- **FR-3.2**: V2: Both pages use dark mode / inverted color theme
- **FR-3.4**: V2 Business: Cash flow chart, pending invoices, payment reminders, business metrics
- **FR-3.5**: V2: Both pages share dark theme styling but differ in content modules
- Architecture Decision: Dark theme with business-focused enhanced modules

## Acceptance Criteria

### AC 10.11.1: Dark Theme Applied

**Given** I am assigned to `variant_v2`
**When** I view my Business My Account page
**Then** the dark theme is applied:
  - Dark background (#1a1a2e or #16213e)
  - Light text (#eaeaea)
  - Cyan accent color (#00d9ff)
**And** theme is consistent with Personal V2

### AC 10.11.2: Cash Flow Chart Module

**Given** the Cash Flow Chart module renders
**When** viewing the component
**Then** I see:
  - Section header "Cash Flow"
  - Line or bar chart showing 30/60/90 day cash flow
  - Inflow and outflow clearly distinguished (green/red or separate lines)
  - X-axis showing time periods (weeks or months)
  - Y-axis showing currency amounts
  - Legend identifying inflow vs outflow

### AC 10.11.3: Chart Visualization

**Given** the cash flow chart renders
**When** viewing the component
**Then** the chart displays:
  - Inflow line/bars in success color (green)
  - Outflow line/bars in warning/error color (red/orange)
  - Grid lines for readability
  - Hover tooltips showing exact values (optional)
  - Responsive to container width

### AC 10.11.4: Pending Invoices Module

**Given** the Pending Invoices module renders
**When** viewing the component
**Then** I see:
  - Section header "Pending Invoices"
  - List of 5-8 outstanding invoices
  - Each invoice shows:
    - Client/customer name
    - Invoice number
    - Amount owed
    - Days outstanding
    - Aging indicator (color-coded: green < 30 days, yellow 30-60, red > 60)

### AC 10.11.5: Aging Indicators

**Given** an invoice is displayed
**When** viewing the aging status
**Then** the indicator shows:
  - Green/success color for invoices < 30 days old
  - Yellow/warning color for invoices 30-60 days old
  - Red/error color for invoices > 60 days old
**And** the color is applied to a badge or border

### AC 10.11.6: Business Context

**Given** all Business V2 modules are implemented
**When** viewing the page
**Then** the content is business-focused (not personal banking)
**And** terminology matches business context (invoices, vendors, revenue)

## Technical Notes

### Component Structure

```
src/design/components/AccountDashboard/V2/
├── Business.astro              # Main V2 Business layout
├── CashFlowChart.svelte        # Cash flow visualization
└── PendingInvoices.svelte      # Invoice list with aging
```

### V2 Business Layout (src/design/components/AccountDashboard/V2/Business.astro)

```astro
---
/**
 * V2 Business Account Dashboard
 * Variant for My Account A/B test - Dark theme with business modules
 */
import CashFlowChart from './CashFlowChart.svelte';
import PendingInvoices from './PendingInvoices.svelte';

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
    <!-- Cash Flow Chart - Top section -->
    <div class="cashflow-section">
      <CashFlowChart client:load />
    </div>

    <!-- Pending Invoices - Below cash flow -->
    <div class="invoices-section">
      <PendingInvoices client:load />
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
  }

  .cashflow-section,
  .invoices-section {
    background-color: var(--bg-card);
    border-radius: 0.75rem;
    border: 1px solid var(--border);
    padding: 1.5rem;
  }
</style>
```

### CashFlowChart Component (src/design/components/AccountDashboard/V2/CashFlowChart.svelte)

```svelte
<script lang="ts">
  interface CashFlowData {
    period: string;
    inflow: number;
    outflow: number;
  }

  // Mock cash flow data (last 12 weeks)
  const cashFlowData: CashFlowData[] = [
    { period: 'Week 1', inflow: 45000, outflow: 32000 },
    { period: 'Week 2', inflow: 52000, outflow: 38000 },
    { period: 'Week 3', inflow: 48000, outflow: 35000 },
    { period: 'Week 4', inflow: 55000, outflow: 41000 },
    { period: 'Week 5', inflow: 50000, outflow: 36000 },
    { period: 'Week 6', inflow: 58000, outflow: 43000 },
    { period: 'Week 7', inflow: 53000, outflow: 39000 },
    { period: 'Week 8', inflow: 60000, outflow: 45000 },
    { period: 'Week 9', inflow: 56000, outflow: 42000 },
    { period: 'Week 10', inflow: 62000, outflow: 47000 },
    { period: 'Week 11', inflow: 59000, outflow: 44000 },
    { period: 'Week 12', inflow: 65000, outflow: 49000 },
  ];

  // Calculate max value for scaling
  $: maxValue = Math.max(
    ...cashFlowData.map(d => Math.max(d.inflow, d.outflow))
  );

  // Simple bar chart using CSS (no external library)
  function getBarHeight(value: number): number {
    return (value / maxValue) * 100;
  }

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  // Calculate net flow
  $: netFlow = cashFlowData.reduce((sum, item) => sum + (item.inflow - item.outflow), 0);
</script>

<div class="cashflow-chart">
  <div class="section-header">
    <h3 class="section-title">Cash Flow</h3>
    <div class="net-flow" class:positive={netFlow > 0}>
      <span class="net-label">Net:</span>
      <span class="net-amount">{formatCurrency(netFlow)}</span>
    </div>
  </div>

  <div class="legend">
    <div class="legend-item">
      <span class="legend-color inflow"></span>
      <span class="legend-label">Inflow</span>
    </div>
    <div class="legend-item">
      <span class="legend-color outflow"></span>
      <span class="legend-label">Outflow</span>
    </div>
  </div>

  <div class="chart-container">
    <div class="chart-bars">
      {#each cashFlowData as data, i (i)}
        <div class="bar-group">
          <div class="bars">
            <div
              class="bar inflow-bar"
              style="height: {getBarHeight(data.inflow)}%"
              title="{data.period}: {formatCurrency(data.inflow)} in"
            />
            <div
              class="bar outflow-bar"
              style="height: {getBarHeight(data.outflow)}%"
              title="{data.period}: {formatCurrency(data.outflow)} out"
            />
          </div>
          <span class="bar-label">{data.period.replace('Week ', 'W')}</span>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .cashflow-chart {
    /* Container */
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }

  .section-title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-primary);
  }

  .net-flow {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.375rem 0.875rem;
    background-color: var(--bg-hover);
    border-radius: 0.375rem;
    font-size: 0.875rem;
  }

  .net-flow.positive .net-amount {
    color: var(--success);
  }

  .net-label {
    color: var(--text-muted);
    font-weight: 500;
  }

  .net-amount {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .legend {
    display: flex;
    gap: 1.5rem;
    margin-bottom: 1.25rem;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
  }

  .legend-color {
    width: 1rem;
    height: 1rem;
    border-radius: 0.25rem;
  }

  .legend-color.inflow {
    background-color: var(--success);
  }

  .legend-color.outflow {
    background-color: var(--error);
  }

  .legend-label {
    color: var(--text-secondary);
  }

  .chart-container {
    overflow-x: auto;
    padding: 1rem 0;
  }

  .chart-bars {
    display: flex;
    align-items: flex-end;
    gap: 1rem;
    min-height: 200px;
    padding: 0 0.5rem;
  }

  .bar-group {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    flex: 1;
    min-width: 40px;
  }

  .bars {
    display: flex;
    gap: 0.25rem;
    align-items: flex-end;
    height: 180px;
    width: 100%;
  }

  .bar {
    flex: 1;
    min-height: 2px;
    border-radius: 0.25rem 0.25rem 0 0;
    transition: opacity 200ms ease;
  }

  .bar:hover {
    opacity: 0.8;
  }

  .inflow-bar {
    background: linear-gradient(180deg, var(--success-bright), var(--success));
  }

  .outflow-bar {
    background: linear-gradient(180deg, var(--error-bright), var(--error));
  }

  .bar-label {
    font-size: 0.625rem;
    color: var(--text-muted);
    text-align: center;
    white-space: nowrap;
  }
</style>
```

### PendingInvoices Component (src/design/components/AccountDashboard/V2/PendingInvoices.svelte)

```svelte
<script lang="ts">
  interface Invoice {
    id: string;
    invoiceNumber: string;
    clientName: string;
    amount: number;
    daysOutstanding: number;
  }

  // Mock pending invoices
  const invoices: Invoice[] = [
    { id: '1', invoiceNumber: 'INV-2024-001', clientName: 'Acme Corp', amount: 15420, daysOutstanding: 12 },
    { id: '2', invoiceNumber: 'INV-2024-003', clientName: 'Widget Inc', amount: 8750, daysOutstanding: 23 },
    { id: '3', invoiceNumber: 'INV-2024-007', clientName: 'Global Solutions', amount: 22100, daysOutstanding: 38 },
    { id: '4', invoiceNumber: 'INV-2024-009', clientName: 'Tech Dynamics', amount: 12300, daysOutstanding: 45 },
    { id: '5', invoiceNumber: 'INV-2023-098', clientName: 'Enterprise Systems', amount: 31500, daysOutstanding: 67 },
    { id: '6', invoiceNumber: 'INV-2023-092', clientName: 'Digital Partners', amount: 18900, daysOutstanding: 72 },
  ];

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  }

  function getAgingStatus(days: number): 'current' | 'warning' | 'overdue' {
    if (days < 30) return 'current';
    if (days < 60) return 'warning';
    return 'overdue';
  }

  function getAgingLabel(days: number): string {
    if (days < 30) return `${days} days`;
    if (days < 60) return `${days} days`;
    return `${days} days - Overdue!`;
  }

  // Calculate total outstanding
  $: totalOutstanding = invoices.reduce((sum, inv) => sum + inv.amount, 0);
</script>

<div class="pending-invoices">
  <div class="section-header">
    <h3 class="section-title">Pending Invoices</h3>
    <div class="total-outstanding">
      <span class="total-label">Total:</span>
      <span class="total-amount">{formatCurrency(totalOutstanding)}</span>
    </div>
  </div>

  <ul class="invoice-list">
    {#each invoices as invoice (invoice.id)}
      <li class="invoice-item">
        <div class="invoice-main">
          <div class="invoice-client">
            <span class="client-name">{invoice.clientName}</span>
            <span class="invoice-number">{invoice.invoiceNumber}</span>
          </div>
          <div class="invoice-amount">
            {formatCurrency(invoice.amount)}
          </div>
        </div>
        <div class="invoice-aging">
          <span
            class="aging-badge"
            class:current={getAgingStatus(invoice.daysOutstanding) === 'current'}
            class:warning={getAgingStatus(invoice.daysOutstanding) === 'warning'}
            class:overdue={getAgingStatus(invoice.daysOutstanding) === 'overdue'}
          >
            {getAgingLabel(invoice.daysOutstanding)}
          </span>
        </div>
      </li>
    {/each}
  </ul>
</div>

<style>
  .pending-invoices {
    /* Container */
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.25rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }

  .section-title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--text-primary);
  }

  .total-outstanding {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
  }

  .total-label {
    color: var(--text-muted);
  }

  .total-amount {
    font-weight: 700;
    color: var(--text-primary);
    font-variant-numeric: tabular-nums;
  }

  .invoice-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .invoice-item {
    padding: 1rem 0;
    border-bottom: 1px solid var(--border-light);
    transition: background-color 200ms ease;
  }

  .invoice-item:last-child {
    border-bottom: none;
  }

  .invoice-item:hover {
    background-color: var(--bg-hover);
    margin: 0 -1rem;
    padding-left: 1rem;
    padding-right: 1rem;
    border-radius: 0.5rem;
  }

  .invoice-main {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.5rem;
  }

  .invoice-client {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .client-name {
    font-weight: 600;
    color: var(--text-primary);
    font-size: 0.95rem;
  }

  .invoice-number {
    font-size: 0.75rem;
    color: var(--text-muted);
    font-family: monospace;
  }

  .invoice-amount {
    font-weight: 700;
    color: var(--text-primary);
    font-size: 1rem;
    font-variant-numeric: tabular-nums;
  }

  .invoice-aging {
    display: flex;
    justify-content: flex-start;
  }

  .aging-badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 600;
  }

  .aging-badge.current {
    background-color: rgba(52, 211, 153, 0.15);
    color: var(--success);
  }

  .aging-badge.warning {
    background-color: rgba(251, 191, 36, 0.15);
    color: #fbbf24;
  }

  .aging-badge.overdue {
    background-color: rgba(248, 113, 113, 0.15);
    color: var(--error);
  }
</style>
```

### Mock Data Approach

For the demo, we use hardcoded mock data representing a small business. This can be refactored later to:

1. Read from demo state
2. Fetch from API
3. Use a shared mock data service

## Tasks/Subtasks

### Task 1: Create V2/Business Directory
- [ ] Ensure `src/design/components/AccountDashboard/V2/` directory exists

### Task 2: Create Business.astro Layout [AC 10.11.1, AC 10.11.6]
- [ ] Create `V2/Business.astro`
- [ ] Add dashboard header with business context
- [ ] Create grid layout for modules
- [ ] Apply theme-aware styles using CSS variables

### Task 3: Create CashFlowChart Component [AC 10.11.2, AC 10.11.3]
- [ ] Create `V2/CashFlowChart.svelte`
- [ ] Define cash flow data interface
- [ ] Add mock cash flow data (12 weeks)
- [ ] Implement bar chart visualization using CSS
- [ ] Display inflow (green) and outflow (red) bars
- [ ] Add legend and net flow summary
- [ ] Style with theme variables

### Task 4: Create PendingInvoices Component [AC 10.11.4, AC 10.11.5]
- [ ] Create `V2/PendingInvoices.svelte`
- [ ] Define invoice interface
- [ ] Add mock invoice data
- [ ] Render invoice list with client, amount, aging
- [ ] Implement aging indicator logic (< 30, 30-60, > 60 days)
- [ ] Color-code aging badges (green/yellow/red)
- [ ] Add total outstanding summary
- [ ] Style with theme variables

### Task 5: Implement Interactive States
- [ ] Add hover states to invoice items
- [ ] Use theme variables for hover colors
- [ ] Add smooth transitions

### Task 6: Test Integration
- [ ] Verify components render in route handler
- [ ] Test responsive layout
- [ ] Verify dark theme consistency with Personal V2

## Dev Notes

### Simple CSS Bar Chart

Using CSS for the bar chart avoids external dependencies:

```css
.bar {
  height: calc(value / max * 100%);
  background: linear-gradient(180deg, color-bright, color);
}
```

For more complex charts, consider libraries like Chart.js or Recharts.

### Aging Indicator Logic

Invoices are color-coded based on days outstanding:
- **< 30 days**: Green (current, on time)
- **30-60 days**: Yellow (warning, approaching overdue)
- **> 60 days**: Red (overdue, urgent)

This matches standard accounts receivable practices.

### Business vs Personal Distinction

Key differences:
- **Personal**: Balance, transactions, savings, spending
- **Business**: Cash flow, invoices, metrics, payments
- **Shared**: Dark theme, layout structure, interaction patterns

## Dependencies

- **Blocked by**: Story 10.5 (Variant Resolution), Story 10.8 (Theme System)
- **Blocks**: None
- **Can parallel with**: Story 10.9-10.10 (V2 Personal), Story 10.12 (V2 Business Metrics)

## Definition of Done

- [ ] `V2/Business.astro` layout created
- [ ] `V2/CashFlowChart.svelte` displays cash flow with bar chart
- [ ] `V2/PendingInvoices.svelte` shows invoice list with aging
- [ ] Dark theme applied via CSS variables
- [ ] Cash flow chart shows inflow (green) and outflow (red)
- [ ] Net flow calculated and displayed
- [ ] Invoices show client, number, amount, days outstanding
- [ ] Aging indicators color-coded (green/yellow/red)
- [ ] Hover states implemented
- [ ] Mock data displays correctly
- [ ] Business context maintained (not personal banking terms)
- [ ] Components accessible from route handler
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/design/components/AccountDashboard/V2/Business.astro` - V2 Business layout
- `src/design/components/AccountDashboard/V2/CashFlowChart.svelte` - Cash flow module
- `src/design/components/AccountDashboard/V2/PendingInvoices.svelte` - Invoices module

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-16 | Story created | PM Agent |
