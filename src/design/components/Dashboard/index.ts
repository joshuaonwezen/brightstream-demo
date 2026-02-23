/**
 * Dashboard Components - Public API
 * Phase 2 Pass 2: Identity-first dashboard with ProfileCard
 */

// Main components
export { default as DashboardLayout } from './DashboardLayout.svelte';
export { default as DashboardContainer } from './DashboardContainer.svelte';
export { default as SectionCard } from './SectionCard.svelte';

// Configuration
export { getDashboardConfig, getQuickActions } from './config';
export type { DashboardConfig, ModuleConfig } from './types';

// Types
export type {
  Account,
  Transaction,
  QuickAction,
  Alert,
  Invoice,
  InvoicesSummary,
  ApprovalRequest,
  UserProfile,
  DashboardData,
  ModuleId,
  AccountType,
} from './types';
