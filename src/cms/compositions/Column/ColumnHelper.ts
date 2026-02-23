/**
 * Column Helper - Story 2.2
 * Transforms column display settings to Tailwind classes
 */

import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';

export function getColumnStyles(column: any): string[] {
  const dictionary = getDictionaryFromDisplaySettings(column?.displaySettings);
  const cssClasses: string[] = [];

  // Check if maxWidth is set - if so, don't add max-w-full from span12
  const hasMaxWidthConstraint = dictionary['maxWidth'] && dictionary['maxWidth'] !== 'none';

  // Grid span (column width) - use flex-basis with shrink/grow for gap-aware layouts
  const gridSpan = dictionary['gridSpan'];
  if (gridSpan) {
    const spanClasses: Record<string, string> = {
      auto: 'md:flex-1',  // Uses flex-1 to fill available space
      span1: 'md:basis-[8%] md:max-w-[8%]',
      span2: 'md:basis-[16%] md:max-w-[16%]',
      span3: 'md:basis-[23%] md:max-w-[23%] lg:basis-[23%] lg:max-w-[23%]',
      span4: 'md:basis-[48%] md:max-w-[48%] lg:basis-[31%] lg:max-w-[31%]',
      span5: 'md:basis-[40%] md:max-w-[40%]',
      span6: 'md:basis-[48%] md:max-w-[48%]',
      span7: 'md:basis-[56%] md:max-w-[56%]',
      span8: 'md:basis-[64%] md:max-w-[64%] lg:basis-[64%] lg:max-w-[64%]',
      span9: 'md:basis-[72%] md:max-w-[72%] lg:basis-[72%] lg:max-w-[72%]',
      span10: 'md:basis-[80%] md:max-w-[80%]',
      span11: 'md:basis-[88%] md:max-w-[88%]',
      // For span12 with maxWidth constraint, only add basis-full (not max-w-full)
      span12: hasMaxWidthConstraint ? 'basis-full' : 'basis-full max-w-full',
    };
    if (spanClasses[gridSpan]) {
      cssClasses.push(spanClasses[gridSpan]);
    }
  }

  // Content spacing within column
  const contentSpacingClasses: Record<string, string> = {
    none: 'gap-0',
    small: 'gap-2',
    medium: 'gap-4',
    large: 'gap-6',
  };
  if (dictionary['contentSpacing'] && contentSpacingClasses[dictionary['contentSpacing']]) {
    cssClasses.push(contentSpacingClasses[dictionary['contentSpacing']]);
  }

  // Horizontal alignment (justify-content for flex column)
  const justifyClasses: Record<string, string> = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
  };
  if (dictionary['justifyContent'] && justifyClasses[dictionary['justifyContent']]) {
    cssClasses.push(justifyClasses[dictionary['justifyContent']]);
  }

  // Max width constraint - Brightstream section headers use 700px
  // When set, this takes precedence over span-based max-width
  const maxWidthClasses: Record<string, string> = {
    none: '',
    narrow: 'max-w-[700px] mx-auto',  // Section headers - matches Brightstream design
    medium: 'max-w-[900px] mx-auto',
    wide: 'max-w-[1100px] mx-auto',
  };
  if (hasMaxWidthConstraint && maxWidthClasses[dictionary['maxWidth']]) {
    cssClasses.push(maxWidthClasses[dictionary['maxWidth']]);
  }

  return cssClasses.filter(Boolean);
}

/**
 * Get column background class
 */
export function getColumnBackground(column: any): string {
  const dictionary = getDictionaryFromDisplaySettings(column?.displaySettings);
  const backgroundColor = dictionary['backgroundColor'];

  if (!backgroundColor || backgroundColor === 'transparent') {
    return '';
  }

  const backgroundClasses: Record<string, string> = {
    base_100: 'bg-base-100',
    base_200: 'bg-base-200',
    base_300: 'bg-base-300',
    primary: 'bg-primary text-primary-content',
  };

  return backgroundClasses[backgroundColor] || '';
}

/**
 * Get column flex direction class
 */
export function getColumnFlexDirection(column: any): string {
  const dictionary = getDictionaryFromDisplaySettings(column?.displaySettings);
  const flexDirection = dictionary['flexDirection'] || 'column';

  const directionClasses: Record<string, string> = {
    column: 'flex-col',
    row: 'flex-row flex-wrap',
  };

  return directionClasses[flexDirection] || directionClasses['column'];
}
