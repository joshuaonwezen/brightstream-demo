/**
 * Demo State Management
 * Handles reset, persistence, and state coordination
 *
 * Story 9.3: Reset Functionality
 * FR36, NFR12
 */

const STORAGE_KEYS = {
  USER: 'brightstream-user',
  PERSONA: 'brightstream-persona',
} as const;

/**
 * Reset all demo state
 * Clears ALL localStorage, ALL cookies, and dispatches state change event
 * This ensures a completely fresh start - ODP, Web experiments, and all other state
 */
export function resetDemoState(): void {
  if (typeof window === 'undefined') return;

  // Clear ALL localStorage (ODP, Web experiments, and demo state all use localStorage)
  localStorage.clear();

  // Clear all cookies
  clearAllCookies();

  // Dispatch custom event for components to react
  window.dispatchEvent(new CustomEvent('demo:reset'));

  console.log('[Demo] State reset complete - all localStorage and cookies cleared');
}

// Cookie to preserve during reset (demo banner dismissal state)
const PRESERVED_COOKIES = new Set(['demo-banner-hidden']);

/**
 * Clear all cookies from the current domain, except preserved ones
 */
function clearAllCookies(): void {
  if (typeof document === 'undefined') return;

  const cookies = document.cookie.split(';');

  for (const cookie of cookies) {
    const name = cookie.split('=')[0].trim();
    if (name && !PRESERVED_COOKIES.has(name)) {
      // Clear cookie by setting expiry in the past
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    }
  }
}

/**
 * Get current selected persona ID from localStorage
 */
export function getSelectedPersonaId(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(STORAGE_KEYS.PERSONA);
}

/**
 * Set selected persona ID in localStorage
 */
export function setSelectedPersonaId(id: string | null): void {
  if (typeof window === 'undefined') return;

  if (id) {
    localStorage.setItem(STORAGE_KEYS.PERSONA, id);
  } else {
    localStorage.removeItem(STORAGE_KEYS.PERSONA);
  }

  // Dispatch event for components to react
  window.dispatchEvent(
    new CustomEvent('demo:persona-changed', {
      detail: { persona: id },
    })
  );
}

/**
 * Check if user is currently authenticated
 */
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(STORAGE_KEYS.USER) !== null;
}

/**
 * Get current user data from localStorage
 */
export function getCurrentUserData<T = unknown>(): T | null {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(STORAGE_KEYS.USER);
  return data ? JSON.parse(data) : null;
}

/**
 * Save user data to localStorage
 */
export function setUserData(data: unknown): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data));

  // Dispatch event for components to react
  window.dispatchEvent(
    new CustomEvent('demo:user-changed', {
      detail: { user: data },
    })
  );
}

/**
 * Clear user data (logout)
 */
export function clearUserData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.USER);

  // Dispatch event for components to react
  window.dispatchEvent(
    new CustomEvent('demo:user-changed', {
      detail: { user: null },
    })
  );
}
