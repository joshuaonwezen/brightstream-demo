import { contentType, displayTemplate } from '@optimizely/cms-sdk';

/**
 * ArticleFilter Content Type
 * Interactive filter for Articles page - allows filtering by category
 */
export const ArticleFilterContentType = contentType({
  key: 'ArticleFilter',
  displayName: 'Article Filter',
  description: 'Interactive filter tags for filtering article cards by category',
  baseType: '_component',
  compositionBehaviors: ['elementEnabled'],
  sortOrder: 300,
  properties: {
    // No properties needed - filter categories are defined in the component
  },
});

export const DefaultArticleFilterTemplate = displayTemplate({
  key: 'DefaultArticleFilter',
  displayName: 'Article Filter - Default',
  contentType: 'ArticleFilter',
  isDefault: true,
  settings: {},
});
