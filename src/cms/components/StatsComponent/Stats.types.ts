import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const StatItemContentType = contentType({
  key: 'StatItem',
  displayName: 'Stat Item',
  description: 'Individual statistic with value and label',
  baseType: '_component',
  sortOrder: 121,
  properties: {
    Value: {
      type: 'string',
      format: 'shortString',
      displayName: 'Value',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
    },
    Label: {
      type: 'string',
      format: 'shortString',
      displayName: 'Label',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 20,
    },
  },
});

export const StatsContentType = contentType({
  key: 'Stats',
  displayName: 'Stats',
  description: 'Statistics display with key metrics (up to 6 stats)',
  baseType: '_component',
  sortOrder: 120,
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
    // Stat 1
    Stat1Value: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 1 - Value',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
    Stat1Label: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 1 - Label',
      localized: true,
      group: 'content',
      sortOrder: 21,
    },
    // Stat 2
    Stat2Value: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 2 - Value',
      localized: true,
      group: 'content',
      sortOrder: 30,
    },
    Stat2Label: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 2 - Label',
      localized: true,
      group: 'content',
      sortOrder: 31,
    },
    // Stat 3
    Stat3Value: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 3 - Value',
      localized: true,
      group: 'content',
      sortOrder: 40,
    },
    Stat3Label: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 3 - Label',
      localized: true,
      group: 'content',
      sortOrder: 41,
    },
    // Stat 4
    Stat4Value: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 4 - Value',
      localized: true,
      group: 'content',
      sortOrder: 50,
    },
    Stat4Label: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 4 - Label',
      localized: true,
      group: 'content',
      sortOrder: 51,
    },
    // Stat 5
    Stat5Value: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 5 - Value',
      localized: true,
      group: 'content',
      sortOrder: 60,
    },
    Stat5Label: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 5 - Label',
      localized: true,
      group: 'content',
      sortOrder: 61,
    },
    // Stat 6
    Stat6Value: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 6 - Value',
      localized: true,
      group: 'content',
      sortOrder: 70,
    },
    Stat6Label: {
      type: 'string',
      format: 'shortString',
      displayName: 'Stat 6 - Label',
      localized: true,
      group: 'content',
      sortOrder: 71,
    },
  },
});

export const DefaultStatsTemplate = displayTemplate({
  key: 'DefaultStats',
  displayName: 'Stats - Default',
  contentType: 'Stats',
  isDefault: true,
  settings: {
    layout: {
      displayName: 'Layout',
      editor: 'select',
      sortOrder: 10,
      choices: {
        horizontal: { displayName: 'Horizontal Row', sortOrder: 10 },
        vertical: { displayName: 'Vertical Stack', sortOrder: 20 },
        grid: { displayName: 'Grid (2x2)', sortOrder: 30 },
        cardGrid: { displayName: 'Card Grid (Brightstream)', sortOrder: 35 },
        aboutStats: { displayName: 'About Stats (6-column grid)', sortOrder: 38 },
        centered: { displayName: 'Centered Row', sortOrder: 40 },
      },
    },
    size: {
      displayName: 'Text Size',
      editor: 'select',
      sortOrder: 20,
      choices: {
        small: { displayName: 'Small', sortOrder: 10 },
        medium: { displayName: 'Medium', sortOrder: 20 },
        large: { displayName: 'Large', sortOrder: 30 },
        hero: { displayName: 'Hero (Extra Large)', sortOrder: 40 },
      },
    },
    theme: {
      displayName: 'Theme',
      editor: 'select',
      sortOrder: 5,
      choices: {
        dark: { displayName: 'Dark (Midnight)', sortOrder: 10 },
        light: { displayName: 'Light (Cream)', sortOrder: 20 },
      },
    },
    showDividers: {
      displayName: 'Show Dividers',
      editor: 'select',
      sortOrder: 30,
      choices: {
        yes: { displayName: 'Yes', sortOrder: 10 },
        no: { displayName: 'No', sortOrder: 20 },
      },
    },
  },
});
