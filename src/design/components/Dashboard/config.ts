/**
 * Dashboard Configuration
 * Defines module layouts for Personal and Business dashboards
 */

import type { DashboardConfig, ModuleId, AccountType } from './types';

// ============================================
// Personal Dashboard Configuration
// Simplified: Profile sidebar + Accounts, then transactions
// ============================================
export const personalDashboardConfig: DashboardConfig = {
  accountType: 'personal',
  hero: {
    sidebar: 'profile-card',
    main: 'accounts-summary',
  },
  content: ['recent-transactions'],
  // No rail for personal - clean and simple
};

// ============================================
// Business Dashboard Configuration
// Profile sidebar + Accounts, then invoices/transactions with rail
// ============================================
export const businessDashboardConfig: DashboardConfig = {
  accountType: 'business',
  hero: {
    sidebar: 'profile-card',
    main: 'accounts-summary',
  },
  content: ['recent-transactions'],
  rail: ['quick-actions', 'pending-approvals', 'alerts'],
};

// ============================================
// Config Getter
// ============================================
export function getDashboardConfig(accountType: AccountType): DashboardConfig {
  return accountType === 'business' ? businessDashboardConfig : personalDashboardConfig;
}

// ============================================
// Quick Actions Configuration
// ============================================
export const personalQuickActions = [
  { id: 'transfer', label: 'Transfer', icon: 'arrows-right-left' },
  { id: 'pay-bills', label: 'Pay Bills', icon: 'document-text' },
  { id: 'deposit', label: 'Deposit', icon: 'arrow-down-tray' },
  { id: 'statements', label: 'Statements', icon: 'document-chart-bar' },
];

export const businessQuickActions = [
  { id: 'transfer', label: 'Transfer', icon: 'arrows-right-left' },
  { id: 'pay-vendor', label: 'Pay Vendor', icon: 'building-office' },
  { id: 'deposit', label: 'Deposit', icon: 'arrow-down-tray' },
  { id: 'statements', label: 'Statements', icon: 'document-chart-bar' },
  { id: 'send-invoice', label: 'Send Invoice', icon: 'paper-airplane' },
];

export function getQuickActions(accountType: AccountType) {
  return accountType === 'business' ? businessQuickActions : personalQuickActions;
}
