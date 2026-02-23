import type { AstroGlobal } from 'astro';
import { getOptimizelyClient } from './client';
import type { VariantDecision, AccountType } from './types';

const COOKIE_NAME = 'optimizely_user_id';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year in seconds
const PERFORMANCE_THRESHOLD_MS = 200;

interface UserInfo {
  userId: string;
  isNewUser: boolean;
}

/**
 * Get or create user ID from cookies
 */
function getOrCreateUserId(astro: AstroGlobal): UserInfo {
  const existingId = astro.cookies.get(COOKIE_NAME)?.value;

  if (existingId) {
    return { userId: existingId, isNewUser: false };
  }

  // Generate new UUID
  const newId = crypto.randomUUID();

  // Set cookie with secure settings
  astro.cookies.set(COOKIE_NAME, newId, {
    httpOnly: true,
    secure: import.meta.env.PROD, // secure in production
    sameSite: 'lax',
    maxAge: COOKIE_MAX_AGE,
    path: '/',
  });

  return { userId: newId, isNewUser: true };
}

/**
 * Build user attributes for Optimizely context
 */
function buildUserAttributes(
  astro: AstroGlobal,
  accountType: AccountType,
  isNewUser: boolean
): Record<string, string | boolean> {
  return {
    accountType,
    locale: astro.currentLocale || 'en',
    url: astro.url.pathname,
    host: astro.url.host,
    isNewUser,
  };
}

/**
 * Log performance metrics for variant resolution
 */
function logPerformance(
  startTime: number,
  flagKey: string,
  variant: string
): void {
  const duration = performance.now() - startTime;

  if (duration > PERFORMANCE_THRESHOLD_MS) {
    console.warn(
      `[FX] Slow variant resolution: ${duration.toFixed(2)}ms for ${flagKey} -> ${variant}`
    );
  } else if (import.meta.env.OPTIMIZELY_DEV_MODE === 'true') {
    console.log(
      `[FX] Variant resolution: ${duration.toFixed(2)}ms for ${flagKey} -> ${variant}`
    );
  }
}

/**
 * Resolve variant for the given flag and account type
 * All resolution happens server-side before any HTML is sent
 *
 * @param astro - Astro global object (for cookies and request info)
 * @param flagKey - The feature flag key to evaluate
 * @param accountType - 'personal' or 'business'
 * @param sdkKey - Optional SDK key from SiteSettings (if not provided, defaults to V1)
 * @returns VariantDecision with variant info, or fallback decision if FX unavailable
 */
export async function resolveVariant(
  astro: AstroGlobal,
  flagKey: string,
  accountType: AccountType,
  sdkKey?: string | null
): Promise<VariantDecision> {
  const startTime = performance.now();

  // Get or create user ID
  const { userId, isNewUser } = getOrCreateUserId(astro);

  // Build default/fallback decision
  const fallbackDecision: VariantDecision = {
    enabled: false,
    variationKey: null,
    flagKey,
    userId,
    ruleKey: null,
    reasons: ['FX unavailable, using fallback'],
  };

  try {
    // Get SDK client (returns null if sdkKey not provided)
    const client = await getOptimizelyClient(sdkKey);

    if (!client) {
      logPerformance(startTime, flagKey, 'fallback-no-client');
      return fallbackDecision;
    }

    // Build user attributes
    const attributes = buildUserAttributes(astro, accountType, isNewUser);

    // Create user context
    const userContext = client.createUserContext(userId, attributes);

    if (!userContext) {
      console.error('[FX] Failed to create user context');
      logPerformance(startTime, flagKey, 'fallback-no-context');
      return fallbackDecision;
    }

    // Make decision
    const decision = userContext.decide(flagKey);

    const result: VariantDecision = {
      enabled: decision.enabled,
      variationKey: decision.variationKey,
      flagKey: decision.flagKey,
      userId,
      ruleKey: decision.ruleKey,
      reasons: decision.reasons,
    };

    logPerformance(startTime, flagKey, decision.variationKey || 'control');

    // Dev mode logging
    if (import.meta.env.OPTIMIZELY_DEV_MODE === 'true') {
      console.log('[FX] Decision:', {
        flagKey,
        userId,
        variationKey: decision.variationKey,
        enabled: decision.enabled,
        ruleKey: decision.ruleKey,
        reasons: decision.reasons,
        attributes,
      });
    }

    return result;
  } catch (error) {
    console.error('[FX] Error resolving variant:', error);
    logPerformance(startTime, flagKey, 'fallback-error');
    return fallbackDecision;
  }
}

/**
 * Get the current user ID without modifying cookies
 * Returns null if no user ID cookie exists
 */
export function getCurrentUserId(astro: AstroGlobal): string | null {
  return astro.cookies.get(COOKIE_NAME)?.value || null;
}
