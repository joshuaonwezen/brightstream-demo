/**
 * ODP Integration for Demo Personas
 * Handles Zaius.customer() identification for demo personas
 *
 * Story 9.4: Persona Selection with ODP Identification
 * FR39
 */

import type { DemoPersona } from './personas';
import type { RandomUserProfile } from './randomUser';

// Extend Window interface for Zaius
declare global {
  interface Window {
    zaius?: {
      /**
       * Identify a customer in ODP
       * @param identifiers - Customer identifiers (email, customer_id, etc.)
       * @param attributes - Customer attributes (first_name, last_name, custom fields)
       * @see https://docs.developers.optimizely.com/optimizely-data-platform/docs/websdk-customers
       */
      customer: (
        identifiers: { customer_id?: string; email?: string; [key: string]: unknown },
        attributes?: { first_name?: string; last_name?: string; [key: string]: unknown }
      ) => void;
      event: (eventName: string, data?: Record<string, unknown>) => void;
    };
  }
}

/**
 * Identify a demo persona in ODP via Zaius.customer()
 *
 * Per ODP Web SDK docs, zaius.customer() takes two objects:
 * 1. Identifiers (email, customer_id, etc.)
 * 2. Attributes (first_name, last_name, custom fields)
 *
 * @see https://docs.developers.optimizely.com/optimizely-data-platform/docs/websdk-customers
 */
export function identifyPersonaInOdp(persona: DemoPersona): void {
  if (typeof window === 'undefined' || !window.zaius) {
    console.warn('[ODP] Zaius not available, skipping identification');
    return;
  }

  // First object: identifiers
  const identifiers = {
    customer_id: persona.id,
    email: persona.profile.email,
  };

  // Second object: attributes - full profile data
  const attributes = {
    // Standard ODP fields
    first_name: persona.profile.firstName,
    last_name: persona.profile.lastName,
    gender: persona.profile.gender,
    phone: persona.profile.phone,
    street1: persona.profile.location.street,
    city: persona.profile.location.city,
    state: persona.profile.location.state,
    zip: persona.profile.location.zip,
    country: persona.profile.location.country,
    dob: persona.profile.dob,
    age: persona.profile.age,
    // Custom fields
    image_url: persona.profile.avatarUrl,
    persona_type: persona.type,
    customertype: persona.type,
    demo_user: true,
    signup_source: 'demo_login',
  };

  window.zaius.customer(identifiers, attributes);

  console.log('[ODP] Identified persona:', persona.id);
}

/**
 * Identify a random user in ODP via Zaius.customer()
 * Used for signup flow where we fetch a random profile from randomuser.me
 *
 * Unlike identifyPersonaInOdp, this identifies unique users with random UUIDs
 * Populates all available ODP customer fields from the random user profile
 *
 * @see https://docs.developers.optimizely.com/optimizely-data-platform/docs/websdk-customers
 */
export function identifyRandomUserInOdp(user: RandomUserProfile, accountType: 'personal' | 'business'): void {
  if (typeof window === 'undefined' || !window.zaius) {
    console.warn('[ODP] Zaius not available, skipping random user identification');
    return;
  }

  const identifiers = {
    customer_id: user.login.uuid,
    email: user.email,
  };

  // Build full street address
  const streetAddress = `${user.location.street.number} ${user.location.street.name}`;

  // Parse birthdate from ISO string
  const birthdate = user.dob.date.split('T')[0]; // YYYY-MM-DD format

  const attributes = {
    // Standard ODP fields
    first_name: user.name.first,
    last_name: user.name.last,
    gender: user.gender === 'male' ? 'M' : 'F',
    phone: user.phone,
    street1: streetAddress,
    city: user.location.city,
    state: user.location.state,
    zip: user.location.postcode,
    country: user.location.country,
    dob: birthdate,
    age: user.dob.age,
    // Custom fields
    image_url: user.picture.large,
    customertype: accountType === 'personal' ? 'Personal' : 'Business',
    demo_user: true,
    signup_source: 'web',
  };

  window.zaius.customer(identifiers, attributes);

  console.log('[ODP] Identified random user:', user.email, 'customer_type:', accountType);
}

