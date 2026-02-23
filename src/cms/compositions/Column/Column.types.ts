import { displayTemplate } from '@optimizely/cms-sdk';

export const DefaultColumnTemplate = displayTemplate({
  key: 'DefaultColumn',
  displayName: 'Column - Default',
  nodeType: 'column',
  isDefault: true,
  settings: {
    gridSpan: {
      displayName: 'Column Width',
      editor: 'select',
      sortOrder: 10,
      choices: {
        auto: { displayName: 'Auto (Equal Width)', sortOrder: 10 },
        span3: { displayName: '1/4 Width (3 cols)', sortOrder: 20 },
        span4: { displayName: '1/3 Width (4 cols)', sortOrder: 30 },
        span6: { displayName: '1/2 Width (6 cols)', sortOrder: 40 },
        span8: { displayName: '2/3 Width (8 cols)', sortOrder: 50 },
        span9: { displayName: '3/4 Width (9 cols)', sortOrder: 60 },
        span12: { displayName: 'Full Width (12 cols)', sortOrder: 70 },
      },
    },
    contentSpacing: {
      displayName: 'Item Spacing',
      editor: 'select',
      sortOrder: 20,
      choices: {
        none: { displayName: 'None', sortOrder: 10 },
        small: { displayName: 'Small', sortOrder: 20 },
        medium: { displayName: 'Medium', sortOrder: 30 },
        large: { displayName: 'Large', sortOrder: 40 },
      },
    },
    justifyContent: {
      displayName: 'Horizontal Alignment',
      editor: 'select',
      sortOrder: 30,
      choices: {
        start: { displayName: 'Start', sortOrder: 10 },
        center: { displayName: 'Center', sortOrder: 20 },
        end: { displayName: 'End', sortOrder: 30 },
      },
    },
    backgroundColor: {
      displayName: 'Background Color',
      editor: 'select',
      sortOrder: 40,
      choices: {
        transparent: { displayName: 'Transparent', sortOrder: 10 },
        base_100: { displayName: 'White', sortOrder: 20 },
        base_200: { displayName: 'Light Gray', sortOrder: 30 },
      },
    },
    flexDirection: {
      displayName: 'Layout Direction',
      editor: 'select',
      sortOrder: 15,
      choices: {
        column: { displayName: 'Vertical (Stack)', sortOrder: 10 },
        row: { displayName: 'Horizontal (Side-by-Side)', sortOrder: 20 },
      },
    },
    maxWidth: {
      displayName: 'Content Max Width',
      editor: 'select',
      sortOrder: 50,
      choices: {
        none: { displayName: 'None (Full Width)', sortOrder: 10 },
        narrow: { displayName: 'Narrow (700px) - Section Headers', sortOrder: 20 },
        medium: { displayName: 'Medium (900px)', sortOrder: 30 },
        wide: { displayName: 'Wide (1100px)', sortOrder: 40 },
      },
    },
  },
});
