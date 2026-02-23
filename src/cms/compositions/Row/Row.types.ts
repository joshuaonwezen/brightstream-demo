import { displayTemplate } from '@optimizely/cms-sdk';

export const DefaultRowTemplate = displayTemplate({
  key: 'DefaultRow',
  displayName: 'Row - Default',
  nodeType: 'row',
  isDefault: true,
  settings: {
    layoutMode: {
      displayName: 'Layout Mode',
      editor: 'select',
      sortOrder: 5,
      choices: {
        flex: { displayName: 'Flex (responsive columns)', sortOrder: 10 },
        grid2: { displayName: 'Grid - 2 Columns', sortOrder: 20 },
        grid3: { displayName: 'Grid - 3 Columns', sortOrder: 30 },
        grid4: { displayName: 'Grid - 4 Columns', sortOrder: 40 },
        // Brightstream design: repeat(auto-fit, minmax(320px, 1fr))
        gridAutoFit: { displayName: 'Grid - Auto Fit (320px min) - Features', sortOrder: 50 },
        // Products grid: repeat(auto-fit, minmax(380px, 1fr))
        gridAutoFit380: { displayName: 'Grid - Auto Fit (380px min) - Products', sortOrder: 55 },
        // Articles grid: repeat(auto-fill, minmax(350px, 1fr))
        gridAutoFitArticles: { displayName: 'Grid - Auto Fill (350px min) - Articles', sortOrder: 57 },
        // Business features: 2-column fixed grid
        gridBusinessFeatures: { displayName: 'Grid - 2 Fixed Columns - Business Features', sortOrder: 60 },
        // Wealth Management page grids
        gridWealthServices: { displayName: 'Grid - Wealth Services (350px min)', sortOrder: 70 },
        gridWealthApproach: { displayName: 'Grid - Wealth Approach (3 cols)', sortOrder: 80 },
        gridWealthTeam: { displayName: 'Grid - Wealth Team (280px min)', sortOrder: 90 },
      },
    },
    contentSpacing: {
      displayName: 'Content Spacing (Gap)',
      editor: 'select',
      sortOrder: 10,
      choices: {
        none: { displayName: 'None', sortOrder: 10 },
        small: { displayName: 'Small (gap-2)', sortOrder: 20 },
        medium: { displayName: 'Medium (gap-4)', sortOrder: 30 },
        large: { displayName: 'Large (gap-8)', sortOrder: 40 },
        xlarge: { displayName: 'Extra Large (gap-12) - 48px', sortOrder: 50 },
      },
    },
    justifyContent: {
      displayName: 'Horizontal Alignment',
      editor: 'select',
      sortOrder: 20,
      choices: {
        start: { displayName: 'Start', sortOrder: 10 },
        center: { displayName: 'Center', sortOrder: 20 },
        end: { displayName: 'End', sortOrder: 30 },
        between: { displayName: 'Space Between', sortOrder: 40 },
      },
    },
    alignItems: {
      displayName: 'Vertical Alignment',
      editor: 'select',
      sortOrder: 30,
      choices: {
        start: { displayName: 'Top', sortOrder: 10 },
        center: { displayName: 'Center', sortOrder: 20 },
        end: { displayName: 'Bottom', sortOrder: 30 },
        stretch: { displayName: 'Stretch', sortOrder: 40 },
      },
    },
    backgroundColor: {
      displayName: 'Background Color',
      editor: 'select',
      sortOrder: 40,
      choices: {
        transparent: { displayName: 'Transparent', sortOrder: 10 },
        base_100: { displayName: 'White', sortOrder: 20 },
        base_200: { displayName: 'Light Gray', sortOrder: 30 },
        primary: { displayName: 'Primary (Blue)', sortOrder: 40 },
      },
    },
    showAsRowFrom: {
      displayName: 'Show as Row From',
      editor: 'select',
      sortOrder: 50,
      choices: {
        sm: { displayName: 'Small screens (640px)', sortOrder: 10 },
        md: { displayName: 'Medium screens (768px)', sortOrder: 20 },
        lg: { displayName: 'Large screens (1024px)', sortOrder: 30 },
        xl: { displayName: 'Extra large (1280px)', sortOrder: 40 },
      },
    },
    marginBottom: {
      displayName: 'Margin Bottom',
      editor: 'select',
      sortOrder: 60,
      choices: {
        none: { displayName: 'None', sortOrder: 10 },
        small: { displayName: 'Small (mb-8 = 2rem)', sortOrder: 20 },
        medium: { displayName: 'Medium (mb-12 = 3rem)', sortOrder: 30 },
        large: { displayName: 'Large (mb-16 = 4rem)', sortOrder: 40 },
        xlarge: { displayName: 'XLarge (mb-20 = 5rem) - Section Header', sortOrder: 50 },
      },
    },
  },
});

