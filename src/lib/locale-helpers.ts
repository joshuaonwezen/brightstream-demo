/**
 * Locale Helper Functions
 * Utilities for converting between URL and CMS locale formats
 */

/**
 * Build CMS path with locale prefix
 * URL path + locale → CMS path format
 *
 * @example
 * buildCmsPath('en', '/') → '/en/'
 * buildCmsPath('es', '/personal-banking') → '/es/personal-banking/'
 */
export function buildCmsPath(locale: string, path: string): string {
  // Normalize path to have trailing slash
  const normalizedPath = path.endsWith('/') ? path : path + '/';
  return `/${locale}${normalizedPath}`;
}

/**
 * Convert URL-friendly locale format to GraphQL API format
 * @example
 * localeToSdkLocale('fr-ca') → 'fr_CA'
 * localeToSdkLocale('zh-hans-hk') → 'zh_Hans_HK'
 * localeToSdkLocale('en') → 'en'
 */
export function localeToSdkLocale(locale: string): string {
  let result = locale.replace(/-/g, '_');
  const parts = result.split('_');

  if (parts.length === 2) {
    // 2-part: language_REGION (e.g., 'fr_CA')
    result = parts[0].toLowerCase() + '_' + parts[1].toUpperCase();
  } else if (parts.length === 3) {
    // 3-part: language_Script_REGION (e.g., 'zh_Hans_HK')
    const script = parts[1].charAt(0).toUpperCase() + parts[1].slice(1).toLowerCase();
    result = parts[0].toLowerCase() + '_' + script + '_' + parts[2].toUpperCase();
  } else {
    // Single part: just lowercase
    result = result.toLowerCase();
  }

  return result;
}

/**
 * Convert GraphQL API locale format to URL-friendly format
 * @example
 * normalizeLocale('fr_CA') → 'fr-ca'
 * normalizeLocale('zh_Hans_HK') → 'zh-hans-hk'
 */
export function normalizeLocale(locale: string): string {
  return locale.replace(/_/g, '-').toLowerCase();
}
