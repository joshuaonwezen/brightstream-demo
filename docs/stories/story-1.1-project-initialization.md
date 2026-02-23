---
id: story-1.1
epic: 1
title: Project Initialization
status: completed
priority: critical
points: 3
assignee: ''
tags: [foundation, setup, astro]
created: 2025-12-11
---

# Story 1.1: Project Initialization

## User Story

As a **developer**,
I want **a properly configured Astro project with all required integrations**,
So that **I have a solid foundation to build the Mosaic Bank demo**.

## Requirements Covered

- **FR**: Foundation for all FRs
- **NFR**: NFR2 (SSR-first), NFR5 (Maintainability), NFR7 (TypeScript)
- **ADR**: Fresh Astro project initialization (Architecture decision)

## Acceptance Criteria

### AC 1.1.1: Astro Project Created

**Given** a fresh project directory
**When** the initialization commands are run
**Then** an Astro v5 project is created with TypeScript strict mode

### AC 1.1.2: Svelte Integration

**Given** the Astro project
**When** Svelte integration is added
**Then** `.svelte` files can be used as components
**And** Svelte 5 runes syntax is supported

### AC 1.1.3: Tailwind Integration

**Given** the Astro project
**When** Tailwind integration is added
**Then** Tailwind CSS v4 is configured with `applyBaseStyles: false`

### AC 1.1.4: Vercel Adapter

**Given** the Astro project
**When** Vercel adapter is installed
**Then** `astro.config.mjs` uses `@astrojs/vercel` adapter
**And** output mode is set to `'server'` for SSR

### AC 1.1.5: Optimizely SDK

**Given** the Astro project
**When** dependencies are installed
**Then** `@optimizely/cms-sdk` package is available
**And** `@optimizely/cms-cli` is installed as a dev dependency

### AC 1.1.6: daisyUI

**Given** the Astro project
**When** dependencies are installed
**Then** `daisyui@latest` is available as a dev dependency

## Technical Notes

### Initialization Commands

```bash
# Create Astro project with TypeScript
npm create astro@latest mosaic-bank-demo -- --template minimal --typescript strict

cd mosaic-bank-demo

# Add integrations
npx astro add svelte
npx astro add tailwind
npx astro add vercel

# Install Optimizely SDK
npm install @optimizely/cms-sdk

# Install daisyUI
npm install -D daisyui@latest

# Install dev dependencies
npm install -D @optimizely/cms-cli
```

### Astro Config Structure

```typescript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  integrations: [
    svelte(),
    tailwind({ applyBaseStyles: false }),
  ],
});
```

## Tasks/Subtasks

### Task 1: Create Astro Project [AC 1.1.1]
- [x] Run `npm create astro@latest` with minimal template and TypeScript strict
- [x] Verify project structure created correctly
- [x] Confirm `tsconfig.json` has strict mode enabled

### Task 2: Add Svelte Integration [AC 1.1.2]
- [x] Run `npx astro add svelte`
- [x] Verify Svelte 5 is installed (check package.json)
- [x] Create test `.svelte` file to confirm runes syntax works

### Task 3: Add Tailwind Integration [AC 1.1.3]
- [x] Run `npx astro add tailwind`
- [x] Configure `applyBaseStyles: false` in astro.config.mjs (Note: Tailwind v4 uses @tailwindcss/vite plugin)
- [x] Verify Tailwind CSS v4 is installed

### Task 4: Add Vercel Adapter [AC 1.1.4]
- [x] Run `npx astro add vercel`
- [x] Set `output: 'server'` in astro.config.mjs
- [x] Verify adapter configuration

### Task 5: Install Optimizely SDK [AC 1.1.5]
- [x] Run `npm install @optimizely/cms-sdk`
- [x] Run `npm install -D @optimizely/cms-cli`
- [x] Verify packages in package.json

### Task 6: Install daisyUI [AC 1.1.6]
- [x] Run `npm install -D daisyui@latest`
- [x] Verify package in devDependencies

### Task 7: Validation
- [x] Run `npm run dev` - confirm no errors
- [x] Run `npm run build` - confirm successful build
- [x] Verify all dependencies in package.json

## Dev Notes

### Architecture Context
- This is a greenfield Astro v5 project using the minimal template
- SSR mode required for Optimizely CMS preview functionality
- Svelte 5 islands for interactive components (Carousel, Collapse)
- Tailwind v4 with daisyUI for styling system

### Key Decisions
- Using `applyBaseStyles: false` to prevent Tailwind from overriding daisyUI styles
- Vercel adapter for serverless SSR deployment
- TypeScript strict mode for type safety

### Testing Approach
- No unit tests for this story (infrastructure setup)
- Validation via successful dev server start and build

## Dependencies

- **Blocked by**: None (this is the first story)
- **Blocks**: All other stories in Epic 1

## Definition of Done

- [x] Astro v5 project created with TypeScript strict mode
- [x] Svelte integration installed and working
- [x] Tailwind CSS v4 integration installed
- [x] Vercel adapter configured for SSR
- [x] `@optimizely/cms-sdk` installed
- [x] `daisyui` installed as dev dependency
- [x] `@optimizely/cms-cli` installed as dev dependency
- [x] `npm run dev` starts without errors
- [x] `npm run build` completes without errors

---

## Dev Agent Record

### Implementation Plan
Sequential task execution following AC order.

### Debug Log
- Astro create CLI interactive mode required workaround (created in subfolder, moved files)
- Tailwind v4 uses @tailwindcss/vite plugin instead of @astrojs/tailwind (no applyBaseStyles option needed)

### Completion Notes
All ACs verified. Build passes. Dependencies:
- astro: ^5.16.5
- @astrojs/svelte: ^7.2.3, svelte: ^5.45.8
- @tailwindcss/vite: ^4.1.17, tailwindcss: ^4.1.17
- @astrojs/vercel: ^9.0.2
- @optimizely/cms-sdk: ^0.1.0-alpha.16
- @optimizely/cms-cli: ^0.1.0-alpha.10 (dev)
- daisyui: ^5.5.11 (dev)

---

## File List
- package.json (created)
- astro.config.mjs (created)
- tsconfig.json (created)
- svelte.config.js (created)
- src/pages/index.astro (created)
- src/styles/global.css (created)
- public/ (created)
- .vscode/ (created)

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Story completed - all ACs verified | Dev Agent (Amelia) |
