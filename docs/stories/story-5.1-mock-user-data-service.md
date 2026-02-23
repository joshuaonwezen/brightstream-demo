---
id: story-5.1
epic: 5
title: Mock User Data Service
status: done
priority: critical
points: 3
assignee: ''
tags: [my-account, mock-data, randomuser, localStorage, authentication]
created: 2025-12-11
updated: 2025-12-15
---

# Story 5.1: Mock User Data Service

## User Story

As a **demo presenter**,
I want **realistic user data generated from randomuser.me**,
So that **the authentication flow and dashboard feel like a real banking experience**.

## Requirements Covered

- **FR24**: My Account fetches random user from randomuser.me API
- **FR25**: User data persists in localStorage for session
- **FR31**: Login modal pre-populated with credentials from randomuser.me

## Acceptance Criteria

### AC 5.1.1: Login Modal User Fetch

**Given** the Login modal is triggered
**When** new credentials are needed
**Then** a random user is fetched from `https://randomuser.me/api/`

### AC 5.1.2: User Data Structure

**Given** a fetched random user
**When** the data is parsed
**Then** the user data includes:
  - First name and last name
  - Email address
  - Username (login.username from API)
  - Photo URL (large size)
  - City and state location

### AC 5.1.3: Credentials Generation

**Given** a fetched random user
**When** credentials are generated
**Then** the following are available:
  - Username from randomuser.me (login.username)
  - Mock password (masked with bullets in UI, 8-12 characters)

### AC 5.1.4: Account Generation

**Given** a new random user
**When** mock data is generated
**Then** mock account data is created:
  - Checking account with balance between $1,000-$15,000
  - Savings account with balance between $5,000-$50,000
  - Credit card with balance between $100-$3,000

### AC 5.1.5: Transaction Generation

**Given** a new random user
**When** mock data is generated
**Then** 10-15 mock transactions are created

### AC 5.1.6: Transaction Properties

**Given** generated transactions
**When** they are created
**Then** each transaction has:
  - Unique ID
  - Date within the past 30 days
  - Merchant name from realistic list
  - Amount between $5 and $500
  - Type (debit or credit, ~85% debits)

### AC 5.1.7: Realistic Merchants

**Given** generated transactions
**When** merchant names are assigned
**Then** they come from a realistic list:
  - Amazon, Starbucks, Shell, Whole Foods, Netflix
  - Uber, Target, Costco, Apple, Spotify, etc.

### AC 5.1.8: Transaction Sorting

**Given** generated transactions
**When** they are returned
**Then** transactions are sorted by date (most recent first)

### AC 5.1.9: localStorage Persistence

**Given** user data is generated
**When** it is stored
**Then** all data is saved to localStorage under key `prism-bank-user`

### AC 5.1.10: Returning Visitor

**Given** a returning visitor (localStorage has `prism-bank-user`)
**When** any page loads
**Then** existing user data is loaded from localStorage
**And** no API call is made to randomuser.me
**And** the header shows logged-in state

### AC 5.1.11: Check Auth State

**Given** any page in the application
**When** it needs to check authentication state
**Then** `isAuthenticated()` returns true if localStorage has user data
**And** `getCurrentUser()` returns the user data or null

## Technical Notes

### User Service (src/lib/mock/user.ts)

```typescript
/**
 * Mock User Data Service
 * Generates and persists realistic banking user data
 */

export interface MockUser {
  name: {
    first: string;
    last: string;
  };
  email: string;
  username: string;
  picture: {
    large: string;
  };
  location: {
    city: string;
    state: string;
  };
}

export interface MockAccount {
  id: string;
  type: 'checking' | 'savings' | 'credit';
  name: string;
  balance: number;
  accountNumber: string;
}

export interface MockTransaction {
  id: string;
  date: Date;
  merchant: string;
  category: string;
  amount: number;
  type: 'debit' | 'credit';
}

export interface MockUserData {
  user: MockUser;
  accounts: MockAccount[];
  transactions: MockTransaction[];
  generatedAt: string;
}

const STORAGE_KEY = 'prism-bank-user';

/**
 * Get or generate mock user data
 */
export async function getMockUserData(): Promise<MockUserData> {
  // Check localStorage first
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      // Convert date strings back to Date objects
      data.transactions = data.transactions.map((t: any) => ({
        ...t,
        date: new Date(t.date),
      }));
      return data;
    }
  }

  // Fetch new user and generate data
  const user = await fetchRandomUser();
  const accounts = generateAccounts();
  const transactions = generateTransactions();

  const mockData: MockUserData = {
    user,
    accounts,
    transactions,
    generatedAt: new Date().toISOString(),
  };

  // Save to localStorage
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
  }

  return mockData;
}

/**
 * Fetch random user from randomuser.me API
 */
async function fetchRandomUser(): Promise<MockUser> {
  try {
    const response = await fetch('https://randomuser.me/api/?nat=us');
    const data = await response.json();
    const result = data.results[0];

    return {
      name: {
        first: result.name.first,
        last: result.name.last,
      },
      email: result.email,
      username: result.login.username,
      picture: {
        large: result.picture.large,
      },
      location: {
        city: result.location.city,
        state: result.location.state,
      },
    };
  } catch (error) {
    // Fallback user if API fails
    return {
      name: { first: 'Alex', last: 'Johnson' },
      email: 'alex.johnson@email.com',
      username: 'alexj2024',
      picture: { large: 'https://randomuser.me/api/portraits/lego/1.jpg' },
      location: { city: 'Austin', state: 'Texas' },
    };
  }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(STORAGE_KEY) !== null;
}

/**
 * Get current user without fetching new data
 */
export function getCurrentUser(): MockUserData | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;

  const data = JSON.parse(stored);
  data.transactions = data.transactions.map((t: any) => ({
    ...t,
    date: new Date(t.date),
  }));
  return data;
}

/**
 * Generate mock bank accounts
 */
function generateAccounts(): MockAccount[] {
  return [
    {
      id: crypto.randomUUID(),
      type: 'checking',
      name: 'Primary Checking',
      balance: randomInRange(1000, 15000),
      accountNumber: `****${randomDigits(4)}`,
    },
    {
      id: crypto.randomUUID(),
      type: 'savings',
      name: 'High-Yield Savings',
      balance: randomInRange(5000, 50000),
      accountNumber: `****${randomDigits(4)}`,
    },
    {
      id: crypto.randomUUID(),
      type: 'credit',
      name: 'Prism Rewards Card',
      balance: randomInRange(100, 3000),
      accountNumber: `****${randomDigits(4)}`,
    },
  ];
}

/**
 * Clear user data (for logout)
 */
export function clearMockUserData(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}

// Helper functions
function randomInRange(min: number, max: number): number {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function randomDigits(count: number): string {
  return Array.from({ length: count }, () => Math.floor(Math.random() * 10)).join('');
}
```

