/**
 * Preview Utilities - Page Preview Implementation (Phase 1.2)
 * Token generation, validation, and draft status checking
 */

const EXTERNAL_PREVIEW_TOKEN = import.meta.env.EXTERNAL_PREVIEW_TOKEN || 'default-preview-secret';

/**
 * Generate a SHA-256 token for external preview URLs
 * Token is based on content key + version + secret
 */
export async function generateExtPreviewToken(key: string, version: string): Promise<string> {
  const data = `${key}:${version}:${EXTERNAL_PREVIEW_TOKEN}`;

  // Use Web Crypto API (available in Astro SSR)
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data);
  const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);

  // Convert to hex string
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  return hashHex;
}

/**
 * Validate an external preview token
 * Returns true if the token matches the expected hash for key+version
 */
export async function isValidExtPreviewToken(
  key: string,
  version: string,
  token: string
): Promise<boolean> {
  const expectedToken = await generateExtPreviewToken(key, version);

  // Constant-time comparison to prevent timing attacks
  if (token.length !== expectedToken.length) {
    return false;
  }

  let result = 0;
  for (let i = 0; i < token.length; i++) {
    result |= token.charCodeAt(i) ^ expectedToken.charCodeAt(i);
  }

  return result === 0;
}

/**
 * Check if content is draft (not published)
 * Uses the version string format to determine status
 * Draft versions typically have a working copy indicator
 */
export function isDraftVersion(version?: string): boolean {
  if (!version) {
    return false;
  }

  // Optimizely CMS version format for working copies often includes specific markers
  // Published versions are typically just the version number
  // Working copies may have additional suffixes or be identified by the context
  // For safety, we consider any versioned content in preview mode as potentially draft
  return true;
}

/**
 * Build an external preview URL for sharing
 */
export async function buildExternalPreviewUrl(
  baseUrl: string,
  path: string,
  key: string,
  version: string
): Promise<string> {
  const token = await generateExtPreviewToken(key, version);
  const url = new URL(`/externalpreview${path}`, baseUrl);
  url.searchParams.set('ver', version);
  url.searchParams.set('token', token);
  return url.toString();
}

/**
 * Parse preview parameters from URL search params
 */
export interface PreviewParams {
  key?: string;
  version?: string;
  locale: string;
  token?: string;
  previewToken?: string;
  /** Context passed by CMS: 'edit' for Visual Builder */
  ctx?: 'view' | 'edit' | 'ext_preview';
}

export function parsePreviewParams(searchParams: URLSearchParams): PreviewParams {
  const ctx = searchParams.get('ctx') as PreviewParams['ctx'] | null;
  return {
    key: searchParams.get('key') || undefined,
    version: searchParams.get('ver') || undefined,
    locale: searchParams.get('loc') || 'en',
    token: searchParams.get('token') || undefined,
    previewToken: searchParams.get('preview_token') || undefined,
    ctx: ctx || undefined,
  };
}

/**
 * Check if external preview is enabled globally
 */
export function isExternalPreviewEnabled(): boolean {
  const enabled = import.meta.env.EXTERNAL_PREVIEW_ENABLED;
  return enabled === 'true' || enabled === true;
}

/**
 * Get the CMS URL for script injection
 */
export function getCmsUrl(): string | undefined {
  return import.meta.env.OPTIMIZELY_CMS_URL;
}

/**
 * Get the preview delay in milliseconds
 */
export function getPreviewDelay(): number {
  const delay = import.meta.env.PUBLIC_PREVIEW_DELAY;
  return delay ? parseInt(delay, 10) : 750;
}

/**
 * Check if the current request is in CMS edit context
 * Used to conditionally render data-epi-* attributes for Visual Builder
 *
 * When ctx=edit, Visual Builder is active and expects:
 * - data-epi-block-id on selectable blocks (Section, Row, Column, Components)
 * - data-epi-edit on inline-editable text fields
 *
 * @param requestUrl - The Astro.url from the request
 * @returns true if ctx query parameter equals 'edit'
 */
export function isEditContext(requestUrl: URL): boolean {
  return requestUrl?.searchParams?.get('ctx') === 'edit';
}
