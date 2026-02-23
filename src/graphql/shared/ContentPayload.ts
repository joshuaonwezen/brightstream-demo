/**
 * Content Payload - Shared type for passing content context through component hierarchy
 * Story 2.1/2.2
 * Extended for Page Preview Implementation (Phase 1.1)
 */

/** Preview context mode */
export type PreviewContext = 'view' | 'edit' | 'ext_preview' | 'preview';

export interface ContentPayload {
  /** Content key (GUID) */
  key: string;
  /** Content version (for preview mode) */
  ver?: string;
  /** Locale code */
  loc: string;
  /** Preview mode flag */
  preview?: boolean;
  /** Preview context: 'view' (default), 'edit' (CMS Visual Builder), 'ext_preview' (shareable link) */
  ctx?: PreviewContext;
  /** OAuth preview token from CMS (for edit mode) */
  preview_token?: string;
  /** Content types from _metadata.types */
  types?: string[];
  /** Debug mode for troubleshooting */
  debug?: boolean;
}

export interface CreateContentPayloadOptions {
  key: string;
  locale?: string;
  version?: string;
  preview?: boolean;
  ctx?: PreviewContext;
  preview_token?: string;
  types?: string[];
}

/**
 * Create a content payload with all optional parameters
 */
export function createContentPayload(
  keyOrOptions: string | CreateContentPayloadOptions,
  locale: string = 'en',
  version?: string,
  preview: boolean = false
): ContentPayload {
  // Support both legacy positional args and new options object
  if (typeof keyOrOptions === 'object') {
    const opts = keyOrOptions;
    return {
      key: opts.key,
      loc: opts.locale ?? 'en',
      ver: opts.version,
      preview: opts.preview ?? false,
      ctx: opts.ctx,
      preview_token: opts.preview_token,
      types: opts.types,
    };
  }

  // Legacy positional arguments
  return {
    key: keyOrOptions,
    loc: locale,
    ver: version,
    preview,
  };
}
