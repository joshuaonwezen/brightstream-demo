import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const CarouselContentType = contentType({
  key: 'Carousel',
  displayName: 'Carousel',
  description: 'Sliding content carousel for testimonials and highlights',
  baseType: '_component',
  sortOrder: 50,
  compositionBehaviors: ['elementEnabled'],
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
  },
});

export const DefaultCarouselTemplate = displayTemplate({
  key: 'DefaultCarousel',
  displayName: 'Carousel - Default',
  contentType: 'Carousel',
  isDefault: true,
  settings: {
    autoPlay: {
      displayName: 'Auto Play',
      editor: 'select',
      sortOrder: 10,
      choices: {
        true: { displayName: 'Enabled', sortOrder: 10 },
        false: { displayName: 'Disabled', sortOrder: 20 },
      },
    },
    showDots: {
      displayName: 'Show Navigation Dots',
      editor: 'select',
      sortOrder: 20,
      choices: {
        true: { displayName: 'Show', sortOrder: 10 },
        false: { displayName: 'Hide', sortOrder: 20 },
      },
    },
    showArrows: {
      displayName: 'Show Navigation Arrows',
      editor: 'select',
      sortOrder: 30,
      choices: {
        true: { displayName: 'Show', sortOrder: 10 },
        false: { displayName: 'Hide', sortOrder: 20 },
      },
    },
  },
});
