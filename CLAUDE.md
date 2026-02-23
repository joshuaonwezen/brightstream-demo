# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Brightstream Bank Demo is an Optimizely CMS showcase built with Astro v5, Svelte 5, and Tailwind CSS v4. It demonstrates Visual Builder, content types, and preview mode for pre-sales teams.

**Key Principles:**
- **Design-First**: Implement from Brightstream design HTML (`public/design/Brightstream-bank/*.html`)
- **SSR-First**: Server-render everything, hydrate only interactive components (Carousel, Collapse, Navigation)
- **Composition-Based**: Visual Builder's Section/Row/Column hierarchy drives page structure

## Commands

```bash
npm run dev      # Start dev server at localhost:4321
npm run build    # Build for production
npm run preview  # Preview production build
```

**CMS CLI (content type/style management):**
```bash
npm run cms:login     # Authenticate with CMS
npm run cms:push      # Push content types and styles to CMS
npm run cms:push:dry  # Dry run - outputs manifest without pushing
npm run codegen       # Generate TypeScript types from GraphQL
```

**Important:** After pushing types/styles, wait 10-15 seconds for Optimizely Graph to sync before running codegen.

## Architecture

### Folder Structure

```
src/
├── cms/                        # CMS Integration Layer
│   ├── components/             # CMS components with co-located definitions
│   │   ├── _Components.astro   # Central component switcher (maps __typename)
│   │   ├── allComponents.graphql
│   │   └── ComponentNameComponent/
│   │       ├── ComponentName.astro       # Astro template
│   │       ├── ComponentName.types.ts    # Content type + display template (SDK)
│   │       └── componentName.graphql     # GraphQL fragment
│   ├── compositions/           # Section, Row, Column for Visual Builder
│   └── experiences/            # Experience (page) renderers
├── components/ui/              # Site chrome (Header, Footer, Navigation)
├── graphql/                    # GraphQL client and SDK helpers
├── layouts/Layout.astro        # Main layout wrapper
├── lib/                        # Utilities (mock data, content helpers)
└── pages/
    ├── [...page].astro         # Catch-all CMS router
    └── preview.astro           # CMS preview route

public/
└── design/
    └── Brightstream-bank/      # Static HTML design templates (source of truth)
        ├── index.html          # Homepage design
        ├── personal.html       # Personal banking design
        ├── business.html       # Business banking design
        ├── about.html          # About page design
        └── articles.html       # Articles page design
```

### Component Creation Pattern

Every CMS component requires 3 files:
1. `ComponentName.astro` - Template using `__generated/sdk` types
2. `ComponentName.types.ts` - Content type + display template using `@optimizely/cms-sdk`
3. `componentName.graphql` - GraphQL fragment

After creating, add fragment to `allComponents.graphql` under `AllComponentsExceptGrid`.

**Content Type Definition Pattern (`ComponentName.types.ts`):**
```typescript
import { contentType, displayTemplate } from '@optimizely/cms-sdk';

export const ComponentNameContentType = contentType({
  key: 'ComponentName',
  displayName: 'Component Name',
  baseType: '_component',
  compositionBehaviors: ['elementEnabled'],
  properties: {
    Heading: { type: 'string', localized: true, group: 'content' },
    Body: { type: 'richText', localized: true, group: 'content' },
    Image: { type: 'contentReference', allowedTypes: ['_image'], group: 'content' },
  },
});

export const DefaultComponentNameTemplate = displayTemplate({
  key: 'DefaultComponentName',
  displayName: 'Component Name - Default',
  contentType: 'ComponentName',
  isDefault: true,
  settings: {
    variant: {
      displayName: 'Variant',
      editor: 'select',
      choices: {
        default: { displayName: 'Default', sortOrder: 10 },
        alternate: { displayName: 'Alternate', sortOrder: 20 },
      },
    },
  },
});
```

### Visual Builder Hierarchy

```
Experience (Page)
└── composition.grids[] (Section nodes)
    └── Section
        └── nodes[] (Row nodes)
            └── Row
                └── nodes[] (Column nodes)
                    └── Column
                        └── nodes[] (Component nodes)
```

