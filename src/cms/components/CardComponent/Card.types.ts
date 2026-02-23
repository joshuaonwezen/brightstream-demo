import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const CardContentType = contentType({
  key: 'Card',
  displayName: 'Card',
  description: 'Flexible card component with multiple layout variants - Brightstream style',
  baseType: '_component',
  sortOrder: 20,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Heading: {
      type: 'string',
      format: 'shortString',
      displayName: 'Heading',
      localized: true,
      required: true,
      group: 'content',
      sortOrder: 10,
      indexingType: 'searchable',
    },
    SubHeading: {
      type: 'string',
      format: 'shortString',
      displayName: 'Sub Heading',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
    Body: {
      type: 'richText',
      displayName: 'Body',
      localized: true,
      group: 'content',
      sortOrder: 30,
    },
    Asset: {
      type: 'contentReference',
      displayName: 'Image',
      allowedTypes: ['_image'],
      group: 'content',
      sortOrder: 40,
    },
    ExternalImageUrl: {
      type: 'string',
      format: 'shortString',
      displayName: 'External Image URL',
      localized: false,
      group: 'content',
      sortOrder: 45,
    },
    DisplayAs: {
      type: 'string',
      format: 'shortString',
      displayName: 'Layout',
      localized: false,
      group: 'layout',
      sortOrder: 50,
    },
    Links: {
      type: 'array',
      displayName: 'CTA Links',
      localized: true,
      group: 'content',
      sortOrder: 60,
      items: {
        type: 'link',
      },
    },
  },
});

export const DefaultCardTemplate = displayTemplate({
  key: 'DefaultCard',
  displayName: 'Card - Default',
  contentType: 'Card',
  isDefault: true,
  settings: {
    variant: {
      displayName: 'Card Variant',
      editor: 'select',
      sortOrder: 1,
      choices: {
        feature: { displayName: 'Feature Card (Icon + Text)', sortOrder: 10 },
        product: { displayName: 'Product Card (Image + Details)', sortOrder: 20 },
        service: { displayName: 'Service Card', sortOrder: 30 },
        value: { displayName: 'Value Card (Centered)', sortOrder: 40 },
      },
    },
    icon: {
      displayName: 'Icon',
      editor: 'select',
      sortOrder: 5,
      choices: {
        none: { displayName: 'None', sortOrder: 0 },
        // Brightstream design icons (from design/Brightstream-bank/index.html)
        lock: { displayName: 'Lock (Security)', sortOrder: 1 },
        lightning: { displayName: 'Lightning (Instant)', sortOrder: 2 },
        star: { displayName: 'Star (Rewards)', sortOrder: 3 },
        trendingUp: { displayName: 'Trending Up (Insights)', sortOrder: 4 },
        globe: { displayName: 'Globe (Global)', sortOrder: 5 },
        headphones: { displayName: 'Headphones (Support)', sortOrder: 6 },
        // Legacy icons
        smartphone: { displayName: 'Smartphone (Digital)', sortOrder: 10 },
        chart: { displayName: 'Chart (Growth)', sortOrder: 15 },
        gift: { displayName: 'Gift (Rewards)', sortOrder: 20 },
        users: { displayName: 'Users (Expert)', sortOrder: 25 },
        shield: { displayName: 'Shield (Security)', sortOrder: 30 },
        creditCard: { displayName: 'Credit Card', sortOrder: 35 },
        briefcase: { displayName: 'Briefcase (Business)', sortOrder: 40 },
        dollarSign: { displayName: 'Dollar Sign', sortOrder: 45 },
        clock: { displayName: 'Clock (Time)', sortOrder: 50 },
        activity: { displayName: 'Activity (Lightning)', sortOrder: 55 },
        box: { displayName: 'Box (Treasury)', sortOrder: 60 },
      },
    },
    cardStyle: {
      displayName: 'Card Style',
      editor: 'select',
      sortOrder: 10,
      choices: {
        elevated: { displayName: 'Elevated (Shadow)', sortOrder: 10 },
        outlined: { displayName: 'Outlined (Border)', sortOrder: 20 },
        flat: { displayName: 'Flat (No Shadow)', sortOrder: 30 },
      },
    },
    backgroundColor: {
      displayName: 'Background',
      editor: 'select',
      sortOrder: 15,
      choices: {
        cream: { displayName: 'Cream', sortOrder: 10 },
        white: { displayName: 'White', sortOrder: 20 },
        transparent: { displayName: 'Transparent', sortOrder: 30 },
      },
    },
    layout: {
      displayName: 'Layout',
      editor: 'select',
      sortOrder: 20,
      choices: {
        textBelow: { displayName: 'Text Below Image', sortOrder: 10 },
        textAbove: { displayName: 'Text Above Image', sortOrder: 20 },
        textLeft: { displayName: 'Text Left', sortOrder: 30 },
        textRight: { displayName: 'Text Right', sortOrder: 40 },
        overlay: { displayName: 'Text Overlay', sortOrder: 50 },
        product: { displayName: 'Product (Image + Content)', sortOrder: 60 },
      },
    },
    hoverEffect: {
      displayName: 'Hover Effect',
      editor: 'select',
      sortOrder: 25,
      choices: {
        lift_border: { displayName: 'Lift + Gold Border', sortOrder: 10 },
        lift: { displayName: 'Lift Only', sortOrder: 20 },
        none: { displayName: 'None', sortOrder: 30 },
      },
    },
    showNumber: {
      displayName: 'Show Number',
      editor: 'select',
      sortOrder: 30,
      choices: {
        none: { displayName: 'None', sortOrder: 0 },
        num1: { displayName: '01', sortOrder: 1 },
        num2: { displayName: '02', sortOrder: 2 },
        num3: { displayName: '03', sortOrder: 3 },
        num4: { displayName: '04', sortOrder: 4 },
        num5: { displayName: '05', sortOrder: 5 },
        num6: { displayName: '06', sortOrder: 6 },
      },
    },
  },
});

