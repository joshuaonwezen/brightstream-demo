import { contentType, displayTemplate } from '@optimizely/cms-sdk';

/**
 * ArticleBody Content Type
 * Rich text article content with Brightstream typography
 * design/Brightstream-bank/article.html lines 181-259
 */
export const ArticleBodyContentType = contentType({
  key: 'ArticleBody',
  displayName: 'Article Body',
  description: 'Rich text article content with styled headings, lists, blockquotes, and highlight boxes',
  baseType: '_component',
  sortOrder: 51,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Content: {
      type: 'richText',
      displayName: 'Article Content',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
    },
    BackLink: {
      type: 'link',
      displayName: 'Back Link',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
  },
});

export const DefaultArticleBodyTemplate = displayTemplate({
  key: 'DefaultArticleBody',
  displayName: 'Article Body - Default',
  contentType: 'ArticleBody',
  isDefault: true,
  settings: {
    showBackLink: {
      displayName: 'Show Back Link',
      editor: 'select',
      sortOrder: 10,
      choices: {
        show: { displayName: 'Show', sortOrder: 10 },
        hide: { displayName: 'Hide', sortOrder: 20 },
      },
    },
    maxWidth: {
      displayName: 'Content Width',
      editor: 'select',
      sortOrder: 20,
      choices: {
        narrow: { displayName: 'Narrow (800px)', sortOrder: 10 },
        medium: { displayName: 'Medium (900px)', sortOrder: 20 },
        wide: { displayName: 'Wide (1000px)', sortOrder: 30 },
      },
    },
  },
});
