/**
 * GraphQL SDK - Story 2.1 + Epic 3 Component Data
 * SDK wrapper for CMS GraphQL operations with full element data fetching
 * Extended for Page Preview Implementation (Phase 2) - Multi-mode authentication
 */

import type { ContentPayload, PreviewContext } from './shared/ContentPayload';

const GRAPH_GATEWAY = import.meta.env.OPTIMIZELY_GRAPH_GATEWAY || 'https://cg.optimizely.com';
const GRAPH_SINGLE_KEY = import.meta.env.OPTIMIZELY_GRAPH_SINGLE_KEY;
const GRAPH_APP_KEY = import.meta.env.OPTIMIZELY_GRAPH_APP_KEY;
const GRAPH_SECRET = import.meta.env.OPTIMIZELY_GRAPH_SECRET;

// Note: Component fragments (Hero, Card, etc.) will be added once content types are pushed to CMS
// and the schema is regenerated with `npm run codegen`

interface GraphQLRequestOptions {
  query: string;
  variables?: Record<string, any>;
  preview?: boolean;
  /** Preview context for authentication mode selection */
  ctx?: PreviewContext;
  /** OAuth token from CMS (for edit mode) */
  previewToken?: string;
}

/**
 * Get authorization header based on preview context
 * - 'edit' + token: Bearer {preview_token} (CMS OAuth)
 * - 'edit' without token: Basic {base64(APP_KEY:SECRET)} (fallback for draft access)
 * - 'ext_preview': Basic {base64(APP_KEY:SECRET)}
 * - 'view' (default): epi-single {SINGLE_KEY}
 */
function getAuthHeader(ctx?: PreviewContext, previewToken?: string): string | null {
  // Edit mode with OAuth token from CMS
  if (ctx === 'edit' && previewToken) {
    return `Bearer ${previewToken}`;
  }

  // Edit mode without token OR external preview - use Basic auth with APP_KEY:SECRET
  // This allows access to draft content when CMS doesn't pass OAuth token
  if (ctx === 'edit' || ctx === 'ext_preview' || ctx === 'preview') {
    if (!GRAPH_APP_KEY || !GRAPH_SECRET) {
      console.error('OPTIMIZELY_GRAPH_APP_KEY and OPTIMIZELY_GRAPH_SECRET required for preview mode');
      return null;
    }
    const credentials = btoa(`${GRAPH_APP_KEY}:${GRAPH_SECRET}`);
    return `Basic ${credentials}`;
  }

  // Default view mode - use single key
  if (!GRAPH_SINGLE_KEY) {
    console.error('OPTIMIZELY_GRAPH_SINGLE_KEY not configured');
    return null;
  }
  return `epi-single ${GRAPH_SINGLE_KEY}`;
}

async function graphqlRequest<T = any>(options: GraphQLRequestOptions): Promise<T | null> {
  const { query, variables, preview, ctx, previewToken } = options;

  console.log('[GraphQL] Request variables:', JSON.stringify(variables));
  console.log('[GraphQL] Context:', ctx || 'view', 'Preview:', preview);
  console.log('[GraphQL] Token present:', !!previewToken, 'Token length:', previewToken?.length);

  const authHeader = getAuthHeader(ctx, previewToken);
  if (!authHeader) {
    console.error('[GraphQL] No auth header generated!');
    return null;
  }

  console.log('[GraphQL] Auth type:', authHeader.split(' ')[0]);

  try {
    // Use stored=true endpoint for edit/preview modes to ensure fresh data
    const endpoint = (ctx === 'edit' || ctx === 'ext_preview' || ctx === 'preview')
      ? `${GRAPH_GATEWAY}/content/v2?stored=true`
      : `${GRAPH_GATEWAY}/content/v2`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader,
      },
      body: JSON.stringify({ query, variables }),
    });

    console.log('[GraphQL] Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[GraphQL] Error ${response.status}:`, errorText);
      return null;
    }

    const result = await response.json();
    console.log('[GraphQL] Response items:', result.data?._Experience?.items?.length ?? 0);
    console.log('[GraphQL] Full response:', JSON.stringify(result).slice(0, 1000));

    if (result.errors?.length) {
      console.error('[GraphQL] Query errors:', result.errors);
    }

    return result.data ?? null;
  } catch (error) {
    console.error('[GraphQL] Request failed:', error);
    return null;
  }
}

