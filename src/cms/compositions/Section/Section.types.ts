import { displayTemplate } from '@optimizely/cms-sdk';

/**
 * Default Section Template
 * Standard section with background color and spacing options
 * Note: For background image support, use "Row - Background Image" inside a Section
 */
export const DefaultSectionTemplate = displayTemplate({
  key: 'DefaultSection',
  displayName: 'Section - Default',
  nodeType: 'section',
  isDefault: true,
  settings: {
    gridWidth: {
      displayName: 'Section Width',
      editor: 'select',
      sortOrder: 10,
      choices: {
        default: { displayName: 'Default (Container)', sortOrder: 10 },
        full: { displayName: 'Full Width', sortOrder: 20 },
        wide: { displayName: 'Wide (max-w-7xl)', sortOrder: 30 },
        narrow: { displayName: 'Narrow (max-w-4xl)', sortOrder: 40 },
      },
    },
    vSpacing: {
      displayName: 'Vertical Spacing',
      editor: 'select',
      sortOrder: 20,
      choices: {
        default: { displayName: 'Default (py-16)', sortOrder: 10 },
        small: { displayName: 'Small (py-8)', sortOrder: 20 },
        large: { displayName: 'Large (py-24)', sortOrder: 30 },
        xlarge: { displayName: 'XLarge (py-32/8rem) - Brightstream Features', sortOrder: 35 },
        none: { displayName: 'None', sortOrder: 40 },
      },
    },
    sectionColor: {
      displayName: 'Background Color',
      editor: 'select',
      sortOrder: 30,
      choices: {
        base_100: { displayName: 'White', sortOrder: 10 },
        base_200: { displayName: 'Light Gray', sortOrder: 20 },
        cream: { displayName: 'Cream (#f8f6f1) - Brightstream', sortOrder: 25 },
        primary: { displayName: 'Primary (Blue)', sortOrder: 30 },
        secondary: { displayName: 'Secondary (Coral)', sortOrder: 40 },
        accent: { displayName: 'Accent', sortOrder: 50 },
        midnight: { displayName: 'Midnight (#0a1628) - Products Section', sortOrder: 55 },
        sectionDark: { displayName: 'Dark (Shark)', sortOrder: 60 },
      },
    },
  },
});
