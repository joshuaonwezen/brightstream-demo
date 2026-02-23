import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const ParagraphContentType = contentType({
  key: 'Paragraph',
  displayName: 'Paragraph',
  description: 'Rich text paragraph content',
  baseType: '_component',
  sortOrder: 91,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Body: {
      type: 'richText',
      displayName: 'Body',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
      indexingType: 'searchable',
    },
  },
});

export const DefaultParagraphTemplate = displayTemplate({
  key: 'DefaultParagraph',
  displayName: 'Paragraph - Default',
  contentType: 'Paragraph',
  isDefault: true,
  settings: {
    maxWidth: {
      displayName: 'Max Width',
      editor: 'select',
      sortOrder: 10,
      choices: {
        full: { displayName: 'Full Width', sortOrder: 10 },
        prose: { displayName: 'Prose (65ch)', sortOrder: 20 },
        narrow: { displayName: 'Narrow (45ch)', sortOrder: 30 },
      },
    },
  },
});
