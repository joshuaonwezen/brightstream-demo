/**
 * Global Styles Helper - Story 2.2
 * Shared styling functions for composition nodes
 */

import { getDictionaryFromDisplaySettings } from '../../graphql/shared/displaySettingsHelpers';
import type { DisplaySetting } from '../../graphql/shared/displaySettingsHelpers';

/**
 * Background color mapping to Tailwind classes
 */
const backgroundColorMap: Record<string, string> = {
  // Standard colors
  transparent: '',
  base_100: 'bg-base-100',
  base_200: 'bg-base-200',
  base_300: 'bg-base-300',
  primary: 'bg-primary text-primary-content',
  secondary: 'bg-secondary text-secondary-content',
  accent: 'bg-accent text-accent-content',
  neutral: 'bg-neutral text-neutral-content',

  // Brightstream section colors (from Section.types.ts and SectionHelper.ts)
  midnight: 'section-midnight',
  sectionDark: 'section-dark',
  cream: 'section-cream',
  navy: 'section-navy',

  // Section-specific colors
  'section-light': 'section-light',
  'section-dark': 'section-dark',
  'section-gray': 'section-gray',
  'section-cream': 'section-cream',
  'section-midnight': 'section-midnight',
  'section-navy': 'section-navy',

  // Legacy/alternate names
  white: 'bg-base-100',
  light: 'bg-base-200',
  dark: 'bg-shark text-white',
};

/**
 * Get background color Tailwind class from display settings
 */
export function getBackgroundColorClass(dictionary: Record<string, string>): string {
  const colorValue = dictionary['backgroundColor'] || dictionary['sectionColor'] || dictionary['background'];

  if (!colorValue) return '';
  return backgroundColorMap[colorValue] || '';
}

/**
 * Get global styles that apply to any composition node
 */
export function getGlobalStyles(node: any): string[] {
  const dictionary = getDictionaryFromDisplaySettings(node?.displaySettings);
  const classes: string[] = [];

  // Background color
  const bgClass = getBackgroundColorClass(dictionary);
  if (bgClass) {
    classes.push(bgClass);
  }

  return classes.filter(Boolean);
}

/**
 * Get text color class based on background
 */
export function getTextColorForBackground(backgroundColor: string): string {
  const darkBackgrounds = ['primary', 'secondary', 'accent', 'neutral', 'dark', 'section-dark'];

  if (darkBackgrounds.includes(backgroundColor)) {
    return 'text-white';
  }
  return '';
}
