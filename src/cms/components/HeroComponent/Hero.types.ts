import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const HeroContentType = contentType({
  key: 'Hero',
  displayName: 'Hero',
  description: 'Full-width hero section with background media and CTAs - Brightstream style',
  baseType: '_component',
  sortOrder: 10,
  compositionBehaviors: ['sectionEnabled', 'elementEnabled'],
  properties: {
    Heading: {
      type: 'string',
      format: 'shortString',
      displayName: 'Heading',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
      indexingType: 'searchable',
    },
    SubHeading: {
      type: 'string',
      format: 'shortString',
      displayName: 'Sub Heading',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
    Body: {
      type: 'richText',
      displayName: 'Body',
      localized: true,
      group: 'content',
      sortOrder: 30,
    },
    Image: {
      type: 'contentReference',
      displayName: 'Background Image',
      allowedTypes: ['_image'],
      group: 'content',
      sortOrder: 40,
    },
    Video: {
      type: 'contentReference',
      displayName: 'Background Video',
      allowedTypes: ['_video'],
      group: 'content',
      sortOrder: 50,
    },
    ImageUrl: {
      type: 'url',
      displayName: 'Background Image URL',
      description: 'External URL for background image (alternative to uploading)',
      localized: false,
      group: 'content',
      sortOrder: 45,
    },
    Links: {
      type: 'array',
      displayName: 'CTA Links',
      localized: true,
      group: 'content',
      sortOrder: 60,
      items: {
        type: 'link',
      },
    },
  },
});

export const DefaultHeroTemplate = displayTemplate({
  key: 'DefaultHero',
  displayName: 'Hero - Default',
  contentType: 'Hero',
  isDefault: true,
  settings: {
    height: {
      displayName: 'Height',
      editor: 'select',
      sortOrder: 10,
      choices: {
        small: { displayName: 'Small (50vh)', sortOrder: 10 },
        medium: { displayName: 'Medium (60vh)', sortOrder: 20 },
        banner: { displayName: 'Banner (70vh) - Image Banner style', sortOrder: 25 },
        large: { displayName: 'Full Screen (100vh)', sortOrder: 30 },
      },
    },
    textPlacement: {
      displayName: 'Text Placement',
      editor: 'select',
      sortOrder: 20,
      choices: {
        left: { displayName: 'Left', sortOrder: 10 },
        center: { displayName: 'Center', sortOrder: 20 },
        right: { displayName: 'Right', sortOrder: 30 },
      },
    },
    overlayStyle: {
      displayName: 'Overlay Style',
      editor: 'select',
      sortOrder: 30,
      choices: {
        none: { displayName: 'None', sortOrder: 10 },
        light: { displayName: 'Light (30%) - Image Banner style', sortOrder: 15 },
        tealGradient: { displayName: 'Teal Gradient - Main Hero style', sortOrder: 20 },
        dark: { displayName: 'Dark (60%)', sortOrder: 30 },
      },
    },
    // Deprecated: kept for backwards compatibility with existing content
    overlayTint: {
      displayName: 'Overlay Tint (Deprecated)',
      editor: 'select',
      sortOrder: 999,
      choices: {
        tint_0: { displayName: 'None (0%)', sortOrder: 10 },
        tint_25: { displayName: 'Light (25%)', sortOrder: 20 },
        tint_50: { displayName: 'Medium (50%)', sortOrder: 30 },
        tint_75: { displayName: 'Dark (75%)', sortOrder: 40 },
      },
    },
    backgroundEffect: {
      displayName: 'Background Effect',
      editor: 'select',
      sortOrder: 40,
      choices: {
        none: { displayName: 'None', sortOrder: 10 },
        zoom: { displayName: 'Slow Zoom', sortOrder: 20 },
        parallax: { displayName: 'Parallax', sortOrder: 30 },
      },
    },
    showScrollIndicator: {
      displayName: 'Show Scroll Indicator',
      editor: 'select',
      sortOrder: 50,
      choices: {
        yes: { displayName: 'Yes', sortOrder: 10 },
        no: { displayName: 'No', sortOrder: 20 },
      },
    },
    contentAnimation: {
      displayName: 'Content Animation',
      editor: 'select',
      sortOrder: 55,
      choices: {
        fadeInUp: { displayName: 'Fade In Up', sortOrder: 10 },
        none: { displayName: 'None', sortOrder: 20 },
      },
    },
  },
});
