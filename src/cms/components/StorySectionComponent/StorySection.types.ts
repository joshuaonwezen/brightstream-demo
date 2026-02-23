import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const StorySectionContentType = contentType({
  key: 'StorySection',
  displayName: 'Story Section',
  description: 'Two-column "Our Story" layout with text and image - About page style',
  baseType: '_component',
  sortOrder: 130,
  compositionBehaviors: ['elementEnabled'],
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
    Body: {
      type: 'richText',
      displayName: 'Body',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
    Image: {
      type: 'contentReference',
      displayName: 'Image',
      allowedTypes: ['_image'],
      group: 'content',
      sortOrder: 30,
    },
  },
});

export const DefaultStorySectionTemplate = displayTemplate({
  key: 'DefaultStorySection',
  displayName: 'Story Section - Default',
  contentType: 'StorySection',
  isDefault: true,
  settings: {
    layout: {
      displayName: 'Layout',
      editor: 'select',
      sortOrder: 10,
      choices: {
        textLeft: { displayName: 'Text Left, Image Right', sortOrder: 10 },
        textRight: { displayName: 'Text Right, Image Left', sortOrder: 20 },
      },
    },
  },
});
