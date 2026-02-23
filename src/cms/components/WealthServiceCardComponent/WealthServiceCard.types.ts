import { contentType, displayTemplate } from '@optimizely/cms-sdk';

/**
 * WealthServiceCard Content Type
 * Dark gradient service cards with feature lists - Wealth Management page
 * design/Brightstream-bank/wealth.html lines 224-271
 */
export const WealthServiceCardContentType = contentType({
  key: 'WealthServiceCard',
  displayName: 'Wealth Service Card',
  description: 'Dark gradient service card with feature list for Wealth Management page',
  baseType: '_component',
  sortOrder: 45,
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
    Description: {
      type: 'string',
      format: 'shortString',
      displayName: 'Description',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
    Features: {
      type: 'richText',
      displayName: 'Features List',
      localized: true,
      group: 'content',
      sortOrder: 30,
    },
  },
});

export const DefaultWealthServiceCardTemplate = displayTemplate({
  key: 'DefaultWealthServiceCard',
  displayName: 'Wealth Service Card - Default',
  contentType: 'WealthServiceCard',
  isDefault: true,
  settings: {
    hoverEffect: {
      displayName: 'Hover Effect',
      editor: 'select',
      sortOrder: 10,
      choices: {
        lift: { displayName: 'Lift + Shadow', sortOrder: 10 },
        none: { displayName: 'None', sortOrder: 20 },
      },
    },
  },
});