// Component data fragment - fetches all component type fields
// Field names must match the GraphQL schema exactly
const COMPONENT_DATA_FRAGMENT = `
  fragment ComponentData on _IComponent {
    _metadata {
      key
      types
      displayName
    }
    ... on Text {
      Content
    }
    ... on Button {
      Text
      Link {
        title
        text
        target
        url {
          default
        }
      }
    }
    ... on Stats {
      Heading
      Stat1Value
      Stat1Label
      Stat2Value
      Stat2Label
      Stat3Value
      Stat3Label
      Stat4Value
      Stat4Label
      Stat5Value
      Stat5Label
      Stat6Value
      Stat6Label
    }
    ... on Hero {
      Heading
      SubHeading
      Body {
        html
      }
      Image {
        url {
          default
        }
      }
      HeroImageUrl: ImageUrl {
        default
      }
      Video {
        url {
          default
        }
      }
      Links {
        title
        text
        target
        url {
          default
        }
      }
    }
    ... on Card {
      Heading
      SubHeading
      DisplayAs
      Body {
        html
      }
      Asset {
        url {
          default
        }
      }
      ExternalImageUrl
      Links {
        title
        text
        target
        url {
          default
        }
      }
    }
    ... on CallToAction {
      Heading
      SubHeading
      Body {
        html
      }
      Links {
        title
        text
        target
        url {
          default
        }
      }
    }
    ... on Paragraph {
      Body {
        html
      }
    }
    ... on Divider {
      _metadata {
        key
      }
    }
    ... on Testimonial {
      Quote {
        html
      }
      Author
      AuthorTitle
      AuthorImage {
        url {
          default
        }
      }
    }
    ... on Image {
      AltText
      Image {
        url {
          default
        }
      }
    }
    ... on ButtonGroup {
      Button1 {
        text
        target
        url {
          default
        }
      }
      Button2 {
        text
        target
        url {
          default
        }
      }
    }
    ... on HtmlBlock {
      Name
      HtmlContent {
        html
      }
      CssStyles
    }
    ... on ImageBanner {
      Heading
      SubHeading
      Image {
        url {
          default
        }
      }
      Links {
        title
        text
        target
        url {
          default
        }
      }
    }
    ... on TrustSection {
      SectionLabel
      Heading
      Body {
        html
      }
      Image {
        url {
          default
        }
      }
      Stat1Value
      Stat1Label
      Stat2Value
      Stat2Label
      Stat3Value
      Stat3Label
      Stat4Value
      Stat4Label
      Links {
        title
        text
        target
        url {
          default
        }
      }
    }
    ... on ComparisonTable {
      Heading
      SubHeading
      Column1Title
      Column2Title
      Column3Title
      Column4Title
      Row1Feature
      Row1Values
      Row2Feature
      Row2Values
      Row3Feature
      Row3Values
      Row4Feature
      Row4Values
      Row5Feature
      Row5Values
      Row6Feature
      Row6Values
      Row7Feature
      Row7Values
    }
    ... on Grid {
      Heading
      Columns
    }
    ... on Carousel {
      Heading
    }
    ... on Collapse {
      Heading
    }
    ... on WealthServiceCard {
      Heading
      Description
      Features {
        html
      }
    }
    ... on ApproachStep {
      StepNumber
      Heading
      Description
    }
    ... on TeamMember {
      Name
      Title
      Bio
      Image {
        url {
          default
        }
      }
    }
    ... on ArticleHero {
      Heading
      Category
      PublishDate
      ReadTime
      AuthorName
      Image {
        url {
          default
        }
      }
      ArticleHeroImageUrl: ImageUrl
    }
    ... on ArticleBody {
      ArticleContent: Content {
        html
      }
      BackLink {
        title
        text
        target
        url {
          default
        }
      }
    }
    ... on ArticleAuthor {
      Name
      Initials
      Title
      Bio
      Image {
        url {
          default
        }
      }
    }
    ... on StorySection {
      Heading
      Body {
        html
      }
      Image {
        url {
          default
        }
      }
      StorySectionImageUrl: ImageUrl
    }
    ... on ValuesSection {
      SectionLabel
      Heading
      Description
      Value1Letter
      Value1Title
      Value1Description
      Value2Letter
      Value2Title
      Value2Description
      Value3Letter
      Value3Title
      Value3Description
      Value4Letter
      Value4Title
      Value4Description
      Value5Letter
      Value5Title
      Value5Description
      Value6Letter
      Value6Title
      Value6Description
    }
    ... on TimelineSection {
      SectionLabel
      Heading
      Description
      Milestone1Year
      Milestone1Title
      Milestone1Description
      Milestone2Year
      Milestone2Title
      Milestone2Description
      Milestone3Year
      Milestone3Title
      Milestone3Description
      Milestone4Year
      Milestone4Title
      Milestone4Description
      Milestone5Year
      Milestone5Title
      Milestone5Description
      Milestone6Year
      Milestone6Title
      Milestone6Description
    }
  }
`;

