/**
 * Optimizely CMS Configuration
 *
 * This config file tells the @optimizely/cms-cli where to find
 * content type and display template definitions.
 *
 * Usage: npx @optimizely/cms-cli config push optimizely.config.mjs
 */

import { buildConfig } from '@optimizely/cms-sdk';

export default buildConfig({
  // Glob patterns for component files containing contentType() and displayTemplate() definitions
  components: [
    './src/cms/components/**/*.types.ts',
    './src/cms/compositions/**/*.types.ts',
    './src/cms/experiences/**/*.types.ts',
  ],

  // Property groups for organizing content type properties in the CMS editor
  propertyGroups: [
    {
      key: 'content',
      displayName: 'Content',
      sortOrder: 1,
    },
    {
      key: 'navigation',
      displayName: 'Navigation',
      sortOrder: 2,
    },
    {
      key: 'settings',
      displayName: 'Settings',
      sortOrder: 3,
    },
    {
      key: 'layout',
      displayName: 'Layout',
      sortOrder: 4,
    },
    {
      key: 'seo',
      displayName: 'SEO',
      sortOrder: 5,
    },
    {
      key: 'scripts',
      displayName: 'Scripts',
      sortOrder: 6,
    },
    // Stats groups
    {
      key: 'stats',
      displayName: 'Stats',
      sortOrder: 10,
    },
    // Values Section groups
    {
      key: 'value1',
      displayName: 'Value 1',
      sortOrder: 20,
    },
    {
      key: 'value2',
      displayName: 'Value 2',
      sortOrder: 21,
    },
    {
      key: 'value3',
      displayName: 'Value 3',
      sortOrder: 22,
    },
    {
      key: 'value4',
      displayName: 'Value 4',
      sortOrder: 23,
    },
    {
      key: 'value5',
      displayName: 'Value 5',
      sortOrder: 24,
    },
    {
      key: 'value6',
      displayName: 'Value 6',
      sortOrder: 25,
    },
    // Timeline Section groups
    {
      key: 'milestone1',
      displayName: 'Milestone 1',
      sortOrder: 30,
    },
    {
      key: 'milestone2',
      displayName: 'Milestone 2',
      sortOrder: 31,
    },
    {
      key: 'milestone3',
      displayName: 'Milestone 3',
      sortOrder: 32,
    },
    {
      key: 'milestone4',
      displayName: 'Milestone 4',
      sortOrder: 33,
    },
    {
      key: 'milestone5',
      displayName: 'Milestone 5',
      sortOrder: 34,
    },
    {
      key: 'milestone6',
      displayName: 'Milestone 6',
      sortOrder: 35,
    },
  ],
});
