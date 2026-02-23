import { contentType } from '@optimizely/cms-sdk';

/**
 * SiteSettings Content Type
 * Global site configuration for Optimizely integrations and header navigation.
 *
 * Properties:
 * - Navigation group: HeaderNavigationLinks
 * - Advanced Scripts group: GlobalHeadScripts, GlobalBodyScripts
 * - Integration Settings group: OptimizelyWebProjectId, OdpPublicKey
 */
export const SiteSettingsContentType = contentType({
  key: 'SiteSettings',
  displayName: 'Site Settings',
  description: 'Global site configuration for Optimizely integrations and header navigation',
  baseType: '_component',
  sortOrder: 100,
  properties: {
    // Navigation Group - Header Navigation Links
    HeaderNavigationLinks: {
      type: 'array',
      displayName: 'Header Navigation Links',
      description: 'Main navigation links displayed in the site header',
      group: 'navigation',
      sortOrder: 10,
      items: { type: 'link' },
      localizable: true,
    },
    // Advanced Scripts Group - Global Script Injection
    GlobalHeadScripts: {
      type: 'string',
      displayName: 'Global Head Scripts',
      description: 'JavaScript code to run in <head> on all pages. Enter code directly without <script> tags.',
      group: 'scripts',
      sortOrder: 20,
    },
    GlobalBodyScripts: {
      type: 'string',
      displayName: 'Global Body Scripts',
      description: 'JavaScript code to run before </body> on all pages. Enter code directly without <script> tags.',
      group: 'scripts',
      sortOrder: 30,
    },
    // Integration Settings Group - Optimizely Integration Keys
    OptimizelyWebProjectId: {
      type: 'string',
      format: 'shortString',
      displayName: 'Optimizely Web Project ID',
      description: 'Project ID for Web Experimentation (A/B testing). Found in Optimizely Web dashboard.',
      group: 'settings',
      sortOrder: 40,
    },
    OdpPublicKey: {
      type: 'string',
      format: 'shortString',
      displayName: 'ODP Tracker ID',
      description: 'Tracker ID for Optimizely Data Platform. Find it in ODP: Data Setup → Integrations → JavaScript Tag.',
      group: 'settings',
      sortOrder: 50,
    },
    OptimizelyFxSdkKey: {
      type: 'string',
      format: 'shortString',
      displayName: 'Optimizely FX SDK Key',
      description: 'SDK Key for Feature Experimentation (server-side testing). Found in Settings → Environments. Leave empty to disable A/B testing.',
      group: 'settings',
      sortOrder: 60,
    },
  },
});
