/**
 * Display Settings Utility - Story 2.3
 * Transforms CMS display settings to Tailwind classes
 */

// Base types
export interface DisplaySettings {
  spacing?: 'none' | 'small' | 'medium' | 'large';
  background?: 'default' | 'primary' | 'secondary' | 'accent' | 'neutral';
  textAlign?: 'left' | 'center' | 'right';
  [key: string]: string | undefined;
}

// Mapping objects
const spacingMap: Record<string, string> = {
  none: 'p-0',
  small: 'p-4',
  medium: 'p-8',
  large: 'p-16',
};

const verticalSpacingMap: Record<string, string> = {
  none: 'py-0',
  small: 'py-8',
  medium: 'py-16',
  large: 'py-24',
};

const backgroundMap: Record<string, string> = {
  default: 'bg-base-100',
  base_100: 'bg-base-100',
  base_200: 'bg-base-200',
  base_300: 'bg-base-300',
  primary: 'bg-primary text-primary-content',
  secondary: 'bg-secondary text-secondary-content',
  accent: 'bg-accent text-accent-content',
  neutral: 'bg-neutral text-neutral-content',
  transparent: '',
};

const textAlignMap: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const gapMap: Record<string, string> = {
  none: 'gap-0',
  small: 'gap-2',
  medium: 'gap-4',
  large: 'gap-8',
};

/**
 * Generic display settings transformer
 */
export function getDisplayStyles(settings: DisplaySettings = {}): string {
  const classes: string[] = [];

  if (settings.spacing && spacingMap[settings.spacing]) {
    classes.push(spacingMap[settings.spacing]);
  }

  if (settings.background && backgroundMap[settings.background]) {
    classes.push(backgroundMap[settings.background]);
  }

  if (settings.textAlign && textAlignMap[settings.textAlign]) {
    classes.push(textAlignMap[settings.textAlign]);
  }

  return classes.join(' ');
}

/**
 * Section-specific styles
 */
export interface SectionDisplaySettings extends DisplaySettings {
  paddingTop?: 'none' | 'small' | 'medium' | 'large';
  paddingBottom?: 'none' | 'small' | 'medium' | 'large';
  maxWidth?: 'full' | 'container' | 'narrow' | 'wide';
  gridWidth?: 'default' | 'full' | 'wide' | 'narrow';
  vSpacing?: 'default' | 'small' | 'large' | 'none';
  sectionColor?: string;
}

export function getSectionStyles(settings: SectionDisplaySettings = {}): string {
  const classes: string[] = [];

  // Vertical padding
  const vSpacing = settings.vSpacing || settings.spacing || 'medium';
  const vSpacingClasses: Record<string, string> = {
    default: 'py-16',
    none: 'py-0',
    small: 'py-8',
    medium: 'py-16',
    large: 'py-24',
  };
  classes.push(vSpacingClasses[vSpacing] || vSpacingClasses['default']);

  // Grid width
  const gridWidth = settings.gridWidth || settings.maxWidth || 'default';
  const gridWidthClasses: Record<string, string> = {
    default: 'container mx-auto px-4',
    full: 'w-full',
    wide: 'max-w-7xl mx-auto px-4',
    narrow: 'max-w-4xl mx-auto px-4',
    container: 'max-w-7xl mx-auto px-4',
  };
  classes.push(gridWidthClasses[gridWidth] || gridWidthClasses['default']);

  return classes.join(' ');
}

/**
 * Row-specific styles
 */
export interface RowDisplaySettings extends DisplaySettings {
  gap?: 'none' | 'small' | 'medium' | 'large';
  contentSpacing?: 'none' | 'small' | 'medium' | 'large';
  alignItems?: 'start' | 'center' | 'end' | 'stretch';
  justifyContent?: 'start' | 'center' | 'end' | 'between';
  showAsRowFrom?: 'sm' | 'md' | 'lg' | 'xl';
}

export function getRowStyles(settings: RowDisplaySettings = {}): string {
  const classes: string[] = [];

  // Gap / Content spacing
  const gap = settings.contentSpacing || settings.gap || 'medium';
  if (gapMap[gap]) {
    classes.push(gapMap[gap]);
  }

  // Vertical alignment
  const alignMap: Record<string, string> = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };
  if (settings.alignItems && alignMap[settings.alignItems]) {
    classes.push(alignMap[settings.alignItems]);
  }

  // Horizontal alignment
  const justifyMap: Record<string, string> = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
  };
  if (settings.justifyContent && justifyMap[settings.justifyContent]) {
    classes.push(justifyMap[settings.justifyContent]);
  }

  return classes.join(' ');
}

/**
 * Column-specific styles
 */
export interface ColumnDisplaySettings extends DisplaySettings {
  span?: string;
  gridSpan?: string;
  offset?: string;
  order?: string;
  contentSpacing?: 'none' | 'small' | 'medium' | 'large';
  justifyContent?: 'start' | 'center' | 'end';
}

