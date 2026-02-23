import { contentType } from '@optimizely/cms-sdk';

/**
 * PageAdminSettings Content Type
 * Page-level administrative settings including custom script injection.
 *
 * This component is intended to be attached to page experiences (BlankExperience)
 * as a property, following the same pattern as BlankExperienceSeoSettings.
 *
 * Properties:
 * - PageHeadScripts: Scripts to inject in <head> for this page only
 * - PageBodyScripts: Scripts to inject before </body> for this page only
 *
 * Note: This is NOT a Visual Builder component (no compositionBehaviors).
 * It's a settings component referenced by page experiences.
 */
export const PageAdminSettingsContentType = contentType({
  key: 'PageAdminSettings',
  displayName: 'Page Admin Settings',
  description: 'Page-level administrative settings including custom scripts',
  baseType: '_component',
  sortOrder: 110,
  properties: {
    PageHeadScripts: {
      type: 'string',
      displayName: 'Page Head Scripts',
      description: 'JavaScript code to run in <head> for this page only. Enter code directly without <script> tags.',
      localized: false,
      group: 'scripts',
      sortOrder: 10,
    },
    PageBodyScripts: {
      type: 'string',
      displayName: 'Page Body Scripts',
      description: 'JavaScript code to run before </body> for this page only. Enter code directly without <script> tags.',
      localized: false,
      group: 'scripts',
      sortOrder: 20,
    },
  },
});
