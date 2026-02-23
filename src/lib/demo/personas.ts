/**
 * Demo Persona Data
 * Hardcoded, consistent user data for demo presentations
 *
 * Story 9.1: Create Demo Persona Data
 * FR38, FR40, FR43
 */

export interface DemoPersona {
  id: string;
  type: 'Personal' | 'Business';
  displayName: string;
  profile: {
    firstName: string;
    lastName: string;
    email: string;
    gender: 'M' | 'F';
    phone: string;
    avatarUrl: string;
    location: {
      street: string;
      city: string;
      state: string;
      zip: string;
      country: string;
    };
    dob: string; // YYYY-MM-DD format
    age: number;
    memberSince: string;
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
  accountNumber: string;
}

export interface DemoTransaction {
  id: string;
  date: string;
  merchant: string;
  category: string;
  amount: number;
  type: 'debit' | 'credit';
}

// Personal Banking Persona - Sarah Johnson
export const PERSONAL_PERSONA: DemoPersona = {
  id: 'personal',
  type: 'Personal',
  displayName: 'Personal Banking',
  profile: {
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'personal@brightstream.com',
    gender: 'F',
    phone: '(512) 555-0147',
    avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    location: {
      street: '742 Maple Avenue',
      city: 'Austin',
      state: 'Texas',
      zip: '78701',
      country: 'United States',
    },
    dob: '1988-06-15',
    age: 37,
    memberSince: '2019-03-15',
  },
  credentials: {
    username: 'personal@brightstream.com',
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
      balance: 24650.0,
      accountNumber: '****7834',
    },
    {
      id: 'acc-personal-credit',
      type: 'credit',
      name: 'Brightstream Rewards Card',
      balance: 1287.43,
      accountNumber: '****9012',
    },
  ],
  transactions: [
    {
      id: 'txn-p-001',
      date: '2026-01-05',
      merchant: 'Whole Foods Market',
      category: 'Groceries',
      amount: 127.84,
      type: 'debit',
    },
    {
      id: 'txn-p-002',
      date: '2026-01-04',
      merchant: 'Netflix',
      category: 'Entertainment',
      amount: 15.99,
      type: 'debit',
    },
    {
      id: 'txn-p-003',
      date: '2026-01-03',
      merchant: 'Shell Gas Station',
      category: 'Transportation',
      amount: 52.3,
      type: 'debit',
    },
    {
      id: 'txn-p-004',
      date: '2026-01-02',
      merchant: 'Direct Deposit - Payroll',
      category: 'Income',
      amount: 3250.0,
      type: 'credit',
    },
    {
      id: 'txn-p-005',
      date: '2025-12-30',
      merchant: 'Amazon',
      category: 'Shopping',
      amount: 89.99,
      type: 'debit',
    },
    {
      id: 'txn-p-006',
      date: '2025-12-28',
      merchant: 'Starbucks',
      category: 'Food & Drink',
      amount: 6.45,
      type: 'debit',
    },
    {
      id: 'txn-p-007',
      date: '2025-12-27',
      merchant: 'Target',
      category: 'Shopping',
      amount: 156.32,
      type: 'debit',
    },
    {
      id: 'txn-p-008',
      date: '2025-12-24',
      merchant: 'Uber',
      category: 'Transportation',
      amount: 24.5,
      type: 'debit',
    },
    {
      id: 'txn-p-009',
      date: '2025-12-22',
      merchant: 'Spotify',
      category: 'Entertainment',
      amount: 10.99,
      type: 'debit',
    },
    {
      id: 'txn-p-010',
      date: '2025-12-20',
      merchant: 'Chipotle',
      category: 'Food & Drink',
      amount: 14.25,
      type: 'debit',
    },
    {
      id: 'txn-p-011',
      date: '2025-12-18',
      merchant: 'Direct Deposit - Payroll',
      category: 'Income',
      amount: 3250.0,
      type: 'credit',
    },
    {
      id: 'txn-p-012',
      date: '2025-12-15',
      merchant: 'CVS Pharmacy',
      category: 'Health',
      amount: 32.47,
      type: 'debit',
    },
  ],
};

