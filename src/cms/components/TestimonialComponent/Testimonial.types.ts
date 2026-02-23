import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const TestimonialContentType = contentType({
  key: 'Testimonial',
  displayName: 'Testimonial',
  description: 'Customer testimonial with quote and author',
  baseType: '_component',
  sortOrder: 110,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Quote: {
      type: 'richText',
      displayName: 'Quote',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
      indexingType: 'searchable',
    },
    Author: {
      type: 'string',
      format: 'shortString',
      displayName: 'Author Name',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 20,
    },
    AuthorTitle: {
      type: 'string',
      format: 'shortString',
      displayName: 'Author Title',
      localized: true,
      group: 'content',
      sortOrder: 30,
    },
    AuthorImage: {
      type: 'contentReference',
      displayName: 'Author Photo',
      allowedTypes: ['_image'],
      group: 'content',
      sortOrder: 40,
    },
  },
});

export const DefaultTestimonialTemplate = displayTemplate({
  key: 'DefaultTestimonial',
  displayName: 'Testimonial - Default',
  contentType: 'Testimonial',
  isDefault: true,
  settings: {
    layout: {
      displayName: 'Layout',
      editor: 'select',
      sortOrder: 10,
      choices: {
        card: { displayName: 'Card Style', sortOrder: 10 },
        quote: { displayName: 'Large Quote', sortOrder: 20 },
        minimal: { displayName: 'Minimal', sortOrder: 30 },
      },
    },
    showImage: {
      displayName: 'Show Author Image',
      editor: 'select',
      sortOrder: 20,
      choices: {
        true: { displayName: 'Show', sortOrder: 10 },
        false: { displayName: 'Hide', sortOrder: 20 },
      },
    },
  },
});