/**
 * Product Card Template - Brightstream Design
 * Navy-to-teal gradient cards with 300px image, feature list, gold accents
 * design/Brightstream-bank/index.html lines 425-508
 */
export const ProductCardTemplate = displayTemplate({
  key: 'ProductCard',
  displayName: 'Card - Product (Brightstream)',
  contentType: 'Card',
  isDefault: false,
  settings: {
    hoverEffect: {
      displayName: 'Hover Effect',
      editor: 'select',
      sortOrder: 10,
      choices: {
        goldLift: { displayName: 'Lift + Gold Shadow (Default)', sortOrder: 10 },
        none: { displayName: 'None', sortOrder: 20 },
      },
    },
  },
});

/**
 * Personal Product Card Template - Personal Banking Page
 * Cream background, icon beside heading, feature list with checkmarks
 * design/Brightstream-bank/personal.html lines 207-298
 */
export const PersonalProductCardTemplate = displayTemplate({
  key: 'PersonalProductCard',
  displayName: 'Card - Personal Product',
  contentType: 'Card',
  isDefault: false,
  settings: {
    icon: {
      displayName: 'Icon',
      editor: 'select',
      sortOrder: 5,
      choices: {
        creditCard: { displayName: 'Credit Card (Checking)', sortOrder: 10 },
        trendingUp: { displayName: 'Trending Up (Savings)', sortOrder: 20 },
        star: { displayName: 'Star (Rewards)', sortOrder: 30 },
        clock: { displayName: 'Clock (CDs)', sortOrder: 40 },
        home: { displayName: 'Home (Loans)', sortOrder: 50 },
        dollarSign: { displayName: 'Dollar (Personal Loans)', sortOrder: 60 },
      },
    },
    hoverEffect: {
      displayName: 'Hover Effect',
      editor: 'select',
      sortOrder: 10,
      choices: {
        lift: { displayName: 'Lift + Shadow', sortOrder: 10 },
        none: { displayName: 'None', sortOrder: 20 },
      },
    },
  },
});

/**
 * Article Card Template - Articles Page
 * Cream background, 250px image with category badge, meta info, excerpt
 * design/Brightstream-bank/articles.html lines 194-270
 */
