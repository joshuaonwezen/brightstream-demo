import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const DividerContentType = contentType({
  key: 'Divider',
  displayName: 'Divider',
  description: 'Visual separator between content sections',
  baseType: '_component',
  sortOrder: 100,
  compositionBehaviors: ['elementEnabled'],
  properties: {},
});

export const DefaultDividerTemplate = displayTemplate({
  key: 'DefaultDivider',
  displayName: 'Divider - Default',
  contentType: 'Divider',
  isDefault: true,
  settings: {
    style: {
      displayName: 'Line Style',
      editor: 'select',
      sortOrder: 10,
      choices: {
        solid: { displayName: 'Solid Line', sortOrder: 10 },
        dashed: { displayName: 'Dashed Line', sortOrder: 20 },
        gradient: { displayName: 'Gradient (Gold)', sortOrder: 30 },
      },
    },
    spacing: {
      displayName: 'Vertical Spacing',
      editor: 'select',
      sortOrder: 20,
      choices: {
        small: { displayName: 'Small (16px)', sortOrder: 10 },
        medium: { displayName: 'Medium (32px)', sortOrder: 20 },
        large: { displayName: 'Large (48px)', sortOrder: 30 },
      },
    },
  },
});
