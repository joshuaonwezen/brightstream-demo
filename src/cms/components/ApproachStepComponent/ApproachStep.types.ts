import { contentType, displayTemplate } from '@optimizely/cms-sdk';

/**
 * ApproachStep Content Type
 * Numbered process steps with gradient circles - Wealth Management page
 * design/Brightstream-bank/wealth.html lines 293-339
 */
export const ApproachStepContentType = contentType({
  key: 'ApproachStep',
  displayName: 'Approach Step',
  description: 'Numbered process step with gradient circle for process/approach sections',
  baseType: '_component',
  sortOrder: 46,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    StepNumber: {
      type: 'string',
      format: 'shortString',
      displayName: 'Step Number',
      localized: false,
      required: true,
      group: 'content',
      sortOrder: 10,
    },
    Heading: {
      type: 'string',
      format: 'shortString',
      displayName: 'Heading',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 20,
      indexingType: 'searchable',
    },
    Description: {
      type: 'string',
      format: 'shortString',
      displayName: 'Description',
      localized: true,
      group: 'content',
      sortOrder: 30,
    },
  },
});

export const DefaultApproachStepTemplate = displayTemplate({
  key: 'DefaultApproachStep',
  displayName: 'Approach Step - Default',
  contentType: 'ApproachStep',
  isDefault: true,
  settings: {},
});
