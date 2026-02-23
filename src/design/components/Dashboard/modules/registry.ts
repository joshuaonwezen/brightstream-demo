/**
 * Module Registry
 * Maps module IDs to their configurations
 */

import type { ModuleId, ModuleConfig, AccountType } from '../types';

// ============================================
// Module Registry
// ============================================
export const moduleRegistry: Record<ModuleId, ModuleConfig> = {
  // Shared modules
  'quick-actions': {
    id: 'quick-actions',
    placement: 'left',
    priority: 1,
    accountTypes: ['personal', 'business'],
  },
  'accounts-summary': {
    id: 'accounts-summary',
    placement: 'left',
    priority: 2,
    accountTypes: ['personal', 'business'],
  },
  'recent-transactions': {
    id: 'recent-transactions',
    placement: 'left',
    priority: 5,
    accountTypes: ['personal', 'business'],
  },
  'alerts': {
    id: 'alerts',
    placement: 'right',
    priority: 10,
    accountTypes: ['personal', 'business'],
  },

  // Business-only modules
  'pending-approvals': {
    id: 'pending-approvals',
    placement: 'right',
    priority: 3,
    accountTypes: ['business'],
  },
  'invoices-overview': {
    id: 'invoices-overview',
    placement: 'left',
    priority: 4,
    accountTypes: ['business'],
  },

  // Personal-only modules (Pass 2)
  'spending-insights': {
    id: 'spending-insights',
    placement: 'right',
    priority: 4,
    accountTypes: ['personal'],
  },
  'upcoming-bills': {
    id: 'upcoming-bills',
    placement: 'right',
    priority: 5,
    accountTypes: ['personal'],
  },
  'cash-flow': {
    id: 'cash-flow',
    placement: 'right',
    priority: 4,
    accountTypes: ['business'],
  },
};

// ============================================
// Helper: Check if module is available for account type
// ============================================
export function isModuleAvailable(moduleId: ModuleId, accountType: AccountType): boolean {
  const config = moduleRegistry[moduleId];
  return config?.accountTypes.includes(accountType) ?? false;
}

// ============================================
// Helper: Get placement for module
// ============================================
export function getModulePlacement(moduleId: ModuleId): 'left' | 'right' {
  return moduleRegistry[moduleId]?.placement ?? 'left';
}
