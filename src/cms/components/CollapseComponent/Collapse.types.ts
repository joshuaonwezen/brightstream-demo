import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const CollapseItemContentType = contentType({
  key: 'CollapseItem',
  displayName: 'Collapse Item',
  description: 'Individual accordion item with title and body',
  baseType: '_component',
  sortOrder: 61,
  properties: {
    Title: {
      type: 'string',
      format: 'shortString',
      displayName: 'Title',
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
  },
});

export const CollapseContentType = contentType({
  key: 'Collapse',
  displayName: 'Collapse/Accordion',
  description: 'Expandable FAQ sections with smooth animations',
  baseType: '_component',
  sortOrder: 60,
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

export const DefaultCollapseTemplate = displayTemplate({
  key: 'DefaultCollapse',
  displayName: 'Collapse - Default',
  contentType: 'Collapse',
  isDefault: true,
  settings: {
    allowMultiple: {
      displayName: 'Allow Multiple Open',
      editor: 'select',
      sortOrder: 10,
      choices: {
        false: { displayName: 'Single Item Only', sortOrder: 10 },
        true: { displayName: 'Multiple Items', sortOrder: 20 },
      },
    },
    defaultOpen: {
      displayName: 'Default Open',
      editor: 'select',
      sortOrder: 20,
      choices: {
        none: { displayName: 'All Collapsed', sortOrder: 10 },
        first: { displayName: 'First Item Open', sortOrder: 20 },
      },
    },
  },
});
