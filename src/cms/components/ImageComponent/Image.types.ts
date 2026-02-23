import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const ImageContentType = contentType({
  key: 'Image',
  displayName: 'Image',
  description: 'Optimized image with lazy loading',
  baseType: '_component',
  sortOrder: 80,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    AltText: {
      type: 'string',
      format: 'shortString',
      displayName: 'Alt Text',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
      indexingType: 'searchable',
    },
    Image: {
      type: 'contentReference',
      displayName: 'Image',
      allowedTypes: ['_image'],
      group: 'content',
      sortOrder: 20,
    },
  },
});

export const DefaultImageTemplate = displayTemplate({
  key: 'DefaultImage',
  displayName: 'Image - Default',
  contentType: 'Image',
  isDefault: true,
  settings: {
    aspectRatio: {
      displayName: 'Aspect Ratio',
      editor: 'select',
      sortOrder: 10,
      choices: {
        auto: { displayName: 'Auto (Natural)', sortOrder: 10 },
        ratio_16x9: { displayName: '16:9 (Widescreen)', sortOrder: 20 },
        ratio_4x3: { displayName: '4:3 (Standard)', sortOrder: 30 },
        ratio_1x1: { displayName: '1:1 (Square)', sortOrder: 40 },
        ratio_3x4: { displayName: '3:4 (Portrait)', sortOrder: 50 },
      },
    },
    loading: {
      displayName: 'Loading Behavior',
      editor: 'select',
      sortOrder: 20,
      choices: {
        lazy: { displayName: 'Lazy Load', sortOrder: 10 },
        eager: { displayName: 'Eager Load', sortOrder: 20 },
      },
    },
    maxWidth: {
      displayName: 'Max Width',
      editor: 'select',
      sortOrder: 30,
      choices: {
        full: { displayName: 'Full Width', sortOrder: 10 },
        phone: { displayName: 'Phone Mockup (280px)', sortOrder: 15 },
        max_xs: { displayName: 'Extra Small (320px)', sortOrder: 20 },
        max_sm: { displayName: 'Small (384px)', sortOrder: 30 },
        max_md: { displayName: 'Medium (448px)', sortOrder: 40 },
        max_lg: { displayName: 'Large (512px)', sortOrder: 50 },
        max_xl: { displayName: 'Extra Large (576px)', sortOrder: 60 },
      },
    },
  },
});
