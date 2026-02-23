// @ts-check
import { defineConfig, envField } from 'astro/config';

import svelte from '@astrojs/svelte';

import tailwindcss from '@tailwindcss/vite';
import basicSsl from '@vitejs/plugin-basic-ssl';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  integrations: [svelte()],

  // i18n configuration - enables Astro.currentLocale
  // CMS hostname is set to "All" so locale is determined from URL path
  i18n: {
    locales: ['en', 'es', 'de', 'fr', 'pt-BR'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false, // '/' instead of '/en/'
    },
    fallback: {
      'es': 'en',
      'de': 'en',
      'fr': 'en',
      'pt-BR': 'en',
    },
  },

  // Disable Astro Dev Toolbar overlay in development
  devToolbar: {
    enabled: false,
  },

  vite: {
    plugins: [tailwindcss(), basicSsl()],
  },

  // Enable HTTPS for local dev (required for CMS Visual Builder iframe)
  server: {
    https: true
  },

  adapter: vercel(),

  // Environment variable schema for type-safe env access
  env: {
    schema: {
      // Optimizely Graph
      OPTIMIZELY_GRAPH_SINGLE_KEY: envField.string({ context: 'server', access: 'secret' }),
      OPTIMIZELY_GRAPH_GATEWAY: envField.string({ context: 'server', access: 'public', default: 'https://cg.optimizely.com' }),
      OPTIMIZELY_GRAPH_APP_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      OPTIMIZELY_GRAPH_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),

      // CMS Configuration
      OPTIMIZELY_CMS_URL: envField.string({ context: 'client', access: 'public', optional: true }),

      // External Preview Configuration
      EXTERNAL_PREVIEW_ENABLED: envField.boolean({ context: 'server', access: 'public', default: false }),
      EXTERNAL_PREVIEW_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      PUBLIC_PREVIEW_DELAY: envField.number({ context: 'client', access: 'public', default: 750 }),
    }
  }
});