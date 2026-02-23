import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const GridContentType = contentType({
  key: 'Grid',
  displayName: 'Grid',
  description: 'Multi-column grid layout for arranging content',
  baseType: '_component',
  sortOrder: 30,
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
    Columns: {
      type: 'integer',
      displayName: 'Number of Columns',
      group: 'layout',
      sortOrder: 20,
      minimum: 1,
      maximum: 6,
    },
  },
});

export const DefaultGridTemplate = displayTemplate({
  key: 'DefaultGrid',
  displayName: 'Grid - Default',
  contentType: 'Grid',
  isDefault: true,
  settings: {
    columns: {
      displayName: 'Columns',
      editor: 'select',
      sortOrder: 10,
      choices: {
        col_1: { displayName: '1 Column', sortOrder: 10 },
        col_2: { displayName: '2 Columns', sortOrder: 20 },
        col_3: { displayName: '3 Columns', sortOrder: 30 },
        col_4: { displayName: '4 Columns', sortOrder: 40 },
        col_6: { displayName: '6 Columns', sortOrder: 50 },
      },
    },
    gap: {
      displayName: 'Gap Size',
      editor: 'select',
      sortOrder: 20,
      choices: {
        small: { displayName: 'Small (16px)', sortOrder: 10 },
        medium: { displayName: 'Medium (24px)', sortOrder: 20 },
        large: { displayName: 'Large (32px)', sortOrder: 30 },
      },
    },
    variant: {
      displayName: 'Layout Variant',
      editor: 'select',
      sortOrder: 30,
      choices: {
        standard: { displayName: 'Standard Grid', sortOrder: 10 },
        bento: { displayName: 'Bento (Asymmetric)', sortOrder: 20 },
      },
    },
  },
});
