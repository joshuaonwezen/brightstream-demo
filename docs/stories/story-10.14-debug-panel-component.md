---
id: story-10.14
epic: 10
title: Debug Panel Component
status: ready
priority: medium
points: 3
assignee: unassigned
tags: [debug, ui, component, observability]
created: 2026-01-16
dependencies: [story-10.13]
blocks: []
---

# Story 10.14: Debug Panel Component

## User Story

As a **developer**,
I want **a visual debug panel showing FX status**,
So that **I can verify variant assignment without console**.

## Requirements Covered

- **FR-4.1**: FX debug panel shall display current variant assignment (dev mode)
- **FR-4.2**: System shall log variant decisions for debugging
- Architecture Decision: Visual debug UI for development and QA

## Acceptance Criteria

### AC 10.14.1: Panel Visibility (Dev Mode Only)

**Given** `OPTIMIZELY_DEV_MODE=true` and user is on My Account page
**When** the page renders
**Then** a debug panel appears in the bottom-right corner
**And** the panel is fixed positioned (stays visible on scroll)
**And** the panel has high z-index (appears above content)

**Given** `OPTIMIZELY_DEV_MODE` is NOT set or is `false`
**When** the page renders
**Then** no debug panel is displayed
**And** no debug panel DOM elements exist

### AC 10.14.2: Panel Content

**Given** the debug panel is visible
**When** viewing the panel
**Then** the following information is displayed:
  - SDK Status (initialized, disabled, error)
  - User ID (truncated with copy button)
  - Current Flag Key
  - Current Variant (control, variant_v2, or fallback)
  - Decision Enabled (true/false)
  - Rule Key (if applicable)
  - Performance (resolution time in ms)
  - Decision Reasons (array of strings)

### AC 10.14.3: Collapse/Expand Functionality

**Given** the debug panel is visible
**When** I click the collapse button
**Then** the panel minimizes to a small badge showing just the variant name
**And** the collapsed state persists in localStorage
**And** the badge remains clickable to expand

**Given** the debug panel is collapsed
**When** I click the badge
**Then** the panel expands to show full details
**And** the expanded state persists in localStorage

### AC 10.14.4: Copy User ID

**Given** the debug panel is visible
**When** I click the copy button next to the User ID
**Then** the full user ID is copied to clipboard
**And** visual feedback confirms the copy (button text changes briefly)

### AC 10.14.5: Visual Design

**Given** the debug panel is visible
**When** viewing the panel
**Then** the design includes:
  - Dark background with semi-transparent backdrop
  - Light text for readability
  - Monospace font for IDs and technical values
  - Color-coded status indicators (green=success, yellow=warning, red=error)
  - Subtle shadow for depth
  - Smooth transitions for collapse/expand

### AC 10.14.6: Error State Display

**Given** the SDK fails to initialize or variant resolution fails
**When** the debug panel renders
**Then** the panel shows:
  - SDK Status: "Error" in red
  - Error message (if available)
  - Fallback variant indication
  - Helpful troubleshooting hints

## Technical Notes

### Debug Panel Component (src/components/debug/FXDebugPanel.astro)

