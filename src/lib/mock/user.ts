/**
 * Mock User Data Service
 * Reads persona-based user data from localStorage
 *
 * Note: User data is now set via the persona-based auth system (src/lib/demo/state.ts)
 * This module provides read-only access to the stored user data.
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
  memberSince?: string;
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
  date: Date | string;
  merchant: string;
  category: string;
  amount: number;
  type: 'debit' | 'credit';
}

export interface MockUserData {
  user: MockUser;
  accounts: MockAccount[];
  transactions: MockTransaction[];
  accountType?: 'personal' | 'business'; // User's chosen account type
  personaId?: string;
  loggedInAt?: string;
  generatedAt?: string; // Kept for backwards compatibility
}

const STORAGE_KEY = 'brightstream-user';

/**
 * Check if user is authenticated
 * Returns true if user data exists in localStorage
 */
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(STORAGE_KEY) !== null;
}

/**
 * Get current user data from localStorage
 * Returns null if not authenticated
 */
export function getCurrentUser(): MockUserData | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;

  const data = JSON.parse(stored);
  // Convert date strings back to Date objects for transactions
  if (data.transactions) {
    data.transactions = data.transactions.map((t: MockTransaction & { date: string }) => ({
      ...t,
      date: new Date(t.date),
    }));
  }
  return data;
}

/**
 * Clear user data from localStorage (logout)
 */
export function clearMockUserData(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}
