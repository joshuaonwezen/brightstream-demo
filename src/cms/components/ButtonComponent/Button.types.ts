import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const ButtonContentType = contentType({
  key: 'Button',
  displayName: 'Button',
  description: 'Button with multiple style variants',
  baseType: '_component',
  sortOrder: 70,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Text: {
      type: 'string',
      format: 'shortString',
      displayName: 'Button Text',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
    },
    Link: {
      type: 'link',
      displayName: 'Link',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
  },
});

export const DefaultButtonTemplate = displayTemplate({
  key: 'DefaultButton',
  displayName: 'Button - Default',
  contentType: 'Button',
  isDefault: true,
  settings: {
    style: {
      displayName: 'Style',
      editor: 'select',
      sortOrder: 10,
      choices: {
        gold: { displayName: 'Gold (Primary)', sortOrder: 10 },
        midnight: { displayName: 'Midnight (Dark)', sortOrder: 20 },
        outline_white: { displayName: 'Outline White', sortOrder: 30 },
        outline_midnight: { displayName: 'Outline Midnight', sortOrder: 40 },
        ghost: { displayName: 'Ghost', sortOrder: 50 },
        link: { displayName: 'Link with Arrow', sortOrder: 60 },
      },
    },
    size: {
      displayName: 'Size',
      editor: 'select',
      sortOrder: 20,
      choices: {
        sm: { displayName: 'Small', sortOrder: 10 },
        md: { displayName: 'Medium', sortOrder: 20 },
        lg: { displayName: 'Large', sortOrder: 30 },
      },
    },
  },
});
