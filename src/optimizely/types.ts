/**
 * Re-export commonly used Optimizely types
 */
export type {
  Client as OptimizelySDK,
  OptimizelyDecision,
  OptimizelyUserContext,
  EventTags,
} from '@optimizely/optimizely-sdk';

/**
 * Account type for user context
 */
export type AccountType = 'personal' | 'business';

/**
 * Variant decision result
 */
export interface VariantDecision {
  enabled: boolean;
  variationKey: string | null;
  flagKey: string;
  userId: string;
  ruleKey: string | null;
  reasons: string[];
}

/**
 * User attributes for Optimizely context
 */
export interface UserAttributes {
  accountType: AccountType;
  locale: string;
  url: string;
  host: string;
  isNewUser: boolean;
}