export const ArticleCardTemplate = displayTemplate({
  key: 'ArticleCard',
  displayName: 'Card - Article',
  contentType: 'Card',
  isDefault: false,
  settings: {
    category: {
      displayName: 'Category',
      editor: 'select',
      sortOrder: 5,
      choices: {
        personalFinance: { displayName: 'Personal Finance', sortOrder: 10 },
        investing: { displayName: 'Investing', sortOrder: 20 },
        business: { displayName: 'Business', sortOrder: 30 },
        retirement: { displayName: 'Retirement', sortOrder: 40 },
        marketInsights: { displayName: 'Market Insights', sortOrder: 50 },
      },
    },
    readTime: {
      displayName: 'Read Time',
      editor: 'select',
      sortOrder: 10,
      choices: {
        min3: { displayName: '3 min read', sortOrder: 10 },
        min5: { displayName: '5 min read', sortOrder: 20 },
        min6: { displayName: '6 min read', sortOrder: 30 },
        min7: { displayName: '7 min read', sortOrder: 40 },
        min8: { displayName: '8 min read', sortOrder: 50 },
        min10: { displayName: '10 min read', sortOrder: 60 },
        min12: { displayName: '12 min read', sortOrder: 70 },
      },
    },
    hoverEffect: {
      displayName: 'Hover Effect',
      editor: 'select',
      sortOrder: 15,
      choices: {
        lift: { displayName: 'Lift + Shadow', sortOrder: 10 },
        none: { displayName: 'None', sortOrder: 20 },
      },
    },
  },
});

/**
 * Related Card Template - Article Detail Page
 * Simpler card for "Related Articles" section
 * design/Brightstream-bank/article.html lines 407-449
 */
export const RelatedCardTemplate = displayTemplate({
  key: 'RelatedCard',
  displayName: 'Card - Related Article',
  contentType: 'Card',
  isDefault: false,
  settings: {
    category: {
      displayName: 'Category',
      editor: 'select',
      sortOrder: 5,
      choices: {
        personalFinance: { displayName: 'Personal Finance', sortOrder: 10 },
        investing: { displayName: 'Investing', sortOrder: 20 },
        business: { displayName: 'Business', sortOrder: 30 },
        retirement: { displayName: 'Retirement', sortOrder: 40 },
        marketInsights: { displayName: 'Market Insights', sortOrder: 50 },
      },
    },
  },
});

/**
 * Business Service Card Template - Business Banking Page
 * Cream background cards with gradient icon container
 * design/Brightstream-bank/business.html lines 203-248 (service-card)
 */
export const BusinessServiceCardTemplate = displayTemplate({
  key: 'BusinessServiceCard',
  displayName: 'Card - Business Service',
  contentType: 'Card',
  isDefault: false,
  settings: {
    icon: {
      displayName: 'Icon',
      editor: 'select',
      sortOrder: 5,
      choices: {
        creditCard: { displayName: 'Credit Card (Business Checking)', sortOrder: 10 },
        dollarSign: { displayName: 'Dollar Sign (Lines of Credit)', sortOrder: 20 },
        briefcase: { displayName: 'Briefcase (Merchant Services)', sortOrder: 30 },
        box: { displayName: 'Box (Treasury Management)', sortOrder: 40 },
        clock: { displayName: 'Clock (Business Credit Cards)', sortOrder: 50 },
        trendingUp: { displayName: 'Trending Up (Business Advisory)', sortOrder: 60 },
      },
    },
    hoverEffect: {
      displayName: 'Hover Effect',
      editor: 'select',
      sortOrder: 10,
      choices: {
        lift: { displayName: 'Lift + Shadow', sortOrder: 10 },
        none: { displayName: 'None', sortOrder: 20 },
      },
    },
  },
});

/**
 * Business Feature Card Template - Business Banking Page
 * Dark navy background cards with gold decorative numbers
 * design/Brightstream-bank/business.html lines 276-308 (feature-item)
 */
export const BusinessFeatureCardTemplate = displayTemplate({
  key: 'BusinessFeatureCard',
  displayName: 'Card - Business Feature',
  contentType: 'Card',
  isDefault: false,
  settings: {
    showNumber: {
      displayName: 'Feature Number',
      editor: 'select',
      sortOrder: 5,
      choices: {
        num1: { displayName: '01', sortOrder: 1 },
        num2: { displayName: '02', sortOrder: 2 },
        num3: { displayName: '03', sortOrder: 3 },
        num4: { displayName: '04', sortOrder: 4 },
        num5: { displayName: '05', sortOrder: 5 },
        num6: { displayName: '06', sortOrder: 6 },
      },
    },
    hoverEffect: {
      displayName: 'Hover Effect',
      editor: 'select',
      sortOrder: 10,
      choices: {
        slideRight: { displayName: 'Slide Right', sortOrder: 10 },
        none: { displayName: 'None', sortOrder: 20 },
      },
    },
  },
});