```astro
---
/**
 * FX Debug Panel
 * Displays Optimizely FX decision details for development/QA
 * Only renders when OPTIMIZELY_DEV_MODE=true
 */
import type { VariantDecision } from '../../optimizely/types';

interface Props {
  decision: VariantDecision;
  flagKey: string;
  accountType: string;
  resolutionTimeMs?: number;
}

const { decision, flagKey, accountType, resolutionTimeMs } = Astro.props;

// Don't render in production
const isDevMode = import.meta.env.OPTIMIZELY_DEV_MODE === 'true';
if (!isDevMode) {
  return null;
}

// Truncate user ID for display
const truncatedUserId = decision.userId
  ? `${decision.userId.slice(0, 8)}...${decision.userId.slice(-4)}`
  : 'N/A';

// Determine SDK status
const sdkStatus = decision.enabled ? 'Initialized' : 'Fallback';
const statusColor = decision.enabled ? 'success' : 'warning';

// Format variant display
const variantDisplay = decision.variationKey || 'control';
---

<div id="fx-debug-panel" class="fx-debug-panel" data-collapsed="false">
  <div class="panel-header">
    <span class="panel-title">FX Debug</span>
    <button
      class="collapse-btn"
      onclick="toggleDebugPanel()"
      aria-label="Collapse debug panel"
    >
      <span class="collapse-icon">−</span>
    </button>
  </div>

  <div class="panel-content">
    <div class="debug-item">
      <span class="debug-label">SDK Status:</span>
      <span class={`debug-value status-${statusColor}`}>{sdkStatus}</span>
    </div>

    <div class="debug-item">
      <span class="debug-label">User ID:</span>
      <div class="user-id-row">
        <code class="debug-value mono">{truncatedUserId}</code>
        <button
          class="copy-btn"
          onclick={`copyUserId('${decision.userId}')`}
          aria-label="Copy user ID"
        >
          <span class="copy-text">Copy</span>
        </button>
      </div>
    </div>

    <div class="debug-item">
      <span class="debug-label">Flag Key:</span>
      <code class="debug-value mono">{flagKey}</code>
    </div>

    <div class="debug-item">
      <span class="debug-label">Variant:</span>
      <span class="debug-value variant">{variantDisplay}</span>
    </div>

    <div class="debug-item">
      <span class="debug-label">Enabled:</span>
      <span class="debug-value">{decision.enabled ? 'true' : 'false'}</span>
    </div>

    {decision.ruleKey && (
      <div class="debug-item">
        <span class="debug-label">Rule:</span>
        <code class="debug-value mono">{decision.ruleKey}</code>
      </div>
    )}

    {resolutionTimeMs && (
      <div class="debug-item">
        <span class="debug-label">Resolution:</span>
        <span class="debug-value">{resolutionTimeMs.toFixed(2)}ms</span>
      </div>
    )}

    <div class="debug-item">
      <span class="debug-label">Account Type:</span>
      <span class="debug-value">{accountType}</span>
    </div>

    {decision.reasons && decision.reasons.length > 0 && (
      <div class="debug-item reasons">
        <span class="debug-label">Reasons:</span>
        <ul class="reasons-list">
          {decision.reasons.map((reason) => (
            <li class="reason-item">{reason}</li>
          ))}
        </ul>
      </div>
    )}
  </div>

  <div class="panel-badge">
    <span class="badge-text">{variantDisplay}</span>
  </div>
</div>

<script>
  // Toggle panel collapse state
  function toggleDebugPanel() {
    const panel = document.getElementById('fx-debug-panel');
    if (!panel) return;

    const isCollapsed = panel.dataset.collapsed === 'true';
    panel.dataset.collapsed = isCollapsed ? 'false' : 'true';

    // Persist state
    localStorage.setItem('fx_debug_panel_collapsed', isCollapsed ? 'false' : 'true');
  }

  // Copy user ID to clipboard
  async function copyUserId(userId: string) {
    try {
      await navigator.clipboard.writeText(userId);
      const btn = event?.target as HTMLElement;
      const copyText = btn.querySelector('.copy-text') as HTMLElement;
      if (copyText) {
        const originalText = copyText.textContent;
        copyText.textContent = 'Copied!';
        setTimeout(() => {
          copyText.textContent = originalText;
        }, 1500);
      }
    } catch (error) {
      console.error('Failed to copy user ID:', error);
    }
  }

  // Restore collapsed state from localStorage
  function restoreDebugPanelState() {
    const panel = document.getElementById('fx-debug-panel');
    if (!panel) return;

    const savedState = localStorage.getItem('fx_debug_panel_collapsed');
    if (savedState === 'true') {
      panel.dataset.collapsed = 'true';
    }
  }

  // Make functions globally accessible
  (window as any).toggleDebugPanel = toggleDebugPanel;
  (window as any).copyUserId = copyUserId;

  // Restore state on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', restoreDebugPanelState);
  } else {
    restoreDebugPanelState();
  }
</script>

<style>
  .fx-debug-panel {
    position: fixed;
    bottom: 1rem;
    right: 1rem;
    background-color: rgba(26, 26, 46, 0.95);
    color: #eaeaea;
    border-radius: 0.5rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    font-size: 0.75rem;
    z-index: 9999;
    min-width: 280px;
    max-width: 320px;
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 300ms ease;
  }

  .fx-debug-panel[data-collapsed='true'] {
    min-width: auto;
    max-width: auto;
  }

  .fx-debug-panel[data-collapsed='true'] .panel-content {
    display: none;
  }

  .fx-debug-panel[data-collapsed='true'] .panel-header {
    display: none;
  }

  .fx-debug-panel[data-collapsed='true'] .panel-badge {
    display: block;
  }

  .fx-debug-panel[data-collapsed='false'] .panel-badge {
    display: none;
  }

  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 1rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .panel-title {
    font-weight: 700;
    font-size: 0.875rem;
    color: #00d9ff;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .collapse-btn {
    background: none;
    border: none;
    color: #eaeaea;
    font-size: 1.25rem;
    cursor: pointer;
    padding: 0;
    width: 1.5rem;
    height: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.25rem;
    transition: background-color 200ms ease;
  }

  .collapse-btn:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  .panel-content {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .debug-item {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .debug-item.reasons {
    gap: 0.5rem;
  }

  .debug-label {
    color: #a0a0a0;
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 600;
  }

  .debug-value {
    color: #eaeaea;
    font-weight: 500;
  }

  .debug-value.mono {
    font-family: 'Courier New', monospace;
    font-size: 0.7rem;
    background-color: rgba(255, 255, 255, 0.05);
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
  }

  .debug-value.variant {
    font-weight: 700;
    color: #00d9ff;
    font-size: 0.875rem;
  }

  .debug-value.status-success {
    color: #34d399;
  }

  .debug-value.status-warning {
    color: #fbbf24;
  }

  .debug-value.status-error {
    color: #f87171;
  }

  .user-id-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .copy-btn {
    background-color: rgba(0, 217, 255, 0.15);
    border: 1px solid #00d9ff;
    color: #00d9ff;
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
    font-size: 0.625rem;
    cursor: pointer;
    transition: all 200ms ease;
    white-space: nowrap;
  }

  .copy-btn:hover {
    background-color: #00d9ff;
    color: #1a1a2e;
  }

  .reasons-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .reason-item {
    color: #a0a0a0;
    font-size: 0.7rem;
    padding-left: 0.75rem;
    position: relative;
  }

  .reason-item::before {
    content: '•';
    position: absolute;
    left: 0;
    color: #00d9ff;
  }

  .panel-badge {
    padding: 0.5rem 1rem;
    cursor: pointer;
    background-color: rgba(0, 217, 255, 0.15);
    border: 1px solid #00d9ff;
    border-radius: 0.5rem;
    transition: all 200ms ease;
  }

  .panel-badge:hover {
    background-color: rgba(0, 217, 255, 0.25);
  }

  .badge-text {
    font-weight: 700;
    color: #00d9ff;
    font-size: 0.75rem;
    text-transform: uppercase;
  }
</style>
```