### Client Hydration Directives

| Directive | Use Case |
|-----------|----------|
| `client:visible` | Carousel, Collapse (lazy load) |
| `client:load` | MyAccountDashboard (needs localStorage) |
| `client:media="(max-width: 768px)"` | Mobile navigation |

## Styling

Uses Tailwind CSS v4 with daisyUI v5. Theme defined in `src/styles/global.css`.

**Brand Colors:**
- `shark` (#191C1F) - Dark sections, primary text
- `prism-blue` (#7F84F6) - Primary accent
- `prism-coral` (#F08389) - Secondary accent

**Section Classes:** `.section-light`, `.section-dark`, `.section-gray`

## GraphQL Patterns

**Rich text fields:** Always request `{ html }`
```graphql
Body { html }
```

**Content references:**
```graphql
Image { ...ContentUrl }
```

## Environment Variables

Required: `OPTIMIZELY_GRAPH_SINGLE_KEY`

Preview mode requires: `OPTIMIZELY_GRAPH_APP_KEY`, `OPTIMIZELY_GRAPH_SECRET`

## Skills

### Primary Skills (Use These)

| Skill | When to Use |
|-------|-------------|
| **design-to-component** | **ALWAYS use first** when implementing from `design/Brightstream-bank/*.html`. Preserves exact HTML structure, CSS values, and design fidelity. |
| **design-verification** | **ALWAYS use after implementing** to compare design HTML against CMS implementation. Captures screenshots and verifies visual fidelity. |
| **cms-component-builder** | After design-to-component, use for creating `.types.ts`, `.graphql`, and CMS integration |
| **visual-builder-compositions** | Section/Row/Column layouts, Visual Builder structure |
| **content-api-manager** | Update CMS content via API (headings, text, display settings) |
| **cms-design-matcher** | Verify implementation matches CMS configuration (debugging only) |
| **page-preview-verification** | Debug preview issues, verify new components work in CMS Visual Builder preview |

### Design Implementation Workflow

**When implementing components from design:**

```
1. UNDERSTAND CONTEXT (visual-builder-compositions)
   → How will this component receive data?
   → What displaySettings will it inherit from Section/Row/Column?
   → Is this a standalone component or part of a grid?

2. IMPLEMENT VISUAL (design-to-component)
   → Copy exact HTML from design/Brightstream-bank/*.html
   → Map CSS to Tailwind, preserve structure
   → Wire up CMS data bindings (Heading, Body, Links, etc.)

3. CREATE CMS INTEGRATION (cms-component-builder)
   → Create .types.ts content type definition
   → Create .graphql fragment
   → Add fragment to ElementData in BOTH experience queries
   → Run cms:push and codegen

4. VERIFY PREVIEW (page-preview-verification) ← ALWAYS RUN THIS
   → Test component in CMS Visual Builder preview mode
   → Ensure component is registered in _Components.astro
   → Debug if "Unknown Component Type" or blank sections appear
   → Verify multi-column layouts use CSS Grid (not Flexbox)

5. VERIFY DESIGN FIDELITY (design-verification)
   → Compare design HTML vs CMS implementation screenshots
   → Verify CSS values, colors, spacing match exactly
   → Document any intentional deviations

6. VERIFY CMS CONFIG (cms-design-matcher)
   → (Optional) Debug if output doesn't match CMS configuration
```

### Page Preview Verification Checklist

**ALWAYS verify after implementing any component or page layout:**

- [ ] Component renders in preview (not "Unknown Component Type")
- [ ] Component data fields are populated (not null/empty)
- [ ] Multi-column layouts display correctly (not stacked vertically)
- [ ] On-page editing works (data-epi-edit attributes present)
- [ ] Section click-to-scroll works (data-epi-block-id attributes present)
- [ ] No console errors in browser dev tools
- [ ] No height feedback loop (page not continuously resizing)

**CRITICAL - Layout Mode for Preview:**

CMS Preview disables Flexbox. For multi-column card layouts, use CSS Grid:

```typescript
// GOOD - Works in preview (uses CSS Grid)
createRow('Cards Grid', [...], { layoutMode: 'gridAutoFit' })

// BAD - Breaks in preview (uses Flexbox)
createRow('Cards Grid', [...], { showAsRowFrom: 'md' })
```

Available grid modes: `gridAutoFit`, `gridAutoFit380`, `gridAutoFitArticles`, `gridBusinessFeatures`, `grid2`, `grid3`, `grid4`

### Understanding the Data Flow

**CRITICAL:** Before implementing any component, understand how data flows through Visual Builder:

```
Experience (Page)
└── composition.grids[] → Section receives displaySettings (background, padding)
    └── nodes[] → Row receives displaySettings (columns, gap, alignment)
        └── nodes[] → Column receives displaySettings (span, padding)
            └── nodes[] → Component receives:
                           • data (component content: Heading, Body, Image)
                           • displaySettings (component-level: variant, layout)
                           • displayTemplateKey (which template to use)
```

**What this means for implementation:**
- **Component styling** (colors, fonts, hover effects) → handled in `.astro` file
- **Layout context** (grid placement, spacing between items) → handled by Section/Row/Column
- **Display settings** → some come from component, some inherit from parent compositions

**Critical Rule:** The HTML in `.astro` files should closely mirror the design HTML. Do NOT reinvent markup - adapt it.

### Secondary Skills

- **astro-component-patterns**: Astro SSR patterns, Svelte islands, client directives
- **optimizely-fx-integration**: A/B testing, feature flags
- **brightstream-design-parser**: Reference documentation (merged into design-to-component)

## Design Verification Workflow

**Full workflow documentation:** [docs/design-to-cms-workflow.md](docs/design-to-cms-workflow.md)

### Design Reference Files

Static HTML design files are accessible at:
| Page | Design URL | CMS URL |
|------|-----------|---------|
| Homepage | `https://localhost:4321/design/Brightstream-bank/index.html` | `/` |
| Personal | `https://localhost:4321/design/Brightstream-bank/personal.html` | `/personal` |
| Business | `https://localhost:4321/design/Brightstream-bank/business.html` | `/business` |
| Wealth | `https://localhost:4321/design/Brightstream-bank/wealth.html` | `/wealth` |
| About | `https://localhost:4321/design/Brightstream-bank/about.html` | `/about` |
| Articles | `https://localhost:4321/design/Brightstream-bank/articles.html` | `/articles` |

**Source files:** `public/design/Brightstream-bank/*.html`

### Quick Verification Commands

```bash
# Capture comparison screenshots
npx tsx .claude/skills/design-verification/scripts/capture-comparison.ts --page=homepage

# Run automated verification (1% threshold)
npx playwright test .claude/skills/design-verification/scripts/verify-page.spec.ts -- --page=homepage

# Verify specific section
npx playwright test .claude/skills/design-verification/scripts/verify-section.spec.ts -- --section=hero

# View screenshots
Read .claude/skills/design-verification/output/homepage-design.png
Read .claude/skills/design-verification/output/homepage-cms.png
```

### Pass/Fail Criteria

| Threshold | Meaning | Action |
|-----------|---------|--------|
| **< 1%** | Pixel-perfect | ✅ Implementation complete |
| **1-5%** | Minor diff | ⚠️ Review, may be font rendering |
| **> 5%** | Mismatch | ❌ Must fix and re-verify |

### Verification Process

1. **Capture screenshots** using design-verification skill
2. **Visual review** using Read tool on PNG files
3. **Run automated comparison** with Playwright
4. **Fix issues** if verification fails
5. **Re-verify** until pass at ≤1% threshold

## Scratch Files

**IMPORTANT:** When creating temporary files for debugging, API queries, or CMS data inspection, place them in `.scratch/` (gitignored), NOT in the project root.

Examples of scratch files:
- API query scripts: `test-*.mjs`, `check-*.ts`, `get-*.ts`
- CMS response snapshots: `*.json`
- One-off utility scripts: `apply-*.ts`, `create-*.ts`

```bash
# Good - files go in .scratch/
.scratch/test-homepage-query.mjs
.scratch/current-composition.json

# Bad - clutters project root
test-homepage-query.mjs
current-composition.json
```

## Site Settings (CMS Configuration)

**Location in CMS:** Content Root → Settings → Site Settings

The `SiteSettings` content type stores global configuration:

| Property | Description |
|----------|-------------|
| `OptimizelyWebProjectId` | Web Experimentation project ID (for A/B testing) |
| `OdpPublicKey` | ODP Tracker ID (for Data Platform tracking) |
| `HeaderNavigationLinks` | Main navigation links in the site header |

**To configure:**
1. Log into Optimizely CMS
2. Navigate to Content → Settings folder
3. Create or edit "Site Settings" content item
4. Configure the integration keys (see sections below)
5. Publish the content

**GraphQL Query:** `sdk.getSiteSettings({ loc: 'en' })`

**Note:** Footer links remain hardcoded in `Footer.astro` for simplicity.

## Optimizely Integrations

### Web Experimentation (A/B Testing)

Client-side A/B testing using Optimizely Web Experimentation.

**Site Settings Property:** `OptimizelyWebProjectId`

**How to find the Project ID:**
1. Log into [Optimizely Web](https://app.optimizely.com)
2. Select your project
3. Go to Settings → Implementation
4. Copy the Project ID from the snippet URL: `cdn.optimizely.com/js/{PROJECT_ID}.js`

**Implementation:** [Layout.astro](src/layouts/Layout.astro) loads the script in `<head>` (for flicker-free rendering):
```html
<script src="https://cdn.optimizely.com/js/{projectId}.js"></script>
```

**CMS Preview Guard:** Script is NOT loaded when `isCmsPreview` is true to prevent tracking in Visual Builder.

### Optimizely Data Platform (ODP)

Customer data tracking and identification using ODP (formerly Zaius).

**Site Settings Property:** `OdpPublicKey` (this is the ODP Tracker ID)

**How to find the Tracker ID:**
1. Log into [Optimizely Data Platform](https://app.zaius.com)
2. Go to **Data Setup → Integrations**
3. Click **JavaScript Tag**
4. Copy the **Tracker ID** shown at the bottom (e.g., `xOj2uLjIt4aE4HXXcQg-Lg`)

**Implementation Files:**
- [OdpTracking.astro](src/components/tracking/OdpTracking.astro) - Script injection and pageview tracking
- [odp.ts](src/lib/demo/odp.ts) - Customer identification and event tracking helpers

**ODP Script URL (CloudFront CDN):**
```
https://d1igp3oop3iho5.cloudfront.net/v2/{TRACKER_ID}/zaius-min.js
```

**Features:**
- **Automatic pageview tracking** on initial load and Astro client-side navigation
- **Customer identification** via `zaius.customer()` for demo personas
- **Event tracking** via `zaius.event()` for custom events
- **CMS Preview Guard:** Pageview events are NOT tracked when in CMS Visual Builder edit mode

**ODP API Usage:**
```typescript
// Customer identification (src/lib/demo/odp.ts)
window.zaius.customer({
  customer_id: 'user-123',
  email: 'user@example.com',
  first_name: 'John',
  // ... other attributes
});

// Event tracking
window.zaius.event('pageview');
window.zaius.event('demo_login', { persona_id: 'persona-1' });
```

### Feature Experimentation (Server-Side)

For server-side A/B testing and feature flags, see the **optimizely-fx-integration** skill.

**Environment Variable:** `OPTIMIZELY_FX_SDK_KEY`

This is separate from Web Experimentation and uses the Optimizely Feature Experimentation SDK for:
- Server-side variant resolution
- Feature flags with variables
- CMS content experiments

## BMAD Workflows

This project uses BMAD methodology. Key workflows available via slash commands:
- `/bmad:bmm:workflows:dev-story` - Execute stories
- `/bmad:bmm:workflows:create-story` - Create new stories
- `/bmad:bmm:workflows:code-review` - Code review

### CMS Design Developer Customization

For CMS/design implementation work, load the agent customization:
`.bmad/bmm/agent-customizations/cms-design-developer.md`

This extends the DEV agent with:
- Required skills for design-to-CMS work
- Extended Definition of Done with design verification
- Implementation sequence for component creation
- Quality gates including visual verification pass
