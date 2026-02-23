---
id: story-6.3
epic: 6
title: README Documentation
status: draft
priority: medium
points: 2
assignee: ''
tags: [documentation, readme, onboarding]
created: 2025-12-11
---

# Story 6.3: README Documentation

## User Story

As a **new developer or stakeholder**,
I want **comprehensive README documentation**,
So that **I can understand and work with the project quickly**.

## Requirements Covered

- **NFR5**: Maintainability and documentation
- **ADR**: Project documentation standards

## Acceptance Criteria

### AC 6.3.1: Project Overview

**Given** the README
**When** someone reads it
**Then** they understand what Mosaic Bank Demo is

### AC 6.3.2: Quick Start

**Given** a new developer
**When** they follow the quick start
**Then** they can run the project locally in under 5 minutes

### AC 6.3.3: Architecture Overview

**Given** the README
**When** architecture is explained
**Then** the tech stack and patterns are clear

### AC 6.3.4: Environment Setup

**Given** environment variables section
**When** a developer reads it
**Then** they know all required variables and where to get them

### AC 6.3.5: Component Documentation

**Given** the component system
**When** documented
**Then** design-first architecture is explained

### AC 6.3.6: CMS Integration

**Given** the Optimizely integration
**When** documented
**Then** developers understand how CMS content flows

### AC 6.3.7: Deployment Guide

**Given** the deployment section
**When** followed
**Then** the project can be deployed to Vercel

### AC 6.3.8: Contributing Guidelines

**Given** a contributor
**When** they want to contribute
**Then** guidelines are clear

## Technical Notes

### README Structure

```markdown
# Mosaic Bank Demo

> A pre-sales demonstration website showcasing Optimizely's headless CMS capabilities for the banking industry.

![Mosaic Bank Demo](./docs/images/hero-screenshot.png)

## Overview

Mosaic Bank Demo is a fully-functional banking website built to demonstrate how Optimizely CMS can power modern, content-driven experiences. It features:

- 🏦 **Complete Banking UI** - Homepage, Products, About Us, and My Account pages
- 📝 **CMS-Driven Content** - All content managed through Optimizely Visual Builder
- ⚡ **Modern Stack** - Astro v5, Svelte 5, Tailwind CSS v4
- 🎨 **Reusable Components** - Design-first component architecture
- 👤 **Interactive Demo** - Mock user data for realistic banking experience

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [Astro](https://astro.build) | v5 | SSR Framework |
| [Svelte](https://svelte.dev) | v5 | Interactive Components |
| [Tailwind CSS](https://tailwindcss.com) | v4 | Styling |
| [daisyUI](https://daisyui.com) | v5 | UI Components |
| [Optimizely CMS](https://optimizely.com) | SaaS | Headless CMS |

## Quick Start

### Prerequisites

- Node.js 20+
- npm 10+
- Optimizely CMS account with API keys

### Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/your-org/mosaic-bank-demo.git
cd mosaic-bank-demo

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Add your Optimizely API keys to .env
# (See Environment Variables section below)

# Start development server
npm run dev
\`\`\`

The site will be available at `http://localhost:4321`

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPTIMIZELY_GRAPH_GATEWAY` | Yes | Graph API gateway URL |
| `OPTIMIZELY_GRAPH_SINGLE_KEY` | Yes | Public API key for published content |
| `OPTIMIZELY_GRAPH_APP_KEY` | Yes | Private API key for draft content |
| `OPTIMIZELY_PREVIEW_SECRET` | Yes | Secret for preview mode authentication |

### Getting API Keys

1. Log in to [Optimizely CMS](https://cms.optimizely.com)
2. Navigate to **Settings** > **API Keys**
3. Copy the required keys to your `.env` file

## Project Structure

\`\`\`
src/
├── components/
│   ├── design/          # Pure design components (no CMS dependency)
│   │   ├── hero/
│   │   ├── card/
│   │   └── ...
│   └── cms/             # CMS wrapper components
│       ├── HeroBlock.astro
│       ├── CardBlock.astro
│       └── ...
├── layouts/
│   └── Layout.astro     # Base layout with header/footer
├── lib/
│   ├── cms/             # CMS client and utilities
│   ├── mock/            # Mock data generators
│   └── utils/           # Shared utilities
├── pages/
│   ├── index.astro      # Homepage
│   ├── my-account.astro # My Account page
│   ├── [...page].astro  # CMS-driven pages
│   └── api/
│       └── preview.ts   # Preview mode endpoint
└── styles/
    └── global.css       # Global styles and Tailwind
\`\`\`

## Architecture

### Design-First Components

Components are built in two layers:

1. **Design Components** (`src/components/design/`)
   - Pure UI components with typed props
   - No CMS dependencies
   - Can be previewed at `/design`

2. **CMS Wrappers** (`src/components/cms/`)
   - Map CMS content types to design components
   - Handle GraphQL fragment definitions
   - Transform CMS data to component props

### Visual Builder Integration

The site uses Optimizely Visual Builder for page composition:

\`\`\`
Page (Experience)
└── Section (container with background/padding)
    └── Row (flex container)
        └── Column (grid span)
            └── Component (Hero, Card, etc.)
\`\`\`

### Server-Side Rendering

All pages are server-rendered by default. Interactive components use Svelte islands:

\`\`\`astro
<!-- Static by default -->
<HeroDesign {...props} />

<!-- Interactive when needed -->
<TransactionList client:visible transactions={data} />
\`\`\`

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run typecheck` | TypeScript validation |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, features, testimonials |
| `/products` | Product listing with cards |
| `/products/[slug]` | Individual product pages |
| `/about` | About Us with company info |
| `/my-account` | Interactive account dashboard |
| `/design` | Component preview gallery |

