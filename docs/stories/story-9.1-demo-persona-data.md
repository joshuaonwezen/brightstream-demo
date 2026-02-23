---
id: story-9.1
epic: 9
title: Create Demo Persona Data
status: done
priority: critical
points: 3
assignee: ''
tags: [demo-controls, personas, hardcoded-data, mock-data]
created: 2026-01-06
updated: 2026-01-06
---

# Story 9.1: Create Demo Persona Data

## User Story

As a **developer**,
I want **predefined demo persona data files with complete profile, account, and transaction information**,
So that **the demo system has consistent, hardcoded data for both personas**.

## Requirements Covered

- **FR38**: System shall support two demo personas: Personal Banking customer and Business Banking customer
- **FR40**: Each demo persona shall have predefined username and password credentials
- **FR43**: Demo user data (profile, accounts, transactions) shall be hard-coded and consistent across demos

## Acceptance Criteria

### AC 9.1.1: Two Personas Defined

**Given** the demo system needs two personas
**When** I access the persona data module
**Then** two complete personas are defined: "Personal Banking" and "Business Banking"
**And** each persona has: unique ID, first name, last name, email, avatar URL, location, member since date

### AC 9.1.2: Bank Account Data

**Given** a demo persona exists
**When** I access their banking data
**Then** the persona has 3 bank accounts (checking, savings, credit card)
**And** each account has: account ID, account type, account name, balance, account number (masked)

### AC 9.1.3: Transaction History

**Given** a demo persona exists
**When** I access their transaction history
**Then** the persona has 10-15 realistic transactions
**And** each transaction has: ID, date, description, amount, category, merchant
**And** transactions span the last 30 days

### AC 9.1.4: Consistent Data Across Demos

**Given** the personas are hardcoded
**When** the demo is run multiple times
**Then** the data is identical each time (no random generation)

### AC 9.1.5: Credentials Available

**Given** a demo persona
**When** the presenter needs to log in
**Then** predefined credentials are available:
  - Personal: `personal@prismbank.demo` / `demo1234`
  - Business: `business@prismbank.demo` / `demo1234`

## Technical Notes

### Persona Data Module (src/lib/demo/personas.ts)

