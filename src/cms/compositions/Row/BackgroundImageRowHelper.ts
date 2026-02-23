/**
 * Background Image Row Helper
 * Transforms display settings to Tailwind classes for background image rows
 */

import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';

export interface BackgroundImageRowConfig {
  // Container
  heightClass: string;
  contentAlignClass: string;

  // Background (image URL comes from first Image component in content)
  bgPositionClass: string;
  bgSizeClass: string;

  // Overlay
  overlayClasses: string;
  hasOverlay: boolean;

  // Content layout
  contentWidthClass: string;
  contentSpacingClass: string;
  contentPaddingClass: string;
}

const heightMap: Record<string, string> = {
  auto: 'min-h-64',
  screen50: 'min-h-[50vh]',
  screen75: 'min-h-[75vh]',
  screen95: 'min-h-[95vh]',
  screenFull: 'min-h-screen',
};

const contentAlignMap: Record<string, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
};

const bgPositionMap: Record<string, string> = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
  left: 'object-left',
  right: 'object-right',
};

const bgSizeMap: Record<string, string> = {
  cover: 'object-cover',
  contain: 'object-contain',
  auto: 'object-none',
};

const contentWidthMap: Record<string, string> = {
  full: 'w-full',
  container: 'container mx-auto px-6',
  narrow: 'max-w-4xl mx-auto px-6',
};

const contentSpacingMap: Record<string, string> = {
  none: 'gap-0',
  small: 'gap-4 lg:gap-6',
  medium: 'gap-8 lg:gap-12',
  large: 'gap-12 lg:gap-16',
  xlarge: 'gap-16 lg:gap-20',
};

const contentPaddingMap: Record<string, string> = {
  default: 'py-16 lg:py-20',
  small: 'py-8 lg:py-12',
  large: 'py-24 lg:py-32',
  none: 'py-0',
};

const overlayOpacityMap: Record<string, string> = {
  light: '/25',
  medium: '/50',
  heavy: '/75',
  veryHeavy: '/90',
};

/**
 * Get overlay CSS classes based on type and opacity
 */
function getOverlayClasses(overlayType: string, opacity: string): string {
  if (overlayType === 'none' || !overlayType) {
    return '';
  }

  // Map opacity levels to gradient stops that match the design
  const opacityLevels: Record<string, { from: string; via: string; to: string }> = {
    light: { from: '/70', via: '/50', to: '/25' },
    medium: { from: '/80', via: '/60', to: '/40' },
    heavy: { from: '/95', via: '/80', to: '/50' }, // Matches design: from-shark/95 via-shark/80 to-shark/50
    veryHeavy: { from: '/98', via: '/90', to: '/70' },
  };

  const levels = opacityLevels[opacity] || opacityLevels.medium;
  const simpleSuffix = overlayOpacityMap[opacity] || '/50';

  switch (overlayType) {
    case 'dark':
      return `bg-shark${simpleSuffix}`;
    case 'light':
      return `bg-white${simpleSuffix}`;
    case 'gradientLeft':
      // Gradient from dark left to lighter right - matches design homepage hero
      return `bg-gradient-to-r from-shark${levels.from} via-shark${levels.via} to-shark${levels.to}`;
    case 'gradientBottom':
      // Gradient from transparent top to dark bottom
      return `bg-gradient-to-b from-transparent via-shark${levels.via} to-shark${levels.from}`;
    default:
      return '';
  }
}

/**
 * Get complete configuration for BackgroundImageRow
 */
export function getBackgroundImageRowConfig(row: any): BackgroundImageRowConfig {
  const dict = getDictionaryFromDisplaySettings(row?.displaySettings);

  const overlayType = dict['overlayType'] || 'none';
  const overlayOpacity = dict['overlayOpacity'] || 'medium';

  return {
    // Container
    heightClass: heightMap[dict['minHeight']] || 'min-h-[75vh]',
    contentAlignClass: contentAlignMap[dict['contentAlign']] || 'justify-center',

    // Background (image URL extracted from first Image component in BackgroundImageRow.astro)
    bgPositionClass: bgPositionMap[dict['backgroundPosition']] || 'object-center',
    bgSizeClass: bgSizeMap[dict['backgroundSize']] || 'object-cover',

    // Overlay
    overlayClasses: getOverlayClasses(overlayType, overlayOpacity),
    hasOverlay: overlayType !== 'none' && !!overlayType,

    // Content layout
    contentWidthClass: contentWidthMap[dict['contentWidth']] || 'container mx-auto px-6',
    contentSpacingClass: contentSpacingMap[dict['contentSpacing']] || 'gap-8 lg:gap-12',
    contentPaddingClass: contentPaddingMap[dict['contentPadding']] || contentPaddingMap['default'],
  };
}
