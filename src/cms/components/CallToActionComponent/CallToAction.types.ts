import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const CallToActionContentType = contentType({
  key: 'CallToAction',
  displayName: 'Call To Action',
  description: 'Conversion-focused section with prominent buttons',
  baseType: '_component',
  sortOrder: 40,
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

export const DefaultCallToActionTemplate = displayTemplate({
  key: 'DefaultCallToAction',
  displayName: 'Call To Action - Default',
  contentType: 'CallToAction',
  isDefault: true,
  settings: {
    background: {
      displayName: 'Background',
      editor: 'select',
      sortOrder: 10,
      choices: {
        gradient: { displayName: 'Gradient (Midnight → Teal)', sortOrder: 10 },
        midnight: { displayName: 'Midnight', sortOrder: 20 },
        navy: { displayName: 'Navy', sortOrder: 30 },
        cream: { displayName: 'Cream', sortOrder: 40 },
        white: { displayName: 'White', sortOrder: 50 },
      },
    },
    alignment: {
      displayName: 'Text Alignment',
      editor: 'select',
      sortOrder: 20,
      choices: {
        left: { displayName: 'Left', sortOrder: 10 },
        center: { displayName: 'Center', sortOrder: 20 },
        right: { displayName: 'Right', sortOrder: 30 },
      },
    },
    size: {
      displayName: 'Size',
      editor: 'select',
      sortOrder: 15,
      choices: {
        compact: { displayName: 'Compact', sortOrder: 10 },
        default: { displayName: 'Default', sortOrder: 20 },
        large: { displayName: 'Large', sortOrder: 30 },
      },
    },
    showDecorative: {
      displayName: 'Decorative Elements',
      editor: 'select',
      sortOrder: 25,
      choices: {
        yes: { displayName: 'Show', sortOrder: 10 },
        no: { displayName: 'Hide', sortOrder: 20 },
      },
    },
  },
});
