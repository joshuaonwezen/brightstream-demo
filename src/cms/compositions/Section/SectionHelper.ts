/**
 * Section Helper - Story 2.2
 * Transforms section display settings to Tailwind classes
 * Note: Background image sections use BackgroundImageSectionHelper.ts
 */

import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';

/**
 * Get section content layout styles (width, padding)
 */
export function getSectionStyles(grid: any): string[] {
  const dictionary = getDictionaryFromDisplaySettings(grid?.displaySettings);
  const cssClasses: string[] = [];

  // Grid width
  const gridWidthClasses: Record<string, string> = {
    default: 'container mx-auto px-4 sm:px-6 lg:px-8',
    full: 'w-full px-0',  // Full width with no padding for hero sections
    wide: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    narrow: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8',
  };
  cssClasses.push(gridWidthClasses[dictionary['gridWidth']] || gridWidthClasses['default']);

  // Vertical spacing
  // Brightstream design uses padding: 8rem 5% for features section = 128px vertical
  const vSpacingClasses: Record<string, string> = {
    default: 'py-16 lg:py-20',          // 64px/80px
    small: 'py-8 lg:py-12',              // 32px/48px
    large: 'py-24 lg:py-32',             // 96px/128px
    xlarge: 'py-32',                     // 128px (8rem) - matches Brightstream .features
    none: 'py-0',
  };
  cssClasses.push(vSpacingClasses[dictionary['vSpacing']] || vSpacingClasses['default']);

  return cssClasses.filter(Boolean);
}

/**
 * Get section background class (for DefaultSection template)
 */
export function getSectionBackground(grid: any): string {
  const dictionary = getDictionaryFromDisplaySettings(grid?.displaySettings);
  const sectionColor = dictionary['sectionColor'] || dictionary['backgroundColor'];

  const backgroundClasses: Record<string, string> = {
    base_100: 'section-light',
    base_200: 'section-gray',
    base_300: 'bg-base-300',
    cream: 'section-cream',  // Brightstream cream: #f8f6f1
    primary: 'bg-primary text-primary-content',
    secondary: 'bg-secondary text-secondary-content',
    accent: 'bg-accent text-accent-content',
    neutral: 'bg-neutral text-neutral-content',
    transparent: '',
    midnight: 'section-midnight',  // Brightstream Products Section: #0a1628
    sectionDark: 'section-dark',
    'section-light': 'section-light',
    'section-dark': 'section-dark',
    'section-gray': 'section-gray',
    'section-cream': 'section-cream',
    'section-midnight': 'section-midnight',
  };

  return backgroundClasses[sectionColor] || '';
}