// Business Banking Persona - Michael Chen
export const BUSINESS_PERSONA: DemoPersona = {
  id: 'business',
  type: 'Business',
  displayName: 'Business Banking',
  profile: {
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'business@brightstream.com',
    gender: 'M',
    phone: '(415) 555-0198',
    avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    location: {
      street: '1200 Market Street',
      city: 'San Francisco',
      state: 'California',
      zip: '94102',
      country: 'United States',
    },
    dob: '1982-11-03',
    age: 43,
    memberSince: '2021-07-22',
  },
  credentials: {
    username: 'business@brightstream.com',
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
      balance: 125000.0,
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
    {
      id: 'txn-b-001',
      date: '2026-01-05',
      merchant: 'AWS Cloud Services',
      category: 'Technology',
      amount: 1247.83,
      type: 'debit',
    },
    {
      id: 'txn-b-002',
      date: '2026-01-04',
      merchant: 'Client Payment - Acme Corp',
      category: 'Income',
      amount: 15000.0,
      type: 'credit',
    },
    {
      id: 'txn-b-003',
      date: '2026-01-03',
      merchant: 'Office Depot',
      category: 'Office Supplies',
      amount: 234.56,
      type: 'debit',
    },
    {
      id: 'txn-b-004',
      date: '2026-01-02',
      merchant: 'Google Workspace',
      category: 'Software',
      amount: 144.0,
      type: 'debit',
    },
    {
      id: 'txn-b-005',
      date: '2025-12-30',
      merchant: 'WeWork',
      category: 'Office Space',
      amount: 850.0,
      type: 'debit',
    },
    {
      id: 'txn-b-006',
      date: '2025-12-28',
      merchant: 'LinkedIn Premium',
      category: 'Marketing',
      amount: 59.99,
      type: 'debit',
    },
    {
      id: 'txn-b-007',
      date: '2025-12-26',
      merchant: 'Client Payment - TechStart Inc',
      category: 'Income',
      amount: 8500.0,
      type: 'credit',
    },
    {
      id: 'txn-b-008',
      date: '2025-12-24',
      merchant: 'Zoom',
      category: 'Software',
      amount: 14.99,
      type: 'debit',
    },
    {
      id: 'txn-b-009',
      date: '2025-12-22',
      merchant: 'FedEx Shipping',
      category: 'Shipping',
      amount: 87.25,
      type: 'debit',
    },
    {
      id: 'txn-b-010',
      date: '2025-12-20',
      merchant: 'Adobe Creative Cloud',
      category: 'Software',
      amount: 54.99,
      type: 'debit',
    },
    {
      id: 'txn-b-011',
      date: '2025-12-18',
      merchant: 'Business Insurance Premium',
      category: 'Insurance',
      amount: 425.0,
      type: 'debit',
    },
    {
      id: 'txn-b-012',
      date: '2025-12-15',
      merchant: 'Transfer to Reserve',
      category: 'Transfer',
      amount: 5000.0,
      type: 'debit',
    },
  ],
};

// Persona lookup by type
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
 * For demo purposes, accepts any non-empty password if email matches a persona
 * Returns the matching persona or null
 */
export function validateCredentials(
  username: string,
  password: string
): DemoPersona | null {
  // Password just needs to be non-empty for demo convenience
  if (!password || password.trim() === '') {
    return null;
  }

  // Find persona by email/username
  for (const persona of Object.values(PERSONAS)) {
    if (persona.credentials.username === username) {
      return persona;
    }
  }
  return null;
}

/**
 * Get persona by email/username
 */
export function getPersonaByEmail(email: string): DemoPersona | null {
  for (const persona of Object.values(PERSONAS)) {
    if (persona.credentials.username === email) {
      return persona;
    }
  }
  return null;
}

/**
 * Get persona by account type (for signup flow)
 * Maps user-friendly account types to personas
 */
export function getPersonaByAccountType(
  accountType: 'personal' | 'business'
): DemoPersona {
  return PERSONAS[accountType];
}