## My Account Demo

The My Account section demonstrates interactive features:

1. **First Visit**: Fetches random user from [randomuser.me](https://randomuser.me)
2. **Mock Data**: Generates accounts and transactions
3. **Persistence**: Data stored in localStorage
4. **Logout**: Clears data and generates new user

## Deployment

### Vercel (Recommended)

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
\`\`\`

### Environment Setup on Vercel

1. Go to Project Settings > Environment Variables
2. Add all variables from `.env.example`
3. Deploy

## Preview Mode

To preview draft content:

1. From Optimizely CMS, click "Preview" on any content
2. Or manually: `/api/preview?secret=YOUR_SECRET&slug=/path`
3. Exit preview: `/api/preview?exit=true`

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Run `npm run lint && npm run typecheck`
4. Submit a pull request

### Code Style

- TypeScript strict mode
- Prettier for formatting
- ESLint for linting
- Conventional commits recommended

## License

Private - Optimizely Demo Project

## Support

For questions about this demo, contact your Optimizely representative.
\`\`\`

### Additional Documentation Files

Consider creating these additional docs:

```
docs/
├── architecture.md      # Detailed architecture decisions
├── components.md        # Component documentation
├── cms-setup.md         # CMS configuration guide
└── troubleshooting.md   # Common issues and solutions
```

### Component Documentation Template

```markdown
## Hero Component

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| heading | string | Yes | Main headline |
| subHeading | string | No | Supporting text |
| backgroundImage | ImageProps | No | Background image |
| height | 'full' \| 'large' \| 'small' | No | Component height |
| textPlacement | 'left' \| 'center' \| 'right' | No | Text alignment |

### Usage

\`\`\`astro
<HeroDesign
  heading="Welcome to Mosaic Bank"
  subHeading="Your financial future starts here"
  height="large"
  textPlacement="center"
/>
\`\`\`
```

## Dependencies

- **Blocked by**: All other stories (documentation reflects final implementation)
- **Blocks**: None
- **Can parallel with**: Can be drafted early, finalized at end

## Definition of Done

- [ ] README.md created with all sections
- [ ] Project overview clear and concise
- [ ] Quick start gets developers running in 5 minutes
- [ ] Architecture overview explains design patterns
- [ ] Environment variables documented with sources
- [ ] All scripts documented
- [ ] Deployment guide is accurate
- [ ] Contributing guidelines included
- [ ] No broken links or outdated information
