/**
 * Dashboard Type Definitions
 * Phase 2 Pass 1 - Config-driven dashboard system
 */

// ============================================
// Account Types (extends existing MockAccount)
// ============================================
export interface Account {
  id: string;
  type: 'checking' | 'savings' | 'credit' | 'line' | 'investment';
  name: string;
  balance: number;
  availableBalance?: number;
  accountNumber: string;
  isPrimary?: boolean;
  creditLimit?: number;
  interestRate?: number;
}

// ============================================
// Transaction Types (extends existing MockTransaction)
// ============================================
export interface Transaction {
  id: string;
  date: Date | string;
  merchant: string;
  category: string;
  amount: number;
  type: 'debit' | 'credit';
  status?: 'pending' | 'posted' | 'failed';
  accountId?: string;
}

// ============================================
// Quick Action Types
// ============================================
export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  href?: string;
  onClick?: () => void;
  badge?: string;
  disabled?: boolean;
}

// ============================================
// Alert Types
// ============================================
export interface Alert {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date | string;
  isRead: boolean;
  actionLabel?: string;
  actionHref?: string;
  dismissible: boolean;
  category?: 'security' | 'account' | 'payment' | 'approval' | 'promo';
}

// ============================================
// Business: Invoice Types
// ============================================
export interface Invoice {
  id: string;
  number: string;
  customerName: string;
  amount: number;
  dueDate: Date | string;
  issuedDate?: Date | string;
  status: 'draft' | 'sent' | 'viewed' | 'partial' | 'paid' | 'overdue';
  paidAmount?: number;
}

export interface InvoicesSummary {
  outstanding: number;
  overdueCount: number;
  paidThisMonth: number;
}

// ============================================
// Business: Approval Types
// ============================================
export interface ApprovalRequest {
  id: string;
  type: 'payment' | 'transfer' | 'vendor' | 'expense' | 'card_request';
  title: string;
  amount?: number;
  requestedBy: {
    id: string;
    name: string;
    avatar?: string;
  };
  requestedDate: Date | string;
  status: 'pending' | 'approved' | 'rejected';
  urgency: 'normal' | 'urgent';
  description?: string;
}

// ============================================
// Profile Types (Pass 2)
// ============================================
export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
  location?: {
    city: string;
    state: string;
  };
  memberSince?: string;
  // Business-specific
  companyName?: string;
  role?: string;
}

// ============================================
// Dashboard Data Container
// ============================================
export interface DashboardData {
  // User profile (extended in Pass 2)
  profile?: UserProfile;

  // Shared modules
  accounts: Account[];
  transactions: Transaction[];
  alerts: Alert[];

  // Business-only
  invoices?: Invoice[];
  invoicesSummary?: InvoicesSummary;
  approvals?: ApprovalRequest[];
}

// ============================================
// Module Configuration
// ============================================
export type ModuleId =
  // Shared
  | 'profile-card'
  | 'quick-actions'
  | 'accounts-summary'
  | 'recent-transactions'
  | 'alerts'
  // Business
  | 'pending-approvals'
  | 'invoices-overview'
  // Personal (Pass 2)
  | 'spending-insights'
  | 'upcoming-bills'
  | 'cash-flow';

export type AccountType = 'personal' | 'business';

export interface ModuleConfig {
  id: ModuleId;
  placement: 'left' | 'right';
  priority: number;
  accountTypes: AccountType[];
}

export interface DashboardConfig {
  accountType: AccountType;
  // Hero row: sidebar (profile) + main (accounts) side by side
  hero: {
    sidebar: ModuleId;
    main: ModuleId;
  };
  // Full-width content sections below hero
  content: ModuleId[];
  // Optional right rail (business only)
  rail?: ModuleId[];
}
