import { contentType, displayTemplate } from '@optimizely/cms-sdk';

/**
 * ArticleHero Content Type
 * Full-width hero for article detail pages with image background, category badge, title, and meta
 * design/Brightstream-bank/article.html lines 112-179
 */
export const ArticleHeroContentType = contentType({
  key: 'ArticleHero',
  displayName: 'Article Hero',
  description: 'Full-width hero section for article detail pages with background image overlay',
  baseType: '_component',
  sortOrder: 50,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Heading: {
      type: 'string',
      format: 'shortString',
      displayName: 'Article Title',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
      indexingType: 'searchable',
    },
    Category: {
      type: 'string',
      format: 'shortString',
      displayName: 'Category',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
    PublishDate: {
      type: 'string',
      format: 'shortString',
      displayName: 'Publish Date',
      localized: true,
      group: 'content',
      sortOrder: 30,
    },
    ReadTime: {
      type: 'string',
      format: 'shortString',
      displayName: 'Read Time',
      localized: true,
      group: 'content',
      sortOrder: 40,
    },
    AuthorName: {
      type: 'string',
      format: 'shortString',
      displayName: 'Author Name',
      localized: true,
      group: 'content',
      sortOrder: 50,
    },
    Image: {
      type: 'contentReference',
      displayName: 'Background Image',
      allowedTypes: ['_image'],
      group: 'content',
      sortOrder: 60,
    },
    ImageUrl: {
      type: 'string',
      format: 'shortString',
      displayName: 'External Image URL',
      localized: false,
      group: 'content',
      sortOrder: 65,
    },
  },
});

export const DefaultArticleHeroTemplate = displayTemplate({
  key: 'DefaultArticleHero',
  displayName: 'Article Hero - Default',
  contentType: 'ArticleHero',
  isDefault: true,
  settings: {
    heroHeight: {
      displayName: 'Hero Height',
      editor: 'select',
      sortOrder: 10,
      choices: {
        tall: { displayName: 'Tall (70vh)', sortOrder: 10 },
        medium: { displayName: 'Medium (50vh)', sortOrder: 20 },
        short: { displayName: 'Short (40vh)', sortOrder: 30 },
      },
    },
  },
});
