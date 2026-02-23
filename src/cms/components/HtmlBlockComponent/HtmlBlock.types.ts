import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const HtmlBlockContentType = contentType({
  key: 'HtmlBlock',
  displayName: 'HTML Block',
  description: 'Custom HTML/CSS block for reusable visual elements like phone mockups, decorative elements, etc.',
  baseType: '_component',
  sortOrder: 95,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Name: {
      type: 'string',
      format: 'shortString',
      displayName: 'Block Name',
      description: 'Internal name for this HTML block',
      localized: false,
      group: 'content',
      sortOrder: 10,
    },
    HtmlContent: {
      type: 'richText',
      displayName: 'HTML Content',
      description: 'Custom HTML markup (supports Tailwind classes)',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
    CssStyles: {
      type: 'string',
      format: 'shortString',
      displayName: 'Container CSS Class',
      description: 'Additional CSS classes for the container',
      localized: false,
      group: 'settings',
      sortOrder: 30,
    },
  },
});

export const DefaultHtmlBlockTemplate = displayTemplate({
  key: 'DefaultHtmlBlock',
  displayName: 'HTML Block - Default',
  contentType: 'HtmlBlock',
  isDefault: true,
  settings: {
    containerClass: {
      displayName: 'Container Class',
      editor: 'text',
      sortOrder: 10,
    },
  },
});