/**
 * Track registration/signup event for random users
 * Fires after a new user completes the signup flow
 *
 * Uses ODP's 'account' event type with 'register' action
 * @see https://docs.developers.optimizely.com/optimizely-data-platform/docs/websdk-events
 */
export function trackRegistration(user: RandomUserProfile, accountType: 'personal' | 'business'): void {
  if (typeof window === 'undefined' || !window.zaius) return;

  window.zaius.event('account', {
    action: 'register',
    account_type: accountType,
    signup_source: 'web',
  });

  console.log('[ODP] Tracked registration event:', user.email, 'account_type:', accountType);
}

/**
 * Track login event
 */
export function trackLogin(persona: DemoPersona): void {
  if (typeof window === 'undefined' || !window.zaius) return;

  window.zaius.event('login', {
    persona_id: persona.id,
    persona_type: persona.type,
  });
}

/**
 * Track logout event
 */
export function trackLogout(): void {
  if (typeof window === 'undefined' || !window.zaius) return;

  window.zaius.event('logout', {});
}

// Legacy aliases for backwards compatibility
export const trackDemoLogin = trackLogin;
export const trackDemoLogout = trackLogout;

/**
 * Track Open Account / Get Started button click
 */
export function trackOpenAccountClick(source: 'hero' | 'header'): void {
  if (typeof window === 'undefined' || !window.zaius) return;
  window.zaius.event('open_account_click', { source });
}

/**
 * Track Sign In button click
 */
export function trackSignInClick(): void {
  if (typeof window === 'undefined' || !window.zaius) return;
  window.zaius.event('sign_in_click', {});
}

/**
 * Track registration form step progression
 */
export function trackRegistrationStep(step: 1 | 2 | 3, accountType?: string): void {
  if (typeof window === 'undefined' || !window.zaius) return;
  const eventName = `registration_step_${step}`;
  const data: Record<string, unknown> = { step };
  if (accountType) data.account_type = accountType;
  window.zaius.event(eventName, data);
}

// ============================================================================
// Article Tracking Events
// ============================================================================

/**
 * Track article filter selection (navigation event)
 * Uses ODP's standard "navigation" event type with "filter" action
 * @see https://docs.developers.optimizely.com/optimizely-data-platform/docs/websdk-events
 */
export function trackArticleFilter(category: string, label: string): void {
  if (typeof window === 'undefined' || !window.zaius) return;

  window.zaius.event('navigation', {
    action: 'filter',
    filter_category: category,
    filter_label: label,
    content_type: 'article',
    campaign: `Article Filter: ${label}`,
  });
}

/**
 * Track article card click from listing page
 * Fires when user clicks on an article card to read more
 */
export function trackArticleClick(
  articleTitle: string,
  articleCategory: string,
  articleUrl: string
): void {
  if (typeof window === 'undefined' || !window.zaius) return;

  window.zaius.event('content', {
    action: 'click',
    content_type: 'article',
    content_title: articleTitle,
    content_category: articleCategory,
    content_url: articleUrl,
    campaign: `Article Click: ${articleTitle}`,
  });
}

/**
 * Track article page view with enhanced metadata
 * Fires on article detail pages in addition to standard pageview
 * Provides richer metadata for segmentation and personalization
 */
export function trackArticleView(
  articleTitle: string,
  articleCategory: string,
  author?: string
): void {
  if (typeof window === 'undefined' || !window.zaius) return;

  window.zaius.event('content', {
    action: 'view',
    content_type: 'article',
    content_title: articleTitle,
    content_category: articleCategory,
    content_author: author || '',
    campaign: `Article View: ${articleTitle}`,
  });
}
