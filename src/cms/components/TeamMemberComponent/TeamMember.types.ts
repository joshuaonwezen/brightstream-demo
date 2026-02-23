import { contentType, displayTemplate } from '@optimizely/cms-sdk';

/**
 * TeamMember Content Type
 * Team member cards with circular images - Wealth Management page
 * design/Brightstream-bank/wealth.html lines 340-399
 */
export const TeamMemberContentType = contentType({
  key: 'TeamMember',
  displayName: 'Team Member',
  description: 'Team member card with circular image, name, title, and bio',
  baseType: '_component',
  sortOrder: 47,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Name: {
      type: 'string',
      format: 'shortString',
      displayName: 'Name',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
      indexingType: 'searchable',
    },
    Title: {
      type: 'string',
      format: 'shortString',
      displayName: 'Job Title',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
    Bio: {
      type: 'string',
      format: 'shortString',
      displayName: 'Biography',
      localized: true,
      group: 'content',
      sortOrder: 30,
    },
    Image: {
      type: 'contentReference',
      displayName: 'Profile Image',
      allowedTypes: ['_image'],
      group: 'content',
      sortOrder: 40,
    },
  },
});

export const DefaultTeamMemberTemplate = displayTemplate({
  key: 'DefaultTeamMember',
  displayName: 'Team Member - Default',
  contentType: 'TeamMember',
  isDefault: true,
  settings: {},
});
