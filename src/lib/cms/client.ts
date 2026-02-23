/**
 * CMS Client - Story 2.1
 * GraphQL client for Optimizely Graph with preview mode support
 */

interface GraphQLResponse<T = any> {
  data?: T;
  errors?: Array<{ message: string }>;
}

interface ContentPayload {
  key: string;
  ver?: string;
  loc: string;
}

let publishedClient: CmsClient | null = null;
let previewClient: CmsClient | null = null;

class CmsClient {
  private endpoint: string;
  private singleKey: string;
  private isPreview: boolean;

  constructor(options: { singleKey: string; preview?: boolean }) {
    const gateway = import.meta.env.OPTIMIZELY_GRAPH_GATEWAY || 'https://cg.optimizely.com';
    this.singleKey = options.singleKey;
    this.isPreview = options.preview || false;
    this.endpoint = `${gateway}/content/v2`;
  }

  async request<T = any>(query: string, variables?: Record<string, any>): Promise<T | null> {
    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `epi-single ${this.singleKey}`,
        },
        body: JSON.stringify({
          query,
          variables,
        }),
      });

      if (!response.ok) {
        console.error(`GraphQL request failed: ${response.status} ${response.statusText}`);
        return null;
      }

      const result: GraphQLResponse<T> = await response.json();

      if (result.errors?.length) {
        console.error('GraphQL errors:', result.errors);
        return null;
      }

      return result.data ?? null;
    } catch (error) {
      console.error('Error making GraphQL request:', error);
      return null;
    }
  }
}

/**
 * Get the CMS GraphQL client
 * @param previewMode - Whether to fetch draft content
 */
export function getCmsClient(previewMode = false): CmsClient {
  const key = import.meta.env.OPTIMIZELY_GRAPH_SINGLE_KEY;

  if (!key) {
    throw new Error('OPTIMIZELY_GRAPH_SINGLE_KEY environment variable is required');
  }

  if (previewMode) {
    if (!previewClient) {
      previewClient = new CmsClient({
        singleKey: key,
        preview: true,
      });
    }
    return previewClient;
  }

  if (!publishedClient) {
    publishedClient = new CmsClient({
      singleKey: key,
    });
  }

  return publishedClient;
}

// GraphQL Queries
const GET_CONTENT_BY_PATH = `
  query GetContentByPath($path: String!, $locale: [Locales]) {
    _Experience(
      where: {
        _metadata: { url: { default: { eq: $path } } }
      }
      locale: $locale
    ) {
      items {
        _metadata {
          key
          displayName
          types
          version
          url {
            default
          }
        }
        composition {
          grids: nodes {
            ... ExperienceComposition
          }
        }
      }
    }
  }

  fragment ExperienceComposition on ICompositionNode {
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
                ... on ICompositionElementNode {
                  element {
                    _metadata {
                      key
                      types
                    }
                    ...AllComponentsFragment
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  fragment AllComponentsFragment on _IElement {
    __typename
  }
`;

const GET_CONTENT_BY_ID = `
  query GetContentById($key: String!, $locale: [Locales], $version: String) {
    _Experience(
      where: {
        _metadata: { key: { eq: $key } }
      }
      locale: $locale
    ) {
      items {
        _metadata {
          key
          displayName
          types
          version
        }
      }
    }
  }
`;

/**
 * Fetch content by URL path
 */
export async function getContentByPath(
  path: string,
  locale?: string,
  preview = false
) {
  const client = getCmsClient(preview);

  try {
    const response = await client.request(GET_CONTENT_BY_PATH, {
      path: path === '/' ? '/' : path,
      locale: locale ? [locale] : ['en'],
    });

    return response?._Experience?.items?.[0] || null;
  } catch (error) {
    console.error('Error fetching content by path:', error);
    return null;
  }
}

/**
 * Fetch content by ID
 */
export async function getContentById(
  id: string,
  locale?: string,
  preview = false
) {
  const client = getCmsClient(preview);

  try {
    const response = await client.request(GET_CONTENT_BY_ID, {
      key: id,
      locale: locale ? [locale] : ['en'],
    });

    return response?._Experience?.items?.[0] || null;
  } catch (error) {
    console.error('Error fetching content by ID:', error);
    return null;
  }
}

/**
 * Content Payload type for passing through component hierarchy
 */
export type { ContentPayload };
