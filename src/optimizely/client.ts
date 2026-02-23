import {
  createInstance,
  createStaticProjectConfigManager,
  type Client
} from '@optimizely/optimizely-sdk';

export type OptimizelySDK = Client;

// Singleton state
let clientInstance: Client | null = null;
let clientPromise: Promise<Client | null> | null = null;
let cachedSdkKey: string | null = null;
let cacheTimestamp: number | null = null;

// Cache TTL: 2 minutes - allows picking up new flags without server restart
const CACHE_TTL_MS = 2 * 60 * 1000;

/**
 * Check if the cached client has expired
 */
function isCacheExpired(): boolean {
  if (!cacheTimestamp) return true;
  return Date.now() - cacheTimestamp > CACHE_TTL_MS;
}

/**
 * Creates a new Optimizely FX client instance
 * Internal function - use getOptimizelyClient() for singleton access
 * @param sdkKey - The FX SDK key from SiteSettings
 */
async function createOptimizelyClient(sdkKey: string): Promise<Client | null> {
  try {
    console.log('[FX] Creating SDK instance with key:', sdkKey.slice(0, 8) + '...');

    // Fetch datafile from CDN
    const datafileUrl = `https://cdn.optimizely.com/datafiles/${sdkKey}.json`;
    console.log('[FX] Fetching datafile from:', datafileUrl);

    const response = await fetch(datafileUrl);
    if (!response.ok) {
      console.error('[FX] Failed to fetch datafile:', response.status, response.statusText);
      return null;
    }

    const datafileString = await response.text();
    console.log('[FX] Datafile fetched successfully');

    // Create static config manager with datafile (SDK v6 pattern)
    const configManager = createStaticProjectConfigManager({
      datafile: datafileString
    });

    // Create Optimizely client with config manager
    const client = createInstance({
      projectConfigManager: configManager,
    });

    if (!client) {
      console.error('[FX] Failed to create SDK instance');
      return null;
    }

    console.log('[FX] SDK initialized successfully');
    return client;
  } catch (error) {
    console.error('[FX] Failed to initialize SDK:', error);
    return null;
  }
}

/**
 * Gets the Optimizely FX client singleton
 *
 * - First call: Creates and caches the client
 * - Subsequent calls: Returns cached client immediately
 * - Concurrent calls: Share the same initialization promise
 * - Missing SDK key: Returns null (defaults to V1 control)
 *
 * @param sdkKey - The FX SDK key from SiteSettings (optional, from CMS)
 */
export async function getOptimizelyClient(sdkKey?: string | null): Promise<Client | null> {
  console.log('[FX] getOptimizelyClient called with sdkKey:', sdkKey?.slice(0, 8) + '...');

  // If no SDK key provided, return null immediately (V1 default)
  if (!sdkKey) {
    console.log('[FX] No SDK key provided, returning null');
    return null;
  }

  // Return cached instance if SDK key matches AND cache is not expired
  if (clientInstance !== null && cachedSdkKey === sdkKey && !isCacheExpired()) {
    console.log('[FX] Returning cached client instance');
    return clientInstance;
  }

  // If cache expired, invalidate
  if (clientInstance !== null && isCacheExpired()) {
    console.log('[FX] Cache expired, refreshing datafile...');
    clientInstance = null;
    clientPromise = null;
  }

  // If SDK key changed, invalidate cache
  if (cachedSdkKey && cachedSdkKey !== sdkKey) {
    console.warn('[FX] SDK key changed, resetting client');
    clientInstance = null;
    clientPromise = null;
  }

  // If initialization is in progress, wait for it
  if (clientPromise !== null) {
    console.log('[FX] Initialization in progress, waiting...');
    return clientPromise;
  }

  console.log('[FX] Starting new initialization...');

  // Cache the SDK key
  cachedSdkKey = sdkKey;

  // Create the initialization promise
  clientPromise = createOptimizelyClient(sdkKey).then(client => {
    clientInstance = client;
    cacheTimestamp = Date.now(); // Track when cache was created
    // Clear promise on completion (success or failure) so we can retry
    if (client === null) {
      clientPromise = null;
      cachedSdkKey = null;
      cacheTimestamp = null;
    }
    return client;
  });

  return clientPromise;
}

/**
 * Check if the SDK client is initialized
 * Useful for synchronous checks without triggering initialization
 */
export function isClientInitialized(): boolean {
  return clientInstance !== null;
}

/**
 * Get client synchronously if already initialized
 * Returns null if not yet initialized (does NOT trigger initialization)
 */
export function getClientSync(): Client | null {
  return clientInstance;
}

// For testing purposes only - resets singleton state
export function __resetForTesting(): void {
  clientInstance = null;
  clientPromise = null;
  cachedSdkKey = null;
  cacheTimestamp = null;
}