### Integration with Route Handler (src/pages/my-account/[type].astro)

```astro
---
import FXDebugPanel from '../../components/debug/FXDebugPanel.astro';

// ... existing variant resolution code ...

const startTime = performance.now();
const decision = await resolveVariant(Astro, FLAG_KEY, accountType);
const resolutionTimeMs = performance.now() - startTime;

const isV2 = decision.enabled && decision.variationKey === 'variant_v2';
const theme = isV2 ? 'dark' : 'light';
---

<Layout title="My Account">
  <div class={`theme-${theme}`}>
    <!-- Page content... -->
  </div>

  <!-- Debug panel (only renders in dev mode) -->
  <FXDebugPanel
    decision={decision}
    flagKey={FLAG_KEY}
    accountType={accountType}
    resolutionTimeMs={resolutionTimeMs}
  />
</Layout>
```

### localStorage State Management

The panel uses localStorage to persist the collapsed/expanded state:

```typescript
// Save state
localStorage.setItem('fx_debug_panel_collapsed', 'true');

// Restore state on page load
const savedState = localStorage.getItem('fx_debug_panel_collapsed');
if (savedState === 'true') {
  panel.dataset.collapsed = 'true';
}
```

This ensures the panel stays collapsed/expanded across page navigations.

## Tasks/Subtasks

