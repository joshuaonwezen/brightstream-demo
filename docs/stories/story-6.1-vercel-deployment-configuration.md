---
id: story-6.1
epic: 6
title: Vercel Deployment Configuration
status: draft
priority: critical
points: 3
assignee: ''
tags: [deployment, vercel, ci-cd, environment]
created: 2025-12-11
---

# Story 6.1: Vercel Deployment Configuration

## User Story

As a **developer**,
I want **the project configured for Vercel deployment with proper environment variables**,
So that **the demo can be deployed and showcased to clients**.

## Requirements Covered

- **NFR3**: Performance target (90+ Lighthouse, sub-3s load)
- **NFR6**: Preview environment within 24h of project start
- **ADR**: Vercel deployment strategy

## Acceptance Criteria

### AC 6.1.1: Vercel Configuration File

**Given** the project root
**When** deployment is configured
**Then** a `vercel.json` file exists with proper settings

### AC 6.1.2: Environment Variables

**Given** deployment configuration
**When** environment variables are documented
**Then** all required variables are listed:
  - `OPTIMIZELY_GRAPH_GATEWAY`
  - `OPTIMIZELY_GRAPH_SINGLE_KEY`
  - `OPTIMIZELY_GRAPH_APP_KEY`
  - `OPTIMIZELY_PREVIEW_SECRET`

### AC 6.1.3: SSR Output Mode

**Given** the Astro configuration
**When** the project builds
**Then** output mode is `'server'` for full SSR support

### AC 6.1.4: Build Command

**Given** Vercel deployment
**When** build runs
**Then** it executes `npm run build` successfully

### AC 6.1.5: Framework Detection

**Given** Vercel project setup
**When** framework is detected
**Then** Vercel recognizes Astro and configures accordingly

### AC 6.1.6: Edge Functions Support

**Given** the Vercel adapter
**When** configured
**Then** API routes can use edge functions if needed

### AC 6.1.7: Preview Deployments

**Given** a pull request
**When** code is pushed
**Then** Vercel creates a preview deployment automatically

### AC 6.1.8: Production Domain

**Given** the production deployment
**When** configured
**Then** a production domain is assigned (e.g., mosaic-bank-demo.vercel.app)

### AC 6.1.9: Environment Separation

**Given** multiple environments
**When** configured
**Then** preview and production have separate environment variable sets

### AC 6.1.10: Build Performance

**Given** the build process
**When** deployment completes
**Then** build time is under 2 minutes

## Technical Notes

### vercel.json Configuration

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "astro",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "devCommand": "npm run dev",
  "regions": ["iad1"],
  "headers": [
    {
      "source": "/fonts/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    },
    {
      "source": "/_astro/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ],
  "rewrites": [
    {
      "source": "/api/preview",
      "destination": "/api/preview"
    }
  ]
}
```

### Environment Variables Template

Create `.env.example` for documentation:

```bash
# Optimizely Graph Configuration
# Get these from Optimizely CMS Dashboard > Settings > API Keys

# Graph Gateway URL (usually https://cg.optimizely.com)
OPTIMIZELY_GRAPH_GATEWAY=https://cg.optimizely.com

# Single Key for public queries (published content)
OPTIMIZELY_GRAPH_SINGLE_KEY=your_single_key_here

# App Key for authenticated queries (draft content in preview)
OPTIMIZELY_GRAPH_APP_KEY=your_app_key_here

# Preview Secret for preview mode authentication
OPTIMIZELY_PREVIEW_SECRET=your_preview_secret_here

# Optional: Feature Experimentation
# OPTIMIZELY_FX_SDK_KEY=your_fx_sdk_key_here
```

### Astro Configuration for Vercel

```typescript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  adapter: vercel({
    // Enable edge middleware if needed
    edgeMiddleware: false,
    // Function configuration
    functionPerRoute: false,
    // Image optimization
    imageService: true,
    // ISR configuration (optional)
    isr: {
      // Cache pages for 60 seconds
      expiration: 60,
      // Exclude preview routes from caching
      exclude: ['/api/preview', '/preview/**'],
    },
  }),
  integrations: [
    svelte(),
    tailwind({ applyBaseStyles: false }),
  ],
  // Vite configuration for environment variables
  vite: {
    define: {
      'import.meta.env.OPTIMIZELY_GRAPH_GATEWAY': JSON.stringify(process.env.OPTIMIZELY_GRAPH_GATEWAY),
    },
  },
});
```

### Vercel Project Settings

Configure in Vercel Dashboard:

```yaml
Build & Development Settings:
  Framework Preset: Astro
  Build Command: npm run build
  Output Directory: dist
  Install Command: npm install
  Development Command: npm run dev

Root Directory: ./

Node.js Version: 20.x

Environment Variables:
  - OPTIMIZELY_GRAPH_GATEWAY (Production, Preview, Development)
  - OPTIMIZELY_GRAPH_SINGLE_KEY (Production, Preview, Development)
  - OPTIMIZELY_GRAPH_APP_KEY (Production, Preview, Development)
  - OPTIMIZELY_PREVIEW_SECRET (Production, Preview, Development)
```

### GitHub Integration

If using GitHub, set up automatic deployments:

```yaml
# Automatic Deployments
Production Branch: main
Preview Branches: All other branches

# Build Triggers
- Push to main → Production deployment
- Push to feature branch → Preview deployment
- Pull request → Preview deployment with comment
```

### Performance Optimizations

```json
// In vercel.json - additional optimizations
{
  "crons": [],
  "functions": {
    "api/**/*.ts": {
      "maxDuration": 10
    }
  },
  "images": {
    "domains": ["randomuser.me"],
    "formats": ["image/avif", "image/webp"],
    "minimumCacheTTL": 60
  }
}
```

### Deployment Scripts

Add to `package.json`:

```json
{
  "scripts": {
    "build": "astro build",
    "preview": "astro preview",
    "deploy": "vercel",
    "deploy:prod": "vercel --prod"
  }
}
```

### Environment Variable Validation

Create a utility to validate environment variables at build time:

```typescript
// src/lib/env.ts
function getRequiredEnv(key: string): string {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const env = {
  graphGateway: getRequiredEnv('OPTIMIZELY_GRAPH_GATEWAY'),
  graphSingleKey: getRequiredEnv('OPTIMIZELY_GRAPH_SINGLE_KEY'),
  graphAppKey: import.meta.env.OPTIMIZELY_GRAPH_APP_KEY || '',
  previewSecret: import.meta.env.OPTIMIZELY_PREVIEW_SECRET || '',
};
```

## Dependencies

- **Blocked by**: Story 1.1 (Project Initialization with Vercel adapter)
- **Blocks**: None (can be set up early)
- **Can parallel with**: All other stories

## Definition of Done

- [ ] `vercel.json` created with proper configuration
- [ ] `.env.example` documents all required variables
- [ ] Environment variables configured in Vercel dashboard
- [ ] Build completes successfully on Vercel
- [ ] Preview deployments work for branches
- [ ] Production deployment accessible
- [ ] SSR routes function correctly
- [ ] Static assets properly cached
- [ ] Build time under 2 minutes
