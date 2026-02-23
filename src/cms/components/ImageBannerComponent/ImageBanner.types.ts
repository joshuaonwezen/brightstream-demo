import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const ImageBannerContentType = contentType({
  key: 'ImageBanner',
  displayName: 'Image Banner',
  description: 'Parallax image banner with optional text overlay - Brightstream style',
  baseType: '_component',
  sortOrder: 15,
  compositionBehaviors: ['sectionEnabled', 'elementEnabled'],
  properties: {
    Heading: {
      type: 'string',
      format: 'shortString',
      displayName: 'Heading',
      localized: true,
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
    Image: {
      type: 'contentReference',
      displayName: 'Background Image',
      allowedTypes: ['_image'],
      required: true,
      group: 'content',
      sortOrder: 30,
    },
    Links: {
      type: 'array',
      displayName: 'CTA Links',
      localized: true,
      group: 'content',
      sortOrder: 40,
      items: {
        type: 'link',
      },
    },
  },
});

export const DefaultImageBannerTemplate = displayTemplate({
  key: 'DefaultImageBanner',
  displayName: 'Image Banner - Default',
  contentType: 'ImageBanner',
  isDefault: true,
  settings: {
    height: {
      displayName: 'Height',
      editor: 'select',
      sortOrder: 10,
      choices: {
        small: { displayName: 'Small (300px)', sortOrder: 10 },
        medium: { displayName: 'Medium (450px)', sortOrder: 20 },
        large: { displayName: 'Large (600px)', sortOrder: 30 },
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
        none: { displayName: 'No Text', sortOrder: 40 },
      },
    },
    overlayStyle: {
      displayName: 'Overlay Style',
      editor: 'select',
      sortOrder: 30,
      choices: {
        gradient: { displayName: 'Gradient Overlay', sortOrder: 10 },
        solid: { displayName: 'Solid Dark', sortOrder: 20 },
        none: { displayName: 'No Overlay', sortOrder: 30 },
      },
    },
    parallaxEffect: {
      displayName: 'Parallax Effect',
      editor: 'select',
      sortOrder: 40,
      choices: {
        yes: { displayName: 'Enable', sortOrder: 10 },
        no: { displayName: 'Disable', sortOrder: 20 },
      },
    },
  },
});