### Task 1: Create Debug Panel Component [AC 10.14.1, AC 10.14.2]
- [ ] Create `src/components/debug/FXDebugPanel.astro`
- [ ] Add dev mode check (early return if not dev)
- [ ] Display SDK status, user ID, flag key, variant
- [ ] Display decision details (enabled, rule, reasons)
- [ ] Display performance timing
- [ ] Style with dark theme

### Task 2: Implement Collapse/Expand [AC 10.14.3]
- [ ] Add collapse button to header
- [ ] Create minimized badge view
- [ ] Implement `toggleDebugPanel()` function
- [ ] Add data-collapsed attribute toggle
- [ ] Save state to localStorage
- [ ] Restore state on page load
- [ ] Add smooth transitions

### Task 3: Implement Copy User ID [AC 10.14.4]
- [ ] Add copy button next to user ID
- [ ] Implement `copyUserId()` function using Clipboard API
- [ ] Add visual feedback (button text change)
- [ ] Handle copy errors gracefully

### Task 4: Style Panel [AC 10.14.5]
- [ ] Apply dark semi-transparent background
- [ ] Use monospace font for IDs and technical values
- [ ] Add color-coded status (green/yellow/red)
- [ ] Add shadow and border for depth
- [ ] Ensure fixed positioning in bottom-right corner
- [ ] Make panel responsive (stack on mobile)

### Task 5: Handle Error States [AC 10.14.6]
- [ ] Display error status in red
- [ ] Show error message if available
- [ ] Indicate fallback variant
- [ ] Add troubleshooting hints

### Task 6: Integrate with Route Handler
- [ ] Import FXDebugPanel in `[type].astro`
- [ ] Pass decision, flagKey, accountType, resolutionTimeMs
- [ ] Measure resolution time before passing
- [ ] Ensure panel only renders in dev mode

## Dev Notes

### Why Astro Component?

Using `.astro` instead of `.svelte` for the debug panel:
- **Server-rendered**: Decision data is already available server-side
- **No hydration needed**: Simple show/hide with vanilla JS
- **Smaller bundle**: No Svelte runtime for this component
- **Direct access to env vars**: Can check `import.meta.env.OPTIMIZELY_DEV_MODE`

### Clipboard API

The Clipboard API requires HTTPS or localhost:

```typescript
await navigator.clipboard.writeText(text);
```

This works in development (localhost) and production (HTTPS).

### Collapsed State Persistence

The collapsed state is stored in localStorage, not in a cookie, because:
- It's a UI preference, not a server-side concern
- Doesn't need to persist across devices
- Doesn't need to be sent with requests

### Z-Index Considerations

The panel uses `z-index: 9999` to appear above most content. Ensure this doesn't conflict with:
- Modals (typically 10000+)
- Navigation dropdowns
- Other fixed UI elements

## Dependencies

- **Blocked by**: Story 10.13 (Debug Logging - provides decision data structure)
- **Blocks**: None
- **Can parallel with**: Testing stories (10.16-10.18)

## Definition of Done

- [ ] `src/components/debug/FXDebugPanel.astro` created
- [ ] Panel only renders when `OPTIMIZELY_DEV_MODE=true`
- [ ] Panel appears in bottom-right corner (fixed position)
- [ ] Displays SDK status, user ID, flag key, variant
- [ ] Displays decision details (enabled, rule, reasons)
- [ ] Displays resolution performance timing
- [ ] Collapse/expand functionality works
- [ ] Collapsed state persists in localStorage
- [ ] Copy user ID button works with visual feedback
- [ ] Dark theme styling applied
- [ ] Status color-coded (green/yellow/red)
- [ ] Monospace font for IDs and technical values
- [ ] Smooth transitions for collapse/expand
- [ ] Error states displayed appropriately
- [ ] Integrated with route handler
- [ ] No panel visible in production (dev mode off)
- [ ] No TypeScript errors
- [ ] Build passes

---

## File List

- `src/components/debug/FXDebugPanel.astro` - New debug panel component
- `src/pages/my-account/[type].astro` - Updated to include debug panel

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-16 | Story created | PM Agent |
