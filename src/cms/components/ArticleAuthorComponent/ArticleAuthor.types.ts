import { contentType, displayTemplate } from '@optimizely/cms-sdk';

/**
 * ArticleAuthor Content Type
 * Author bio section with avatar, name, title, and description
 * design/Brightstream-bank/article.html lines 290-337
 */
export const ArticleAuthorContentType = contentType({
  key: 'ArticleAuthor',
  displayName: 'Article Author',
  description: 'Author bio section with avatar initials, name, title, and description',
  baseType: '_component',
  sortOrder: 52,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Name: {
      type: 'string',
      format: 'shortString',
      displayName: 'Author Name',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
      indexingType: 'searchable',
    },
    Initials: {
      type: 'string',
      format: 'shortString',
      displayName: 'Avatar Initials',
      localized: false,
      group: 'content',
      sortOrder: 15,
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
      displayName: 'Bio',
      localized: true,
      group: 'content',
      sortOrder: 30,
    },
    Image: {
      type: 'contentReference',
      displayName: 'Author Photo',
      allowedTypes: ['_image'],
      group: 'content',
      sortOrder: 40,
    },
  },
});

export const DefaultArticleAuthorTemplate = displayTemplate({
  key: 'DefaultArticleAuthor',
  displayName: 'Article Author - Default',
  contentType: 'ArticleAuthor',
  isDefault: true,
  settings: {
    showShareButtons: {
      displayName: 'Show Share Buttons',
      editor: 'select',
      sortOrder: 10,
      choices: {
        show: { displayName: 'Show', sortOrder: 10 },
        hide: { displayName: 'Hide', sortOrder: 20 },
      },
    },
  },
});
