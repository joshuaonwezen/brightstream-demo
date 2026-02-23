/**
 * Mock Data for Dashboard Modules
 * Provides sample data for alerts, invoices, and approvals
 */

import type { Alert, Invoice, InvoicesSummary, ApprovalRequest, UserProfile } from './types';

// ============================================
// Business Profile Extension
// ============================================
export function getBusinessProfile(): Partial<UserProfile> {
  return {
    companyName: 'Brightstream Ventures LLC',
    role: 'Account Administrator',
  };
}

// ============================================
// Mock Alerts (shared)
// ============================================
export const mockAlerts: Alert[] = [
  {
    id: 'alert-1',
    type: 'info',
    title: 'New Statement Available',
    message: 'Your January statement is ready to view.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    isRead: false,
    actionLabel: 'View Statement',
    actionHref: '/statements',
    dismissible: true,
    category: 'account',
  },
  {
    id: 'alert-2',
    type: 'warning',
    title: 'Low Balance Alert',
    message: 'Your checking account balance is below $500.',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    isRead: false,
    actionLabel: 'Transfer Funds',
    actionHref: '/transfer',
    dismissible: true,
    category: 'account',
  },
  {
    id: 'alert-3',
    type: 'success',
    title: 'Direct Deposit Received',
    message: 'Your payroll deposit of $3,245.00 has been credited.',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    isRead: true,
    dismissible: true,
    category: 'payment',
  },
];

// ============================================
// Mock Business Alerts (business-specific)
// ============================================
export const mockBusinessAlerts: Alert[] = [
  {
    id: 'balert-1',
    type: 'warning',
    title: 'Approval Required',
    message: '3 payment requests are awaiting your approval.',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
    isRead: false,
    actionLabel: 'Review Now',
    actionHref: '/approvals',
    dismissible: false,
    category: 'approval',
  },
  {
    id: 'balert-2',
    type: 'error',
    title: 'Overdue Invoice',
    message: 'Invoice #1042 from Acme Corp is 5 days overdue.',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    isRead: false,
    actionLabel: 'Send Reminder',
    actionHref: '/invoices/1042',
    dismissible: true,
    category: 'payment',
  },
  ...mockAlerts.slice(0, 1),
];

// ============================================
// Mock Invoices (business only)
// ============================================
export const mockInvoices: Invoice[] = [
  {
    id: 'inv-1',
    number: '1045',
    customerName: 'TechStart Inc.',
    amount: 4500,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    issuedDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    status: 'sent',
  },
  {
    id: 'inv-2',
    number: '1044',
    customerName: 'Digital Agency Co.',
    amount: 8750,
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    issuedDate: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
    status: 'viewed',
  },
  {
    id: 'inv-3',
    number: '1042',
    customerName: 'Acme Corp',
    amount: 2300,
    dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago (overdue)
    issuedDate: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000),
    status: 'overdue',
  },
  {
    id: 'inv-4',
    number: '1041',
    customerName: 'Smith Consulting',
    amount: 1200,
    dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    issuedDate: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000),
    status: 'paid',
    paidAmount: 1200,
  },
  {
    id: 'inv-5',
    number: '1043',
    customerName: 'Green Solutions LLC',
    amount: 3200,
    dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    issuedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    status: 'partial',
    paidAmount: 1600,
  },
];

export const mockInvoicesSummary: InvoicesSummary = {
  outstanding: 18750,
  overdueCount: 1,
  paidThisMonth: 4400,
};

// ============================================
// Mock Approval Requests (business only)
// ============================================
export const mockApprovals: ApprovalRequest[] = [
  {
    id: 'apr-1',
    type: 'payment',
    title: 'Vendor Payment - Office Supplies',
    amount: 1250.00,
    requestedBy: {
      id: 'user-2',
      name: 'Sarah Chen',
    },
    requestedDate: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    status: 'pending',
    urgency: 'urgent',
    description: 'Monthly office supplies order from Staples',
  },
  {
    id: 'apr-2',
    type: 'transfer',
    title: 'Wire Transfer - International',
    amount: 15000.00,
    requestedBy: {
      id: 'user-3',
      name: 'Michael Ross',
    },
    requestedDate: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    status: 'pending',
    urgency: 'normal',
    description: 'Supplier payment to overseas vendor',
  },
  {
    id: 'apr-3',
    type: 'expense',
    title: 'Travel Reimbursement',
    amount: 842.50,
    requestedBy: {
      id: 'user-4',
      name: 'Emily Johnson',
    },
    requestedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    status: 'pending',
    urgency: 'normal',
    description: 'Client meeting travel expenses',
  },
  {
    id: 'apr-4',
    type: 'card_request',
    title: 'New Corporate Card',
    requestedBy: {
      id: 'user-5',
      name: 'David Kim',
    },
    requestedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    status: 'pending',
    urgency: 'normal',
    description: 'New hire requesting corporate card',
  },
];