```typescript
/**
 * Demo Persona Data
 * Hardcoded, consistent user data for demo presentations
 */

export interface DemoPersona {
  id: string;
  type: 'personal' | 'business';
  displayName: string;
  profile: {
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl: string;
    location: {
      city: string;
      state: string;
    };
    memberSince: string; // ISO date string
  };
  credentials: {
    username: string;
    password: string;
  };
  accounts: DemoAccount[];
  transactions: DemoTransaction[];
}

export interface DemoAccount {
  id: string;
  type: 'checking' | 'savings' | 'credit';
  name: string;
  balance: number;
  accountNumber: string; // Masked: ****1234
}

export interface DemoTransaction {
  id: string;
  date: string; // ISO date string
  merchant: string;
  category: string;
  amount: number;
  type: 'debit' | 'credit';
}

// Personal Banking Persona
export const PERSONAL_PERSONA: DemoPersona = {
  id: 'persona-personal-001',
  type: 'personal',
  displayName: 'Personal Banking',
  profile: {
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'personal@prismbank.demo',
    avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    location: {
      city: 'Austin',
      state: 'Texas',
    },
    memberSince: '2019-03-15',
  },
  credentials: {
    username: 'personal@prismbank.demo',
    password: 'demo1234',
  },
  accounts: [
    {
      id: 'acc-personal-checking',
      type: 'checking',
      name: 'Primary Checking',
      balance: 8432.67,
      accountNumber: '****4521',
    },
    {
      id: 'acc-personal-savings',
      type: 'savings',
      name: 'High-Yield Savings',
      balance: 24650.00,
      accountNumber: '****7834',
    },
    {
      id: 'acc-personal-credit',
      type: 'credit',
      name: 'Prism Rewards Card',
      balance: 1287.43,
      accountNumber: '****9012',
    },
  ],
  transactions: [
    // 12 hardcoded transactions for Sarah
    { id: 'txn-p-001', date: '2026-01-05', merchant: 'Whole Foods Market', category: 'Groceries', amount: 127.84, type: 'debit' },
    { id: 'txn-p-002', date: '2026-01-04', merchant: 'Netflix', category: 'Entertainment', amount: 15.99, type: 'debit' },
    { id: 'txn-p-003', date: '2026-01-03', merchant: 'Shell Gas Station', category: 'Transportation', amount: 52.30, type: 'debit' },
    { id: 'txn-p-004', date: '2026-01-02', merchant: 'Direct Deposit - Payroll', category: 'Income', amount: 3250.00, type: 'credit' },
    { id: 'txn-p-005', date: '2025-12-30', merchant: 'Amazon', category: 'Shopping', amount: 89.99, type: 'debit' },
    { id: 'txn-p-006', date: '2025-12-28', merchant: 'Starbucks', category: 'Food & Drink', amount: 6.45, type: 'debit' },
    { id: 'txn-p-007', date: '2025-12-27', merchant: 'Target', category: 'Shopping', amount: 156.32, type: 'debit' },
    { id: 'txn-p-008', date: '2025-12-24', merchant: 'Uber', category: 'Transportation', amount: 24.50, type: 'debit' },
    { id: 'txn-p-009', date: '2025-12-22', merchant: 'Spotify', category: 'Entertainment', amount: 10.99, type: 'debit' },
    { id: 'txn-p-010', date: '2025-12-20', merchant: 'Chipotle', category: 'Food & Drink', amount: 14.25, type: 'debit' },
    { id: 'txn-p-011', date: '2025-12-18', merchant: 'Direct Deposit - Payroll', category: 'Income', amount: 3250.00, type: 'credit' },
    { id: 'txn-p-012', date: '2025-12-15', merchant: 'CVS Pharmacy', category: 'Health', amount: 32.47, type: 'debit' },
  ],
};

// Business Banking Persona
export const BUSINESS_PERSONA: DemoPersona = {
  id: 'persona-business-001',
  type: 'business',
  displayName: 'Business Banking',
  profile: {
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'business@prismbank.demo',
    avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    location: {
      city: 'San Francisco',
      state: 'California',
    },
    memberSince: '2021-07-22',
  },
  credentials: {
    username: 'business@prismbank.demo',
    password: 'demo1234',
  },
  accounts: [
    {
      id: 'acc-business-checking',
      type: 'checking',
      name: 'Business Operating',
      balance: 47832.15,
      accountNumber: '****6789',
    },
    {
      id: 'acc-business-savings',
      type: 'savings',
      name: 'Business Reserve',
      balance: 125000.00,
      accountNumber: '****3456',
    },
    {
      id: 'acc-business-credit',
      type: 'credit',
      name: 'Business Platinum Card',
      balance: 4521.87,
      accountNumber: '****2109',
    },
  ],
  transactions: [
    // 12 hardcoded transactions for Michael's business
    { id: 'txn-b-001', date: '2026-01-05', merchant: 'AWS Cloud Services', category: 'Technology', amount: 1247.83, type: 'debit' },
    { id: 'txn-b-002', date: '2026-01-04', merchant: 'Client Payment - Acme Corp', category: 'Income', amount: 15000.00, type: 'credit' },
    { id: 'txn-b-003', date: '2026-01-03', merchant: 'Office Depot', category: 'Office Supplies', amount: 234.56, type: 'debit' },
    { id: 'txn-b-004', date: '2026-01-02', merchant: 'Google Workspace', category: 'Software', amount: 144.00, type: 'debit' },
    { id: 'txn-b-005', date: '2025-12-30', merchant: 'WeWork', category: 'Office Space', amount: 850.00, type: 'debit' },
    { id: 'txn-b-006', date: '2025-12-28', merchant: 'LinkedIn Premium', category: 'Marketing', amount: 59.99, type: 'debit' },
    { id: 'txn-b-007', date: '2025-12-26', merchant: 'Client Payment - TechStart Inc', category: 'Income', amount: 8500.00, type: 'credit' },
    { id: 'txn-b-008', date: '2025-12-24', merchant: 'Zoom', category: 'Software', amount: 14.99, type: 'debit' },
    { id: 'txn-b-009', date: '2025-12-22', merchant: 'FedEx Shipping', category: 'Shipping', amount: 87.25, type: 'debit' },
    { id: 'txn-b-010', date: '2025-12-20', merchant: 'Adobe Creative Cloud', category: 'Software', amount: 54.99, type: 'debit' },
    { id: 'txn-b-011', date: '2025-12-18', merchant: 'Business Insurance Premium', category: 'Insurance', amount: 425.00, type: 'debit' },
    { id: 'txn-b-012', date: '2025-12-15', merchant: 'Transfer to Reserve', category: 'Transfer', amount: 5000.00, type: 'debit' },
  ],
};

// Persona lookup
export const PERSONAS: Record<string, DemoPersona> = {
  personal: PERSONAL_PERSONA,
  business: BUSINESS_PERSONA,
};

/**
 * Get persona by ID or type
 */
export function getPersona(idOrType: string): DemoPersona | null {
  return PERSONAS[idOrType] || null;
}

/**
 * Get all available personas
 */
export function getAllPersonas(): DemoPersona[] {
  return Object.values(PERSONAS);
}

/**
 * Validate credentials against personas
 */
export function validateCredentials(username: string, password: string): DemoPersona | null {
  for (const persona of Object.values(PERSONAS)) {
    if (persona.credentials.username === username && persona.credentials.password === password) {
      return persona;
    }
  }
  return null;
}
```

### TypeScript Interfaces

Create clean interfaces that can be reused across the demo system:

- `DemoPersona` - Complete persona with profile, accounts, transactions
- `DemoAccount` - Bank account with type, balance, masked number
- `DemoTransaction` - Individual transaction with merchant, category, amount

### Persona Characteristics

**Personal Banking (Sarah Johnson):**
- Individual customer focus
- Moderate account balances
- Consumer-focused transactions (groceries, entertainment, transportation)
- Bi-weekly payroll deposits

**Business Banking (Michael Chen):**
- Small business owner focus
- Higher account balances
- Business-focused transactions (cloud services, software, office space)
- Client payment income

## Dependencies

- **Blocked by**: None (foundational data module)
- **Blocks**: Story 9.3 (Reset needs persona data), Story 9.4 (ODP needs persona IDs), Story 9.5 (Login needs credentials)
- **Can parallel with**: Story 9.2 (Demo Controls UI)

## Definition of Done

- [ ] `src/lib/demo/personas.ts` created with all interfaces and data
- [ ] Two complete personas defined: Personal Banking (Sarah) and Business Banking (Michael)
- [ ] Each persona has profile with firstName, lastName, email, avatar, location, memberSince
- [ ] Each persona has 3 accounts (checking, savings, credit) with realistic balances
- [ ] Each persona has 12 hardcoded transactions spanning 30 days
- [ ] Credentials defined: `personal@prismbank.demo` and `business@prismbank.demo` with `demo1234`
- [ ] `getPersona()` function returns persona by ID
- [ ] `getAllPersonas()` returns array of all personas
- [ ] `validateCredentials()` returns matching persona or null
- [ ] Data is identical on every page load (no randomization)