/**
 * Background Image Row Template
 * Row with background image, overlay, and content on top
 * Perfect for hero sections, banners, and feature highlights
 *
 * USAGE: Add an Image component as the FIRST element in the FIRST column.
 * This image will be used as the background. All other content renders on top.
 */
export const BackgroundImageRowTemplate = displayTemplate({
  key: 'BackgroundImageRow',
  displayName: 'Row - Background Image',
  nodeType: 'row',
  isDefault: false,
  settings: {
    // Background image settings (image comes from first Image component in content)
    backgroundPosition: {
      displayName: 'Image Position',
      editor: 'select',
      sortOrder: 20,
      choices: {
        center: { displayName: 'Center', sortOrder: 10 },
        top: { displayName: 'Top', sortOrder: 20 },
        bottom: { displayName: 'Bottom', sortOrder: 30 },
        left: { displayName: 'Left', sortOrder: 40 },
        right: { displayName: 'Right', sortOrder: 50 },
      },
    },
    backgroundSize: {
      displayName: 'Image Sizing',
      editor: 'select',
      sortOrder: 30,
      choices: {
        cover: { displayName: 'Cover (fill area)', sortOrder: 10 },
        contain: { displayName: 'Contain (show full image)', sortOrder: 20 },
        auto: { displayName: 'Auto (natural size)', sortOrder: 30 },
      },
    },
    // Overlay settings
    overlayType: {
      displayName: 'Overlay Type',
      editor: 'select',
      sortOrder: 40,
      choices: {
        none: { displayName: 'None', sortOrder: 10 },
        dark: { displayName: 'Dark', sortOrder: 20 },
        light: { displayName: 'Light', sortOrder: 30 },
        gradientLeft: { displayName: 'Gradient (Left to Right)', sortOrder: 40 },
        gradientBottom: { displayName: 'Gradient (Top to Bottom)', sortOrder: 50 },
      },
    },
    overlayOpacity: {
      displayName: 'Overlay Intensity',
      editor: 'select',
      sortOrder: 50,
      choices: {
        light: { displayName: 'Light (25%)', sortOrder: 10 },
        medium: { displayName: 'Medium (50%)', sortOrder: 20 },
        heavy: { displayName: 'Heavy (75%)', sortOrder: 30 },
        veryHeavy: { displayName: 'Very Heavy (90%)', sortOrder: 40 },
      },
    },
    // Height settings
    minHeight: {
      displayName: 'Minimum Height',
      editor: 'select',
      sortOrder: 60,
      choices: {
        auto: { displayName: 'Auto (content height)', sortOrder: 10 },
        screen50: { displayName: '50% Screen', sortOrder: 20 },
        screen75: { displayName: '75% Screen', sortOrder: 30 },
        screen95: { displayName: '95% Screen (Hero)', sortOrder: 40 },
        screenFull: { displayName: 'Full Screen', sortOrder: 50 },
      },
    },
    // Content alignment
    contentAlign: {
      displayName: 'Content Vertical Alignment',
      editor: 'select',
      sortOrder: 70,
      choices: {
        start: { displayName: 'Top', sortOrder: 10 },
        center: { displayName: 'Center', sortOrder: 20 },
        end: { displayName: 'Bottom', sortOrder: 30 },
      },
    },
    // Content layout
    contentWidth: {
      displayName: 'Content Width',
      editor: 'select',
      sortOrder: 75,
      choices: {
        full: { displayName: 'Full Width', sortOrder: 10 },
        container: { displayName: 'Contained (max-width)', sortOrder: 20 },
        narrow: { displayName: 'Narrow (max-w-4xl)', sortOrder: 30 },
      },
    },
    contentSpacing: {
      displayName: 'Column Gap',
      editor: 'select',
      sortOrder: 80,
      choices: {
        none: { displayName: 'None', sortOrder: 10 },
        small: { displayName: 'Small', sortOrder: 20 },
        medium: { displayName: 'Medium', sortOrder: 30 },
        large: { displayName: 'Large', sortOrder: 40 },
        xlarge: { displayName: 'Extra Large', sortOrder: 50 },
      },
    },
    contentPadding: {
      displayName: 'Vertical Padding',
      editor: 'select',
      sortOrder: 90,
      choices: {
        default: { displayName: 'Default', sortOrder: 10 },
        small: { displayName: 'Small', sortOrder: 20 },
        large: { displayName: 'Large', sortOrder: 30 },
        none: { displayName: 'None', sortOrder: 40 },
      },
    },
  },
});
