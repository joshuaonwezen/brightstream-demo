/**
 * Row Helper - Story 2.2
 * Transforms row display settings to Tailwind classes
 */

import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';

/**
 * Get layout mode (flex or grid)
 */
export function getLayoutMode(row: any): 'flex' | 'grid' {
  const dictionary = getDictionaryFromDisplaySettings(row?.displaySettings);
  const layoutMode = dictionary['layoutMode'] || 'flex';
  return layoutMode.startsWith('grid') ? 'grid' : 'flex';
}

/**
 * Get grid layout classes based on layoutMode setting
 *
 * Brightstream Design Reference (design/Brightstream-bank/index.html):
 * - .feature-grid uses: grid-template-columns: repeat(auto-fit, minmax(320px, 1fr))
 * - Gap is 3rem (48px)
 * - Max-width is 1400px
 */
export function getGridClasses(row: any): string[] {
  const dictionary = getDictionaryFromDisplaySettings(row?.displaySettings);
  const layoutMode = dictionary['layoutMode'] || 'flex';

  // Grid layout classes - match Brightstream design exactly
  // Using auto-fit with minmax for responsive card layouts
  // NOTE: Grid layouts work in CMS Preview mode (unlike Flexbox which is disabled)
  const gridClasses: Record<string, string> = {
    grid2: 'grid grid-cols-1 md:grid-cols-2',
    grid3: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    grid4: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    // Feature grid - Brightstream style: repeat(auto-fit, minmax(320px, 1fr))
    // Uses CSS Grid auto-fit to automatically wrap cards while maintaining minimum 320px width
    gridAutoFit: 'feature-grid',  // Uses custom CSS class for auto-fit behavior
    // Product grid - Brightstream style: repeat(auto-fit, minmax(380px, 1fr)) with 40px gap
    gridAutoFit380: 'product-grid',  // Uses custom CSS class for products layout
    // Articles grid - Brightstream style: repeat(auto-fill, minmax(350px, 1fr)) with 48px gap
    gridAutoFitArticles: 'articles-grid',  // Uses custom CSS class for articles layout
    // Business features grid - 2 fixed columns (design/Brightstream-bank/business.html)
    gridBusinessFeatures: 'business-features-grid',  // Uses custom CSS class for 2-col layout
    // Wealth services grid - auto-fit minmax(350px, 1fr) (design/Brightstream-bank/wealth.html)
    gridWealthServices: 'wealth-services-grid',
    // Wealth approach grid - 3 fixed columns (design/Brightstream-bank/wealth.html)
    gridWealthApproach: 'wealth-approach-grid',
    // Wealth team grid - auto-fit minmax(280px, 1fr) (design/Brightstream-bank/wealth.html)
    gridWealthTeam: 'wealth-team-grid',
  };

  if (gridClasses[layoutMode]) {
    const cssClasses = [gridClasses[layoutMode]];

    // Content spacing (gap) - Brightstream uses 3rem (48px) for feature grids
    const contentSpacingClasses: Record<string, string> = {
      none: 'gap-0',
      small: 'gap-2 lg:gap-4',
      medium: 'gap-4 lg:gap-6',
      large: 'gap-6 lg:gap-8',
      xlarge: 'gap-12',  // 48px (3rem) - matches Brightstream design exactly
    };
    cssClasses.push(contentSpacingClasses[dictionary['contentSpacing']] || contentSpacingClasses['medium']);

    return cssClasses;
  }

  return [];
}

export function getRowStyles(row: any): string[] {
  const dictionary = getDictionaryFromDisplaySettings(row?.displaySettings);
  const cssClasses: string[] = [];

  // Content spacing (gap) - Brightstream uses 3rem (48px) for feature grids
  const contentSpacingClasses: Record<string, string> = {
    none: 'gap-0',
    small: 'gap-2 lg:gap-4',
    medium: 'gap-4 lg:gap-6',
    large: 'gap-6 lg:gap-8',
    xlarge: 'gap-8 lg:gap-12',  // 48px - matches Brightstream design
  };
  cssClasses.push(contentSpacingClasses[dictionary['contentSpacing']] || contentSpacingClasses['medium']);

  // Margin bottom - for section headers (Brightstream uses margin-bottom: 5rem for .section-header)
  const marginBottomClasses: Record<string, string> = {
    none: '',
    small: 'mb-8',     // 2rem = 32px
    medium: 'mb-12',   // 3rem = 48px
    large: 'mb-16',    // 4rem = 64px
    xlarge: 'mb-20',   // 5rem = 80px - matches Brightstream .section-header margin-bottom
  };
  if (dictionary['marginBottom'] && dictionary['marginBottom'] !== 'none') {
    cssClasses.push(marginBottomClasses[dictionary['marginBottom']]);
  }

  // Horizontal alignment (justify-content)
  const justifyClasses: Record<string, string> = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
  };
  if (dictionary['justifyContent'] && justifyClasses[dictionary['justifyContent']]) {
    cssClasses.push(justifyClasses[dictionary['justifyContent']]);
  }

  // Vertical alignment (align-items)
  const alignClasses: Record<string, string> = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };
  if (dictionary['alignItems'] && alignClasses[dictionary['alignItems']]) {
    cssClasses.push(alignClasses[dictionary['alignItems']]);
  }

  return cssClasses.filter(Boolean);
}

/**
 * Get row background class
 */
export function getRowBackground(row: any): string {
  const dictionary = getDictionaryFromDisplaySettings(row?.displaySettings);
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
 * Get responsive breakpoint for row layout
 */
export function getRowBreakpoint(row: any): string {
  const dictionary = getDictionaryFromDisplaySettings(row?.displaySettings);
  const showAsRowFrom = dictionary['showAsRowFrom'] || 'md';

  const breakpointClasses: Record<string, string> = {
    sm: 'sm:flex-row',
    md: 'md:flex-row',
    lg: 'lg:flex-row',
    xl: 'xl:flex-row',
  };

  return breakpointClasses[showAsRowFrom] || breakpointClasses['md'];
}
