import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const TextContentType = contentType({
  key: 'Text',
  displayName: 'Text',
  description: 'Text component for headings and content',
  baseType: '_component',
  sortOrder: 90,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Content: {
      type: 'string',
      format: 'shortString',
      displayName: 'Content',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
      indexingType: 'searchable',
    },
  },
});

export const DefaultTextTemplate = displayTemplate({
  key: 'DefaultText',
  displayName: 'Text - Default',
  contentType: 'Text',
  isDefault: true,
  settings: {
    variant: {
      displayName: 'Text Style',
      editor: 'select',
      sortOrder: 10,
      choices: {
        display1: { displayName: 'Display 1 (64px)', sortOrder: 10 },
        display1Gradient: { displayName: 'Display 1 Gradient (64px)', sortOrder: 15 },
        display2: { displayName: 'Display 2 (48px)', sortOrder: 20 },
        display2Gradient: { displayName: 'Display 2 Gradient (48px)', sortOrder: 25 },
        heading1: { displayName: 'Heading 1 (36px)', sortOrder: 30 },
        heading2: { displayName: 'Heading 2 (28px)', sortOrder: 40 },
        heading3: { displayName: 'Heading 3 (20px)', sortOrder: 50 },
        sectionLabel: { displayName: 'Section Label (sage uppercase)', sortOrder: 55 },
        sectionLabelGold: { displayName: 'Section Label Gold (dark bg)', sortOrder: 56 },
        bodyLg: { displayName: 'Body Large (18px)', sortOrder: 60 },
        body: { displayName: 'Body (16px)', sortOrder: 70 },
        bodySm: { displayName: 'Body Small (14px)', sortOrder: 80 },
        badge: { displayName: 'Badge (blue pill)', sortOrder: 90 },
        badgeWhite: { displayName: 'Badge White (dark bg)', sortOrder: 95 },
      },
    },
    align: {
      displayName: 'Text Alignment',
      editor: 'select',
      sortOrder: 20,
      choices: {
        left: { displayName: 'Left', sortOrder: 10 },
        center: { displayName: 'Center', sortOrder: 20 },
        right: { displayName: 'Right', sortOrder: 30 },
      },
    },
  },
});