// Experience Query with full composition tree (used for preview by key)
// CRITICAL: variation: { include: ALL } is required to fetch draft content!
// The Bearer token from CMS grants access to drafts, but only if variation includes ALL
const GET_EXPERIENCE_QUERY = `
  ${COMPONENT_DATA_FRAGMENT}

  query GetExperience($key: String!, $loc: [Locales], $ver: String) {
    _Experience(
      where: { _metadata: { key: { eq: $key }, version: { eq: $ver } } }
      locale: $loc
      variation: { include: ALL }
      limit: 1
    ) {
      item: items {
        ... on BlankExperience {
          _metadata {
            key
            displayName
            types
            version
          }
          PageSettings {
            PageHeadScripts
            PageBodyScripts
          }
          composition {
            grids: nodes {
              key
              displayName
              displayTemplateKey
              nodeType
              displaySettings {
                key
                value
              }
              ... on ICompositionStructureNode {
                nodes {
                  key
                  displayName
                  displayTemplateKey
                  nodeType
                  displaySettings {
                    key
                    value
                  }
                  ... on ICompositionStructureNode {
                    nodes {
                      key
                      displayName
                      displayTemplateKey
                      nodeType
                      displaySettings {
                        key
                        value
                      }
                      ... on ICompositionStructureNode {
                        nodes {
                          key
                          displayName
                          displayTemplateKey
                          nodeType
                          displaySettings {
                            key
                            value
                          }
                          ... on ICompositionComponentNode {
                            component {
                              ...ComponentData
                            }
                          }
                        }
                      }
                      ... on ICompositionComponentNode {
                        component {
                          ...ComponentData
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

// Get Experience by Path Query - Full component data
const GET_EXPERIENCE_BY_PATH_QUERY = `
  ${COMPONENT_DATA_FRAGMENT}

  query GetExperienceByPath($path: String!, $loc: [Locales]) {
    _Experience(
      where: { _metadata: { url: { default: { eq: $path } } } }
      locale: $loc
    ) {
      items {
        ... on BlankExperience {
          _metadata {
            key
            displayName
            types
            version
            url {
              default
            }
          }
          PageSettings {
            PageHeadScripts
            PageBodyScripts
          }
          composition {
            grids: nodes {
              key
              displayName
              displayTemplateKey
              nodeType
              displaySettings {
                key
                value
              }
              ... on ICompositionStructureNode {
                nodes {
                  key
                  displayName
                  displayTemplateKey
                  nodeType
                  displaySettings {
                    key
                    value
                  }
                  ... on ICompositionStructureNode {
                    nodes {
                      key
                      displayName
                      displayTemplateKey
                      nodeType
                      displaySettings {
                        key
                        value
                      }
                      ... on ICompositionStructureNode {
                        nodes {
                          key
                          displayName
                          displayTemplateKey
                          nodeType
                          displaySettings {
                            key
                            value
                          }
                          ... on ICompositionComponentNode {
                            component {
                              ...ComponentData
                            }
                          }
                        }
                      }
                      ... on ICompositionComponentNode {
                        component {
                          ...ComponentData
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

// Component by ID Query - fetches isolated component (no composition traversal)
// Used for component-level preview in Visual Builder
// Uses inline spreads instead of fragment since _Content returns _IContent not _IComponent
const GET_COMPONENT_BY_ID_QUERY = `
  query componentById($key: String!, $ver: String, $loc: [Locales]) {
    _Content(
      where: { _metadata: { key: { eq: $key }, version: { eq: $ver } } }
      locale: $loc
      variation: { include: ALL }
      limit: 1
    ) {
      item: items {
        _metadata {
          key
          types
          displayName
          version
        }
        ... on Text {
          Content
        }
        ... on Button {
          Text
          Link {
            title
            text
            target
            url {
              default
            }
          }
        }
        ... on Stats {
          Heading
          Stat1Value
          Stat1Label
          Stat2Value
          Stat2Label
          Stat3Value
          Stat3Label
          Stat4Value
          Stat4Label
          Stat5Value
          Stat5Label
          Stat6Value
          Stat6Label
        }
        ... on Hero {
          Heading
          SubHeading
          Body {
            html
          }
          Image {
            url {
              default
            }
          }
          HeroImageUrl: ImageUrl {
            default
          }
          Video {
            url {
              default
            }
          }
          Links {
            title
            text
            target
            url {
              default
            }
          }
        }
        ... on Card {
          Heading
          SubHeading
          DisplayAs
          Body {
            html
          }
          Asset {
            url {
              default
            }
          }
          ExternalImageUrl
          Links {
            title
            text
            target
            url {
              default
            }
          }
        }
        ... on CallToAction {
          Heading
          SubHeading
          Body {
            html
          }
          Links {
            title
            text
            target
            url {
              default
            }
          }
        }
        ... on Paragraph {
          Body {
            html
          }
        }
        ... on Divider {
          _metadata {
            key
          }
        }
        ... on Testimonial {
          Quote {
            html
          }
          Author
          AuthorTitle
          AuthorImage {
            url {
              default
            }
          }
        }
        ... on Image {
          AltText
          Image {
            url {
              default
            }
          }
        }
        ... on ButtonGroup {
          Button1 {
            text
            target
            url {
              default
            }
          }
          Button2 {
            text
            target
            url {
              default
            }
          }
        }
        ... on HtmlBlock {
          Name
          HtmlContent {
            html
          }
          CssStyles
        }
        ... on ImageBanner {
          Heading
          SubHeading
          Image {
            url {
              default
            }
          }
          Links {
            title
            text
            target
            url {
              default
            }
          }
        }
        ... on TrustSection {
          SectionLabel
          Heading
          Body {
            html
          }
          Image {
            url {
              default
            }
          }
          Stat1Value
          Stat1Label
          Stat2Value
          Stat2Label
          Stat3Value
          Stat3Label
          Stat4Value
          Stat4Label
          Links {
            title
            text
            target
            url {
              default
            }
          }
        }
        ... on ComparisonTable {
          Heading
          SubHeading
          Column1Title
          Column2Title
          Column3Title
          Column4Title
          Row1Feature
          Row1Values
          Row2Feature
          Row2Values
          Row3Feature
          Row3Values
          Row4Feature
          Row4Values
          Row5Feature
          Row5Values
          Row6Feature
          Row6Values
          Row7Feature
          Row7Values
        }
        ... on Grid {
          Heading
          Columns
        }
        ... on Carousel {
          Heading
        }
        ... on Collapse {
          Heading
        }
        ... on WealthServiceCard {
          Heading
          Description
          Features {
            html
          }
        }
        ... on ApproachStep {
          StepNumber
          Heading
          Description
        }
        ... on TeamMember {
          Name
          Title
          Bio
          Image {
            url {
              default
            }
          }
        }
        ... on ArticleHero {
          Heading
          Category
          PublishDate
          ReadTime
          AuthorName
          Image {
            url {
              default
            }
          }
          ArticleHeroImageUrl: ImageUrl
        }
        ... on ArticleBody {
          ArticleContent: Content {
            html
          }
          BackLink {
            title
            text
            target
            url {
              default
            }
          }
        }
        ... on ArticleAuthor {
          Name
          Initials
          Title
          Bio
          Image {
            url {
              default
            }
          }
        }
        ... on StorySection {
          Heading
          Body {
            html
          }
          Image {
            url {
              default
            }
          }
          StorySectionImageUrl: ImageUrl
        }
        ... on ValuesSection {
          SectionLabel
          Heading
          Description
          Value1Letter
          Value1Title
          Value1Description
          Value2Letter
          Value2Title
          Value2Description
          Value3Letter
          Value3Title
          Value3Description
          Value4Letter
          Value4Title
          Value4Description
          Value5Letter
          Value5Title
          Value5Description
          Value6Letter
          Value6Title
          Value6Description
        }
        ... on TimelineSection {
          SectionLabel
          Heading
          Description
          Milestone1Year
          Milestone1Title
          Milestone1Description
          Milestone2Year
          Milestone2Title
          Milestone2Description
          Milestone3Year
          Milestone3Title
          Milestone3Description
          Milestone4Year
          Milestone4Title
          Milestone4Description
          Milestone5Year
          Milestone5Title
          Milestone5Description
          Milestone6Year
          Milestone6Title
          Milestone6Description
        }
      }
    }
  }
`;

// Navigation Pages Query - fetches top-level pages for site navigation
// Story 7.1: CMS-Driven Navigation
const GET_NAVIGATION_PAGES_QUERY = `
  query GetNavigationPages($loc: [Locales]) {
    _Experience(
      where: {
        _metadata: {
          url: {
            default: { startsWith: "/" }
          }
        }
      }
      locale: $loc
      orderBy: { _metadata: { sortOrder: ASC } }
      limit: 20
    ) {
      items {
        _metadata {
          displayName
          sortOrder
          url {
            default
          }
        }
      }
    }
  }
`;

// Content by ID Query - used for preview with specific content key/version
// Uses where clause to filter by key and version (ids parameter doesn't support version filtering)
const GET_CONTENT_BY_ID_QUERY = `
  ${COMPONENT_DATA_FRAGMENT}

  query GetContentById($key: String!, $ver: String, $loc: [Locales]) {
    _Content(
      where: { _metadata: { key: { eq: $key }, version: { eq: $ver } } }
      locale: $loc
      variation: { include: ALL }
      limit: 1
    ) {
      item: items {
        _metadata {
          key
          displayName
          types
          version
        }
        ... on BlankExperience {
          composition {
            grids: nodes {
              key
              displayName
              displayTemplateKey
              nodeType
              displaySettings {
                key
                value
              }
              ... on ICompositionStructureNode {
                nodes {
                  key
                  displayName
                  displayTemplateKey
                  nodeType
                  displaySettings {
                    key
                    value
                  }
                  ... on ICompositionStructureNode {
                    nodes {
                      key
                      displayName
                      displayTemplateKey
                      nodeType
                      displaySettings {
                        key
                        value
                      }
                      ... on ICompositionStructureNode {
                        nodes {
                          key
                          displayName
                          displayTemplateKey
                          nodeType
                          displaySettings {
                            key
                            value
                          }
                          ... on ICompositionComponentNode {
                            component {
                              ...ComponentData
                            }
                          }
                        }
                      }
                      ... on ICompositionComponentNode {
                        component {
                          ...ComponentData
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export interface NavigationPage {
  _metadata: {
    displayName: string;
    sortOrder: number | null;
    url: { default: string } | null;
  };
}

export interface OptimizelySdk {
  getExperience: (variables: { key: string; loc: string; ver?: string }) => Promise<any>;
  getExperienceByPath: (variables: { path: string; loc?: string }) => Promise<any>;
  contentById: (variables: { key: string; loc: string; ver?: string }) => Promise<any>;
  componentById: (variables: { key: string; loc: string; ver?: string }) => Promise<any>;
  getNavigationPages: (variables: { loc: string }) => Promise<{ _Experience: { items: NavigationPage[] } } | null>;
  getSiteSettings: (variables: { loc?: string }) => Promise<SiteSettings | null>;
  listAllExperiences: (variables: { loc: string }) => Promise<{ _Experience: { items: Array<{ _metadata: { displayName: string; url: { default: string } | null; key: string } }> } } | null>;
}

/**
 * Get Optimizely SDK instance configured with content payload
 * Supports multi-mode authentication based on ctx:
 * - 'edit': Bearer token auth (CMS Visual Builder)
 * - 'ext_preview': Basic auth (shareable preview links)
 * - 'view': Single key auth (default)
 */
export function getOptimizelySdk(contentPayload?: ContentPayload): OptimizelySdk {
  const preview = contentPayload?.preview ?? false;
  const ctx = contentPayload?.ctx;
  const previewToken = contentPayload?.preview_token;

  return {
    async getExperience(variables) {
      return graphqlRequest({
        query: GET_EXPERIENCE_QUERY,
        variables: {
          key: variables.key,
          loc: [variables.loc],
          ver: variables.ver,
        },
        preview,
        ctx,
        previewToken,
      });
    },

    async getExperienceByPath(variables) {
      return graphqlRequest({
        query: GET_EXPERIENCE_BY_PATH_QUERY,
        variables: {
          path: variables.path,
          loc: variables.loc ? [variables.loc] : undefined,
        },
        preview,
        ctx,
        previewToken,
      });
    },

    async contentById(variables) {
      return graphqlRequest({
        query: GET_CONTENT_BY_ID_QUERY,
        variables: {
          key: variables.key,
          ver: variables.ver,
          loc: [variables.loc],
        },
        preview,
        ctx,
        previewToken,
      });
    },

    async componentById(variables) {
      return graphqlRequest({
        query: GET_COMPONENT_BY_ID_QUERY,
        variables: {
          key: variables.key,
          ver: variables.ver,
          loc: [variables.loc],
        },
        preview,
        ctx,
        previewToken,
      });
    },

    async getNavigationPages(variables) {
      return graphqlRequest({
        query: GET_NAVIGATION_PAGES_QUERY,
        variables: {
          loc: [variables.loc],
        },
        preview,
        ctx,
        previewToken,
      });
    },

    async getSiteSettings(variables) {
      const response = await graphqlRequest<{
        SiteSettings: { items: SiteSettings[] };
      }>({
        query: GET_SITE_SETTINGS_QUERY,
        variables: {
          loc: variables.loc ? [variables.loc] : undefined,
        },
        preview,
        ctx,
        previewToken,
      });

      return response?.SiteSettings?.items?.[0] ?? null;
    },

    async listAllExperiences(variables) {
      return graphqlRequest({
        query: LIST_ALL_EXPERIENCES_QUERY,
        variables: {
          loc: [variables.loc],
        },
        preview,
        ctx,
        previewToken,
      });
    },
  };
}

// List All Experiences Query - diagnostic tool to see all published pages
const LIST_ALL_EXPERIENCES_QUERY = `
  query ListAllExperiences($loc: [Locales]) {
    _Experience(
      locale: $loc
      limit: 50
    ) {
      items {
        _metadata {
          displayName
          key
          url {
            default
          }
        }
      }
    }
  }
`;

// SiteSettings Query - fetches global site configuration
// Story 8.2: SiteSettings GraphQL Query
const GET_SITE_SETTINGS_QUERY = `
  query GetSiteSettings($loc: [Locales]) {
    SiteSettings(
      locale: $loc
      orderBy: { _metadata: { lastModified: DESC } }
      limit: 1
    ) {
      items {
        OptimizelyWebProjectId
        OptimizelyFxSdkKey
        OdpPublicKey
        HeaderNavigationLinks {
          text
          url {
            default
          }
        }
        GlobalHeadScripts
        GlobalBodyScripts
      }
    }
  }
`;

// SiteSettings Interfaces
export interface SiteSettingsLink {
  text?: string;
  url?: { default?: string };
}

export interface SiteSettings {
  OptimizelyWebProjectId?: string;
  OptimizelyFxSdkKey?: string;
  OdpPublicKey?: string;
  HeaderNavigationLinks?: SiteSettingsLink[];
  GlobalHeadScripts?: string;
  GlobalBodyScripts?: string;
}

// Re-export types
// Flexible locale type - allows any locale code when CMS is configured for "All" locales
export type Locales = string;