### Transaction Generator (src/lib/mock/transactions.ts)

```typescript
import type { MockTransaction } from './user';

const MERCHANTS = [
  { name: 'Amazon', category: 'Shopping' },
  { name: 'Starbucks', category: 'Food & Drink' },
  { name: 'Shell Gas Station', category: 'Transportation' },
  { name: 'Whole Foods Market', category: 'Groceries' },
  { name: 'Netflix', category: 'Entertainment' },
  { name: 'Uber', category: 'Transportation' },
  { name: 'Target', category: 'Shopping' },
  { name: 'Costco', category: 'Groceries' },
  { name: 'Apple', category: 'Shopping' },
  { name: 'Spotify', category: 'Entertainment' },
  { name: 'Chipotle', category: 'Food & Drink' },
  { name: 'CVS Pharmacy', category: 'Health' },
  { name: 'Home Depot', category: 'Home' },
  { name: 'Walmart', category: 'Shopping' },
  { name: 'DoorDash', category: 'Food & Drink' },
];

const CREDIT_SOURCES = [
  { name: 'Direct Deposit - Payroll', category: 'Income' },
  { name: 'Transfer from Savings', category: 'Transfer' },
  { name: 'Refund - Amazon', category: 'Refund' },
];

/**
 * Generate realistic mock transactions
 */
export function generateTransactions(count: number = 12): MockTransaction[] {
  const transactions: MockTransaction[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    // ~85% debits, ~15% credits
    const isCredit = Math.random() < 0.15;

    // Random date in past 30 days
    const daysAgo = Math.floor(Math.random() * 30);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);
    date.setHours(
      Math.floor(Math.random() * 24),
      Math.floor(Math.random() * 60)
    );

    if (isCredit) {
      const source = CREDIT_SOURCES[Math.floor(Math.random() * CREDIT_SOURCES.length)];
      transactions.push({
        id: crypto.randomUUID(),
        date,
        merchant: source.name,
        category: source.category,
        amount: source.category === 'Income'
          ? randomInRange(1500, 4000)
          : randomInRange(20, 200),
        type: 'credit',
      });
    } else {
      const merchant = MERCHANTS[Math.floor(Math.random() * MERCHANTS.length)];
      transactions.push({
        id: crypto.randomUUID(),
        date,
        merchant: merchant.name,
        category: merchant.category,
        amount: randomInRange(5, 150),
        type: 'debit',
      });
    }
  }

  // Sort by date (most recent first)
  return transactions.sort((a, b) => b.date.getTime() - a.date.getTime());
}

function randomInRange(min: number, max: number): number {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}
```

### localStorage Data Structure

```json
{
  "user": {
    "name": { "first": "John", "last": "Smith" },
    "email": "john.smith@example.com",
    "picture": { "large": "https://..." },
    "location": { "city": "Austin", "state": "Texas" }
  },
  "accounts": [
    { "id": "...", "type": "checking", "name": "Primary Checking", "balance": 5432.10, "accountNumber": "****1234" },
    { "id": "...", "type": "savings", "name": "High-Yield Savings", "balance": 25000.00, "accountNumber": "****5678" },
    { "id": "...", "type": "credit", "name": "Mosaic Rewards Card", "balance": 1543.21, "accountNumber": "****9012" }
  ],
  "transactions": [...],
  "generatedAt": "2025-12-11T10:30:00.000Z"
}
```

## Dependencies

- **Blocked by**: None (pure utility)
- **Blocks**: Story 5.2 (Auth Modals need this data), Story 5.3 (Header needs auth check)
- **Can parallel with**: None (foundational)

## Definition of Done

- [x] `src/lib/mock/user.ts` created with all interfaces and functions
- [x] `src/lib/mock/transactions.ts` created with transaction generator
- [x] `getMockUserData()` fetches from randomuser.me on first visit
- [x] User data includes name, email, username, photo, location
- [x] `isAuthenticated()` returns correct boolean based on localStorage
- [x] `getCurrentUser()` returns user data or null without fetching
- [x] Three accounts generated with realistic balances
- [x] 10-15 transactions generated with realistic merchants
- [x] Transactions sorted by date (most recent first)
- [x] All data persisted to localStorage under `prism-bank-user` key
- [x] Returning visitors load from localStorage without API call
- [x] `clearMockUserData()` removes localStorage data
