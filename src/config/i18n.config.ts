/**
 * i18n Configuration for Astro
 * Defines available locales, default locale, and fallback chains
 */

export interface I18nConfig {
  locales: string[];
  defaultLocale: string;
  routing: {
    prefixDefaultLocale: boolean;
  };
  fallback: Record<string, string>;
}

export const i18nConfig: I18nConfig = {
  locales: ['en', 'es', 'de', 'fr', 'pt-BR'],
  defaultLocale: 'en',
  routing: {
    // false = default locale has no prefix: '/' instead of '/en/'
    prefixDefaultLocale: false,
  },
  fallback: {
    // All languages fall back to English
    'es': 'en',
    'de': 'en',
    'fr': 'en',
    'pt-BR': 'en',
  },
};
