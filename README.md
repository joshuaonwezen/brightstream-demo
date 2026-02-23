# Brightstream Bank Demo

An Optimizely CMS showcase built with Astro v5, Svelte 5, and Tailwind CSS v4. Demonstrates Visual Builder, content types, and preview mode for pre-sales teams.

## Demo Credentials

| Persona | Username | Password |
|---------|----------|----------|
| Personal Banking (Sarah Johnson) | `personal@brightstream.com` | any text |
| Business Banking (Michael Chen) | `business@brightstream.com` | any text |

## Quick Start

```bash
npm install
npm run dev      # Start dev server at localhost:4321
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Build for production to `./dist/` |
| `npm run preview` | Preview production build locally |

### CMS Commands

| Command | Description |
|---------|-------------|
| `npm run cms:login` | Authenticate with Optimizely CMS |
| `npm run cms:push` | Push content types and styles to CMS |
| `npm run cms:push:dry` | Dry run - outputs manifest without pushing |

### GraphQL Codegen

| Command | Description |
|---------|-------------|
| `npm run codegen` | Generate GraphQL schema files only |
| `npm run codegen:sdk` | Generate schema + TypeScript SDK |

**When to run codegen:**
1. After pushing content types to CMS (`npm run cms:push`)
2. Wait 10-15 seconds for Optimizely Graph to sync
3. Run `npm run codegen:sdk` to regenerate types

If codegen fails with "Unknown type" errors, wait longer and retry - Graph may still be syncing.

## Project Structure

```
src/
├── cms/                        # CMS Integration Layer
│   ├── components/             # CMS components with co-located definitions
│   │   ├── _Components.astro   # Central component switcher
│   │   └── ComponentName/
│   │       ├── ComponentName.astro       # Astro template
│   │       ├── ComponentName.types.ts    # Content type + display template
│   │       └── componentName.graphql     # GraphQL fragment
│   ├── compositions/           # Section, Row, Column for Visual Builder
│   └── experiences/            # Experience (page) renderers
├── design/                     # Pure visual components (NO CMS dependencies)
├── components/ui/              # Site chrome (Header, Footer, Navigation)
├── graphql/                    # GraphQL client and SDK helpers
└── pages/
    ├── [...page].astro         # Catch-all CMS router
    └── preview.astro           # CMS preview route
```

## Environment Variables

Required in `.env`:

```bash
OPTIMIZELY_GRAPH_SINGLE_KEY=<your-graph-single-key>

# For CMS management
OPTIMIZELY_CMS_CLIENT_ID=<your-client-id>
OPTIMIZELY_CMS_CLIENT_SECRET=<your-client-secret>

# For preview mode
OPTIMIZELY_GRAPH_APP_KEY=<your-app-key>
OPTIMIZELY_GRAPH_SECRET=<your-secret>
```

## Documentation

- [CMS Sync Workflow](docs/CMS_SYNC_WORKFLOW.md) - Synchronizing content types with CMS
- [CLAUDE.md](CLAUDE.md) - AI assistant instructions and architecture details

## Tech Stack

- **Framework**: Astro v5
- **UI Components**: Svelte 5
- **Styling**: Tailwind CSS v4 + daisyUI v5
- **CMS**: Optimizely SaaS CMS with Visual Builder
- **Data**: GraphQL via Optimizely Graph