export function getColumnStyles(settings: ColumnDisplaySettings = {}): string {
  const classes: string[] = [];

  // Grid span (handled via specific classes)
  const gridSpan = settings.gridSpan || settings.span;
  if (gridSpan) {
    const spanClasses: Record<string, string> = {
      auto: 'flex-1',
      span1: 'md:w-1/12',
      span2: 'md:w-2/12',
      span3: 'md:w-3/12',
      span4: 'md:w-4/12',
      span5: 'md:w-5/12',
      span6: 'md:w-6/12',
      span7: 'md:w-7/12',
      span8: 'md:w-8/12',
      span9: 'md:w-9/12',
      span10: 'md:w-10/12',
      span11: 'md:w-11/12',
      span12: 'w-full',
    };
    if (spanClasses[gridSpan]) {
      classes.push(spanClasses[gridSpan]);
    }
  }

  // Content spacing within column
  const contentSpacing = settings.contentSpacing;
  if (contentSpacing && gapMap[contentSpacing]) {
    classes.push(gapMap[contentSpacing]);
  }

  // Text alignment
  if (settings.textAlign && textAlignMap[settings.textAlign]) {
    classes.push(textAlignMap[settings.textAlign]);
  }

  // Horizontal alignment
  const justifyMap: Record<string, string> = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
  };
  if (settings.justifyContent && justifyMap[settings.justifyContent]) {
    classes.push(justifyMap[settings.justifyContent]);
  }

  return classes.join(' ');
}

/**
 * Hero-specific styles
 */
export interface HeroDisplaySettings extends DisplaySettings {
  height?: 'small' | 'medium' | 'large';
  textPlacement?: 'left' | 'center' | 'right';
  overlayTint?: number;
}

export function getHeroStyles(settings: HeroDisplaySettings = {}): {
  containerClasses: string;
  contentClasses: string;
  overlayOpacity: number;
} {
  const containerClasses: string[] = ['relative', 'overflow-hidden'];
  const contentClasses: string[] = ['relative', 'z-10'];

  // Height
  const heightMap: Record<string, string> = {
    small: 'min-h-[50vh]',
    medium: 'min-h-[70vh]',
    large: 'min-h-[90vh]',
  };
  const height = settings.height || 'medium';
  containerClasses.push(heightMap[height] || heightMap.medium);

  // Text placement
  const placementMap: Record<string, string> = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
  };
  const placement = settings.textPlacement || 'center';
  contentClasses.push(placementMap[placement] || placementMap.center);

  // Overlay opacity (0-100)
  const overlayOpacity = settings.overlayTint ?? 50;

  return {
    containerClasses: containerClasses.join(' '),
    contentClasses: contentClasses.join(' '),
    overlayOpacity,
  };
}

/**
 * Card-specific styles
 */
export interface CardDisplaySettings extends DisplaySettings {
  layout?: 'text-below' | 'text-above' | 'text-left' | 'text-right' | 'overlay';
  hoverEffect?: 'none' | 'zoom' | 'subtle';
}

export function getCardStyles(settings: CardDisplaySettings = {}): {
  containerClasses: string;
  imageClasses: string;
  hoverClasses: string;
} {
  const layout = settings.layout || 'text-below';
  const hoverEffect = settings.hoverEffect || 'subtle';

  let containerClasses = 'rounded-lg overflow-hidden bg-base-100 shadow-md';
  let imageClasses = '';
  let hoverClasses = '';

  // Layout
  if (layout === 'text-left' || layout === 'text-right') {
    containerClasses += ' flex flex-col md:flex-row';
    if (layout === 'text-right') {
      containerClasses += ' md:flex-row-reverse';
    }
  }

  // Hover effects
  if (hoverEffect === 'zoom') {
    imageClasses = 'transition-transform duration-200 group-hover:scale-105';
  } else if (hoverEffect === 'subtle') {
    hoverClasses = 'transition-all duration-150 hover:-translate-y-1 hover:shadow-lg';
  }

  return {
    containerClasses,
    imageClasses,
    hoverClasses,
  };
}

/**
 * Grid-specific styles
 */
export interface GridDisplaySettings extends DisplaySettings {
  columns?: 1 | 2 | 3 | 4 | 6;
  gap?: 'small' | 'medium' | 'large';
  variant?: 'standard' | 'bento';
}

export function getGridStyles(settings: GridDisplaySettings = {}): string {
  const classes: string[] = ['grid'];

  // Columns
  const columns = settings.columns || 3;
  const columnMap: Record<number, string> = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
  };
  classes.push(columnMap[columns] || columnMap[3]);

  // Gap
  const gap = settings.gap || 'medium';
  if (gapMap[gap]) {
    classes.push(gapMap[gap]);
  }

  return classes.join(' ');
}

/**
 * Get background color class from dictionary
 */
export function getBackgroundColorClass(colorValue: string | undefined): string {
  if (!colorValue) return '';
  return backgroundMap[colorValue] || '';
}
