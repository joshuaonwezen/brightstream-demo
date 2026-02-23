---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
inputDocuments:
  - docs/prd.md
  - docs/PROJECT-BRIEF.md
  - docs/stories/story-homepage-visual-builder-mapping.md
workflowType: 'architecture'
lastStep: 10
project_name: 'Prism Bank Demo'
user_name: 'Jonat'
date: '2025-12-11'
---

# Architecture Decision Document — Prism Bank Demo

## Executive Summary

This document defines the architectural decisions for Prism Bank Demo (formerly Mosaic Bank), an Optimizely CMS showcase built with Astro v5, Svelte 5, and Tailwind CSS v4. The architecture prioritizes **design-first component development**, enabling rapid visual iteration independent of CMS integration.

**Key Architectural Principles:**

1. **Design-First** — Pure visual components live separately from CMS wrappers
2. **SSR-First** — Server-render everything, hydrate only what needs interactivity
3. **Composition-Based** — Visual Builder's Section/Row/Column hierarchy drives page structure
4. **Demo-Optimized** — Mock data and one-click deployment for pre-sales use

---

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**

- Design-first component architecture with CMS-agnostic visual components
- Visual Builder integration via Section/Row/Column compositions
- Catch-all page routing from CMS paths (`[...page].astro`)
- Preview mode for draft content with visual indicator
- Mock authenticated user experience (My Account) using randomuser.me
- 10 CMS-managed components (8 Tier 1 + 2 Tier 2 + MyAccountDashboard)
- 5 demo pages: Homepage, Personal Banking, Business Banking, About, My Account

**Non-Functional Requirements:**

- Visual impact: Production-quality design indistinguishable from real bank
- Performance: SSR-first with minimal client-side JavaScript (Svelte islands)
- Deployability: One-click Vercel deploy with single required env var
- Maintainability: Clear separation between design and CMS concerns
- Responsiveness: Mobile, tablet, desktop breakpoints

**Scale & Complexity:**

- Primary domain: Web (SSR with headless CMS)
- Complexity level: Low-Medium
- Estimated architectural components: ~15 (10 CMS components + 3 compositions + layout + utilities)

### Technical Constraints & Dependencies

| Constraint | Impact | Mitigation |
|------------|--------|------------|
| `@optimizely/cms-sdk` is React-focused beta | Cannot use React hooks/components | Use `GraphClient` directly for SSR |
| Astro v5 SSR mode | Server-rendered by default | Use `client:*` directives only for interactive components |
| Svelte 5 with runes | New reactivity model | Carousel, Collapse, MyAccountDashboard use Svelte islands |
| Tailwind v4 + daisyUI v5 | Latest versions, less documentation | Stick to stable patterns, use theme config |
| randomuser.me external API | Rate limits possible | Cache in localStorage, single fetch per session |

### Cross-Cutting Concerns

| Concern | Description | Resolution |
|---------|-------------|------------|
| Display Settings | CMS-driven styling (spacing, colors, alignment) | Centralized `getDisplayStyles()` utility |
| Component Registry | Type-to-component mapping | Single registry file with lazy imports |
| Data Transformation | GraphQL → Design props | Mapper functions per component type |
| Preview Mode | Draft content access | Cookie + query param, visual indicator |
| Design/CMS Boundary | Separation of concerns | Design components accept simple props only |

---

## Starter Template & Initialization

### Selected Approach: Fresh Astro Project

**Rationale:**

- PRD specifies design-first architecture not present in any existing starter
- Custom Mosaic Bank branding requires clean slate
- Visual Builder compositions can be selectively ported from opti-astro reference
- One-click deploy requires minimal, clean codebase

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

### Astro Configuration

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

---

## Core Architectural Decisions

### ADR-001: Design-First Component Architecture

**Decision:** Separate pure visual components from CMS-aware wrappers.

**Context:** The PRD requires rapid visual iteration and the ability to preview components without CMS dependencies. Pre-sales engineers may need to quickly customize visuals.

**Structure:**

```
src/
├── design/                    # Pure visual components (NO CMS)
│   ├── components/
│   │   ├── Hero.astro
│   │   ├── Card.astro
│   │   └── ...
│   └── pages/
│       └── index.astro        # /design route - component gallery
│
└── components/
    └── cms/                   # CMS-aware wrappers
        ├── Hero.astro         # Imports design/Hero, maps CMS data
        ├── Card.astro
        └── ...
```

**Consequences:**

- Design components accept simple TypeScript interfaces (no GraphQL types)
- CMS wrappers handle all data transformation
- `/design` route available in development for isolated component preview
- Two layers of abstraction but clear separation of concerns

---

### ADR-002: SSR-First with Svelte Islands

**Decision:** Server-render all pages, use Svelte only for interactive components.

**Context:** Astro's islands architecture allows shipping zero JavaScript by default. Only components requiring client-side interactivity need hydration.

**Components Requiring Hydration:**

| Component | Directive | Reason |
|-----------|-----------|--------|
| Carousel | `client:visible` | Swipe/slide interactions |
| Collapse | `client:visible` | Expand/collapse animations |
| MyAccountDashboard | `client:load` | localStorage access, data fetching |
| Navigation (mobile) | `client:media="(max-width: 768px)"` | Mobile menu toggle |

**Consequences:**

- Most pages ship zero client-side JavaScript
- Interactive components lazy-load when visible
- Svelte 5 runes syntax for reactive state in islands

---

### ADR-003: Visual Builder Composition Hierarchy

**Decision:** Implement Experience → Section → Row → Column composition structure matching Optimizely Visual Builder with full node-based rendering.

**Context:** Visual Builder stores page layouts as nested compositions with explicit node types. The frontend must render this hierarchy correctly including Experience-level page containers.

**Composition Hierarchy:**

```
Experience (Page Container)
└── composition
    └── grids[] (Section nodes)
        └── Section
            ├── displayTemplateKey (references .opti-style.json)
            ├── displaySettings[] (key-value style choices)
            └── nodes[] (Row nodes)
                └── Row
                    ├── displayTemplateKey
                    ├── displaySettings[]
                    └── nodes[] (Column nodes)
                        └── Column
                            ├── displayTemplateKey
                            ├── displaySettings[]
                            └── nodes[] (Component nodes)
                                └── Component
```

**Node Types:**

| nodeType | Description | Container |
|----------|-------------|-----------|
| `section` | Full-width grid container | Experience |
| `row` | Horizontal flex container | Section |
| `column` | Vertical container | Row |
| `component` | Renderable UI element | Column |

**Data Flow:**

1. **Experience Query** returns composition structure with nested nodes
2. Each node contains:
   - `nodeType`: Identifies node kind
   - `displayTemplateKey`: References the `.opti-style.json` to apply
   - `displaySettings`: Array of `{key, value}` style choices
   - `nodes`: Child nodes (for composition types)
   - Component-specific data (for component nodes)

**Implementation:**

```astro
<!-- src/cms/experiences/_Experiences.astro -->
---
import Section from '../compositions/Section/Section.astro';
import { getOptimizelySdk } from '../../graphql/getSdk';

const { data: contentPayload } = Astro.props;
const response = await getOptimizelySdk(contentPayload).getExperience({
    key: contentPayload.key,
    ver: contentPayload.ver,
    loc: contentPayload.loc,
});
const experience = response?._Experience?.item;
---

<Layout title={metaTitle} description={metaDescription}>
    {experience?.composition?.grids?.map((grid) => (
        <Section contentPayload={contentPayload} grid={grid} />
    ))}
</Layout>
```

```astro
<!-- src/cms/compositions/Section/Section.astro -->
---
import Row from '../Row/Row.astro';
import { getSectionStyles } from './SectionHelper';
import { getGlobalStyles } from '../../shared/globalStylesHelper';

const { grid, contentPayload } = Astro.props;
const sectionStyles = getSectionStyles(grid);
const globalStyles = getGlobalStyles(grid);
---

<section class:list={[...sectionStyles, ...globalStyles]} data-epi-block-id={grid.key}>
    {grid.nodes?.map((row) => (
        <Row contentPayload={contentPayload} row={row} />
    ))}
</section>
```

**Consequences:**

- Four composition levels: Experience, Section, Row, Column
- Display settings accessed via `displayTemplateKey` + `displaySettings[]`
- Components render inside Column nodes via `_Components.astro` switcher
- `data-epi-block-id` attributes enable CMS editing

---

### ADR-004: Component Registry Pattern

**Decision:** Use a centralized `_Components.astro` switcher that dynamically renders components based on CMS content type names, with co-located component definitions.

**Context:** The composition hierarchy needs to dynamically render components based on content type. Components are co-located with their content type definitions and styles.

**Component Organization:**

```
src/cms/components/
├── _Components.astro          # Central switcher
├── ButtonComponent/
│   ├── Button.astro           # Astro component
│   ├── Button.opti-type.json  # Content type definition
│   ├── DefaultButton.opti-style.json
│   ├── button.graphql         # GraphQL fragment
│   └── button.dam.graphql     # DAM-enriched fragment
├── HeroComponent/
│   ├── Hero.astro
│   ├── Hero.opti-type.json
│   ├── DefaultHero.opti-style.json
│   ├── hero.graphql
│   └── hero.dam.graphql
└── ... (other components)
```

**Component Switcher Implementation:**

```astro
<!-- src/cms/components/_Components.astro -->
---
import type { ContentPayload } from '../../graphql/shared/ContentPayload';
import Button from './ButtonComponent/Button.astro';
import Hero from './HeroComponent/Hero.astro';
import Card from './CardComponent/Card.astro';
import Grid from './GridComponent/Grid.astro';
import Carousel from './CarouselComponent/Carousel.astro';
import Collapse from './CollapseComponent/Collapse.astro';
import CallToAction from './CallToActionComponent/CallToAction.astro';
import Image from './ImageComponent/Image.astro';
import Video from './VideoComponent/Video.astro';
import Text from './TextComponent/Text.astro';
import Paragraph from './ParagraphComponent/Paragraph.astro';
import Divider from './DividerComponent/Divider.astro';

export interface Props {
    data: any;
    contentPayload: ContentPayload;
}

const { data, contentPayload } = Astro.props;
const typeName = data?.__typename || data?.component?.__typename;
---

{typeName === 'Button' && <Button {...data} contentPayload={contentPayload} />}
{typeName === 'Hero' && <Hero {...data} contentPayload={contentPayload} />}
{typeName === 'Card' && <Card {...data} contentPayload={contentPayload} />}
{typeName === 'Grid' && <Grid {...data} contentPayload={contentPayload} />}
{typeName === 'Carousel' && <Carousel {...data} contentPayload={contentPayload} />}
{typeName === 'Collapse' && <Collapse {...data} contentPayload={contentPayload} />}
{typeName === 'CallToAction' && <CallToAction {...data} contentPayload={contentPayload} />}
{typeName === 'Image' && <Image {...data} contentPayload={contentPayload} />}
{typeName === 'Video' && <Video {...data} contentPayload={contentPayload} />}
{typeName === 'Text' && <Text {...data} contentPayload={contentPayload} />}
{typeName === 'Paragraph' && <Paragraph {...data} contentPayload={contentPayload} />}
{typeName === 'Divider' && <Divider {...data} contentPayload={contentPayload} />}
```

**Available Components:**

| Component | Description | Composition Behaviors |
|-----------|-------------|----------------------|
| **Button** | Clickable CTA button | `elementEnabled` |
| **Hero** | Full-width hero section | `sectionEnabled`, `elementEnabled` |
| **Card** | Content card with image | `sectionEnabled`, `elementEnabled` |
| **Text** | Plain text content | `sectionEnabled`, `elementEnabled` |
| **Paragraph** | Rich text paragraph | `sectionEnabled`, `elementEnabled` |
| **Image** | Image with alt text | `sectionEnabled`, `elementEnabled` |
| **Video** | Video player | `sectionEnabled`, `elementEnabled` |
| **CallToAction** | CTA link collection | `sectionEnabled`, `elementEnabled` |
| **Carousel** | Image/content slider | `sectionEnabled`, `elementEnabled` |
| **Grid** | Nested content grid | `sectionEnabled` |
| **Collapse** | Accordion/FAQ item | `elementEnabled` |
| **Divider** | Visual separator | `sectionEnabled`, `elementEnabled` |

**Composition Behaviors:**

- **`elementEnabled`**: Can be placed inside columns
- **`sectionEnabled`**: Can be placed directly in sections (full-width)

**Consequences:**

- Components co-located with content types and styles
- Type-safe switching via `__typename` from GraphQL
- Unknown types gracefully ignored
- Easy to add new components following the pattern

---

### ADR-005: GraphQL Client Strategy

**Decision:** Use `@optimizely/cms-sdk` with three authentication modes matching opti-astro reference patterns.

**Context:** The SDK provides GraphQL access to Optimizely Graph. Different contexts (published, edit preview, external preview) require different authentication strategies. Astro SSR needs direct client access for server-side rendering.

**Three Authentication Modes:**

| Mode | Context | Authentication | Endpoint |
|------|---------|----------------|----------|
| **Published** | `ctx = 'view'` | Single key in query param | `${GATEWAY}/content/v2?auth=${SINGLE_KEY}` |
| **Edit Preview** | `ctx = 'edit'` | Bearer token header | `${GATEWAY}/content/v2?stored=true` |
| **External Preview** | `ctx = 'ext_preview'` | Basic auth (app key:secret) | `${GATEWAY}/content/v2?stored=true` |

**ContentPayload Type:**

```typescript
// src/lib/cms/types.ts
export type ContentPayload = {
  key: string;           // Content identifier
  loc: string;           // Locale
  ver: string;           // Version (draft/published)
  ctx: 'view' | 'edit' | 'ext_preview';  // Context
  preview_token: string; // Auth token for preview modes
  types: string[];       // Content type array
};
```

**Implementation:**

```typescript
// src/lib/cms/client.ts
import { createClient } from '@optimizely/cms-sdk';

const GATEWAY = import.meta.env.OPTIMIZELY_GRAPH_GATEWAY;
const SINGLE_KEY = import.meta.env.OPTIMIZELY_GRAPH_SINGLE_KEY;
const APP_KEY = import.meta.env.OPTIMIZELY_GRAPH_APP_KEY;
const SECRET = import.meta.env.OPTIMIZELY_GRAPH_SECRET;

export function getGraphqlClient(payload: ContentPayload) {
  const { ctx, preview_token } = payload;

  // Mode 1: Edit Preview (Internal CMS)
  if (ctx === 'edit' && preview_token) {
    return createClient({
      endpoint: `${GATEWAY}/content/v2?stored=true`,
      headers: {
        Authorization: `Bearer ${preview_token}`,
      },
    });
  }

  // Mode 2: External Preview
  if (ctx === 'ext_preview' && import.meta.env.EXTERNAL_PREVIEW_ENABLED === 'true') {
    const extToken = Buffer.from(`${APP_KEY}:${SECRET}`).toString('base64');
    return createClient({
      endpoint: `${GATEWAY}/content/v2?stored=true`,
      headers: {
        Authorization: `Basic ${extToken}`,
      },
    });
  }

  // Mode 3: Published Content (Default)
  return createClient({
    endpoint: `${GATEWAY}/content/v2?auth=${SINGLE_KEY}`,
  });
}

export async function getContentByPath(path: string, payload: ContentPayload) {
  const client = getGraphqlClient(payload);
  return client.getContentByPath(path, { locale: payload.loc });
}

export async function getContentByKey(key: string, payload: ContentPayload) {
  const client = getGraphqlClient(payload);
  return client.getContentByKey(key, { locale: payload.loc, version: payload.ver });
}
```

**Consequences:**

- Works in Astro SSR context with all three preview modes
- Matches opti-astro reference implementation patterns
- Bearer token for CMS editor preview, Basic auth for shareable external links
- Published content uses simple single-key auth

---

### ADR-006: Preview Mode Implementation

**Decision:** Query parameter-based preview with two distinct routes, matching opti-astro reference patterns.

**Context:** Content editors need to preview unpublished content from the CMS. Optimizely CMS triggers preview via URL parameters, not cookies. Two preview modes exist: internal CMS preview and shareable external preview links.

**Preview Routes:**

| Route | Purpose | Parameters |
|-------|---------|------------|
| `/preview` | Internal CMS editor preview | `?key=X&locale=Y&ver=Z` |
| `/externalpreview/[...page]` | Shareable draft links | `?ver=X&token=Y` |

**Internal Preview Implementation:**

```astro
<!-- src/pages/preview.astro -->
---
import Layout from '@/layouts/Layout.astro';
import Section from '@/components/compositions/Section.astro';
import { getContentByKey } from '@/lib/cms/client';
import type { ContentPayload } from '@/lib/cms/types';

// Parse query parameters from CMS
const url = new URL(Astro.request.url);
const key = url.searchParams.get('key') || '';
const locale = url.searchParams.get('locale') || 'en';
const version = url.searchParams.get('ver') || '';

// Build content payload for edit preview mode
const payload: ContentPayload = {
  key,
  loc: locale,
  ver: version,
  ctx: 'edit',
  preview_token: Astro.request.headers.get('Authorization')?.replace('Bearer ', '') || '',
  types: [],
};

const content = await getContentByKey(key, payload);

if (!content) {
  return Astro.redirect('/404');
}

const { compositionGrids, seoSettings } = content;
---

<Layout title={seoSettings?.title} description={seoSettings?.description}>
  <!-- Preview banner -->
  <div class="fixed top-0 left-0 right-0 bg-warning text-warning-content text-center py-2 z-50">
    Preview Mode — Editing Draft Content
  </div>

  {compositionGrids?.map(section => (
    <Section section={section} payload={payload} />
  ))}
</Layout>

<script>
  // Listen for CMS content saved events for auto-refresh
  window.addEventListener('optimizely:cms:contentSaved', () => {
    const delay = parseInt(import.meta.env.PUBLIC_PREVIEW_DELAY || '0');
    setTimeout(() => window.location.reload(), delay);
  });
</script>
```

**External Preview Implementation:**

```astro
<!-- src/pages/externalpreview/[...page].astro -->
---
import Layout from '@/layouts/Layout.astro';
import Section from '@/components/compositions/Section.astro';
import { getContentByPath } from '@/lib/cms/client';
import { isValidExtPreviewToken, isDraftContent } from '@/lib/cms/preview-utils';
import type { ContentPayload } from '@/lib/cms/types';

// Check if external preview is enabled
if (import.meta.env.EXTERNAL_PREVIEW_ENABLED !== 'true') {
  return Astro.redirect('/404');
}

const { page } = Astro.params;
const path = '/' + (page || '');
const url = new URL(Astro.request.url);
const version = url.searchParams.get('ver') || '';
const token = url.searchParams.get('token') || '';

// Validate token and draft status
const isValid = await isValidExtPreviewToken(path, version, token);
const isDraft = await isDraftContent(path, version);

if (!isValid || !isDraft) {
  return Astro.redirect('/404');
}

// Build content payload for external preview mode
const payload: ContentPayload = {
  key: path,
  loc: 'en',
  ver: version,
  ctx: 'ext_preview',
  preview_token: '',
  types: [],
};

const content = await getContentByPath(path, payload);

if (!content) {
  return Astro.redirect('/404');
}

const { compositionGrids, seoSettings } = content;
---

<Layout title={seoSettings?.title} description={seoSettings?.description}>
  <!-- External preview banner -->
  <div class="fixed top-0 left-0 right-0 bg-secondary text-secondary-content text-center py-2 z-50">
    Viewing Draft Content — This is a preview link
  </div>

  {compositionGrids?.map(section => (
    <Section section={section} payload={payload} />
  ))}
</Layout>
```

**Preview Utilities:**

```typescript
// src/lib/cms/preview-utils.ts
import crypto from 'crypto';

const PREVIEW_TOKEN = import.meta.env.EXTERNAL_PREVIEW_TOKEN;

export function generateExtPreviewToken(path: string, version: string): string {
  const data = `${path}:${version}:${PREVIEW_TOKEN}`;
  return crypto.createHash('sha256').update(data).digest('hex').slice(0, 32);
}

export async function isValidExtPreviewToken(
  path: string,
  version: string,
  token: string
): Promise<boolean> {
  const expected = generateExtPreviewToken(path, version);
  return token === expected;
}

export async function isDraftContent(path: string, version: string): Promise<boolean> {
  // Check if content version indicates draft status
  return version !== '' && version !== 'published';
}
```

**CMS Integration Script:**

```astro
<!-- Injected in Layout.astro when OPTIMIZELY_CMS_URL is set -->
{import.meta.env.OPTIMIZELY_CMS_URL && (
  <script src={`${import.meta.env.OPTIMIZELY_CMS_URL}/episerver/cms/latest/clientresources/communicationinjector.js`}></script>
)}
```

**Consequences:**

- Matches how Optimizely CMS actually triggers preview
- Two-tier preview: internal (CMS editor) and external (shareable links)
- Auto-refresh on content save via CMS event listener
- Token-validated external preview for secure draft sharing
- No cookies needed — state is in URL parameters

---

### ADR-007: Display Settings & Style Definitions

**Decision:** Use `.opti-style.json` files to define display templates that content editors select in the CMS, with helper functions that map settings to Tailwind classes.

**Context:** Visual Builder uses "display templates" (styles) to give editors control over presentation. Each style defines settings with choices that map to CSS classes.

**Style Definition Structure:**

```json
// src/cms/compositions/Section/DefaultSection.opti-style.json
{
    "key": "DefaultSection",
    "displayName": "Section - Default",
    "nodeType": "section",
    "isDefault": true,
    "settings": {
        "gridWidth": {
            "displayName": "Section Width",
            "editor": "DropDown",
            "sortOrder": 10,
            "choices": {
                "default": { "displayName": "Default", "sortOrder": 10 },
                "full": { "displayName": "Full Width", "sortOrder": 20 },
                "wide": { "displayName": "Wide", "sortOrder": 30 },
                "narrow": { "displayName": "Narrow", "sortOrder": 40 }
            }
        },
        "sectionColor": {
            "displayName": "Background Color",
            "editor": "DropDown",
            "sortOrder": 20,
            "choices": {
                "base_100": { "displayName": "White", "sortOrder": 10 },
                "primary": { "displayName": "Primary (Navy)", "sortOrder": 20 },
                "secondary": { "displayName": "Secondary (Gold)", "sortOrder": 30 },
                "accent": { "displayName": "Accent (Teal)", "sortOrder": 40 }
            }
        }
    }
}
```

**Style Scope Options:**

| Field | Description | Example |
|-------|-------------|---------|
| `contentType` | Apply to specific content type | `"Button"` |
| `baseType` | Apply to all types with base type | `"Component"` |
| `nodeType` | Apply to composition nodes | `"row"`, `"column"`, `"section"` |

**Note:** Only use ONE of these fields per style definition.

**Composition Style Settings:**

| Node | Settings | Choices |
|------|----------|---------|
| **Section** | `gridWidth`, `vSpacing`, `sectionColor`, `aosAnimation` | Width, spacing, colors, animations |
| **Row** | `rowWidth`, `showAsRowFrom`, `contentSpacing`, `justifyContent`, `alignItems`, `verticalSpacing`, `backgroundColor` | Layout, spacing, alignment |
| **Column** | `gridSpan`, `contentSpacing`, `justifyContent`, `showFrom`, `minWidth`, `overflow`, `backgroundColor` | Grid span, visibility, alignment |

**Helper Function Implementation:**

```typescript
// src/cms/compositions/Row/RowHelper.ts
import { getDictionaryFromDisplaySettings } from '../../../graphql/shared/displaySettingsHelpers';

export function getRowStyles(row: CompositionStructureNode): string[] {
    const dictionary = getDictionaryFromDisplaySettings(row.displaySettings);

    const ContentSpacingClasses: Record<string, string> = {
        small: 'gap-2',
        medium: 'gap-4',
        large: 'gap-4 lg:gap-8',
        xl: 'gap-8 lg:gap-12',
        xxl: 'gap-12 lg:gap-16',
        none: 'gap-0',
    };

    const JustifyContentClasses: Record<string, string> = {
        start: 'justify-start',
        center: 'justify-center',
        end: 'justify-end',
    };

    let cssClasses: string[] = [];
    cssClasses.push(ContentSpacingClasses[dictionary['contentSpacing']] ?? '');
    cssClasses.push(JustifyContentClasses[dictionary['justifyContent']] ?? '');

    return cssClasses.filter(Boolean);
}
```

```typescript
// src/cms/shared/globalStylesHelper.ts
export function getBackgroundColorClass(dictionary: Record<string, string>): string {
    const colorValue = dictionary['backgroundColor'] || dictionary['sectionColor'];

    switch (colorValue) {
        case 'primary': return 'bg-primary text-primary-content';
        case 'secondary': return 'bg-secondary text-secondary-content';
        case 'accent': return 'bg-accent text-accent-content';
        case 'base_100': return 'bg-base-100';
        case 'base_200': return 'bg-base-200';
        case 'base_300': return 'bg-base-300';
        default: return '';
    }
}

export function getGlobalStyles(node: CompositionStructureNode): string[] {
    const dictionary = getDictionaryFromDisplaySettings(node.displaySettings);
    return [getBackgroundColorClass(dictionary)].filter(Boolean);
}
```

**Display Settings Utility:**

```typescript
// src/graphql/shared/displaySettingsHelpers.ts
interface DisplaySetting {
    key: string;
    value: string;
}

export function getDictionaryFromDisplaySettings(
    displaySettings: DisplaySetting[] | undefined
): Record<string, string> {
    if (!displaySettings) return {};
    return displaySettings.reduce((acc, setting) => {
        acc[setting.key] = setting.value;
        return acc;
    }, {} as Record<string, string>);
}
```

**Consequences:**

- Styles defined as code-first JSON pushed to CMS
- Content editors select from predefined choices
- Helper functions map choices to Tailwind classes
- Consistent styling vocabulary across compositions

---

### ADR-008: My Account Mock Data Strategy

**Decision:** Fetch random user from randomuser.me API, cache in localStorage, generate mock transactions client-side.

**Context:** The My Account dashboard needs realistic user data for demos without actual authentication. Data must persist within a session.

**Data Flow:**

```
First Visit:
  randomuser.me API → Parse user → Generate transactions → localStorage

Subsequent Visits:
  localStorage → Render dashboard

"Log Out":
  Clear localStorage → Redirect → New random user on next visit
```

**Implementation:**

```typescript
// src/lib/mock/user.ts
interface MockUser {
  name: { first: string; last: string };
  email: string;
  picture: { large: string };
  location: { city: string; state: string };
}

interface MockAccount {
  type: 'checking' | 'savings' | 'credit';
  name: string;
  balance: number;
  accountNumber: string;
}

interface MockTransaction {
  id: string;
  date: Date;
  merchant: string;
  amount: number;
  type: 'debit' | 'credit';
}

const STORAGE_KEY = 'mosaic-bank-user';

export async function getMockUser(): Promise<MockUser> {
  // Check localStorage first
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored).user;
  }

  // Fetch new user
  const response = await fetch('https://randomuser.me/api/');
  const data = await response.json();
  const user = data.results[0];

  // Generate accounts and transactions
  const mockData = {
    user,
    accounts: generateAccounts(),
    transactions: generateTransactions(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
  return user;
}

export function generateTransactions(): MockTransaction[] {
  const merchants = [
    'Amazon', 'Starbucks', 'Shell Gas', 'Whole Foods', 'Netflix',
    'Uber', 'Target', 'Costco', 'Apple', 'Spotify',
  ];

  // Generate 10-15 transactions over past 30 days
  // Mix of debits and credits, $5-$500 range
  // ...
}
```

**Consequences:**

- Realistic demo data without backend
- Session persistence via localStorage
- New user on "log out" for fresh demos

---

### ADR-009: Catch-All Page Routing

**Decision:** Single `[...page].astro` route handles all CMS-defined paths.

**Context:** Pages are defined in Optimizely CMS. The frontend should render any path that exists in the CMS without code changes.

**Implementation:**

```astro
<!-- src/pages/[...page].astro -->
---
import Layout from '@/layouts/Layout.astro';
import Section from '@/components/compositions/Section.astro';
import { getContentByPath } from '@/lib/cms/client';

const { page } = Astro.params;
const path = '/' + (page || '');
const locale = Astro.currentLocale || 'en';
const isPreview = Astro.cookies.get('opti-preview')?.value === 'true';

const content = await getContentByPath(path, locale, isPreview);

if (!content) {
  return Astro.redirect('/404');
}

const { compositionGrids, seoSettings } = content;
---

<Layout title={seoSettings?.title} description={seoSettings?.description}>
  {compositionGrids?.map(section => (
    <Section section={section} locale={locale} />
  ))}
</Layout>
```

**Consequences:**

- New pages created in CMS work immediately
- 404 for undefined paths
- Preview mode supported via cookie check

---

### ADR-010: Tailwind + daisyUI Theme Configuration (Prism Brand)

**Decision:** Custom Prism theme extending daisyUI with modern fintech brand colors.

**Context:** The Prism brand uses a light-first design with high-contrast dark sections, inspired by modern fintech apps like Revolut. daisyUI provides component primitives that use these colors.

**Brand Color Tokens:**

| Token | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| `shark` | `#191C1F` | `--color-shark` | Dark sections, dark buttons, primary text |
| `shark-light` | `#26292D` | `--color-shark-light` | Dark section hover states |
| `prism-blue` | `#7F84F6` | `--color-prism-blue` | Primary accent, gradients, icons |
| `prism-coral` | `#F08389` | `--color-prism-coral` | Secondary accent |
| `prism-purple` | `#6E4CE5` | `--color-prism-purple` | Gradient endpoint |
| `prism-cyan` | `#22D3EE` | `--color-prism-cyan` | Tertiary accent |

**Section Background Classes:**

| Class | Background | Text | Usage |
|-------|------------|------|-------|
| `.section-light` | `#FFFFFF` | `#191C1F` | Default content sections |
| `.section-gray` | `#F7F7F8` | `#191C1F` | Alternate light sections |
| `.section-dark` | `#191C1F` | `#FFFFFF` | High-contrast feature sections |

**Implementation:**

```css
/* src/styles/global.css - Prism Theme */
@plugin "daisyui/theme" {
  name: "prism";
  default: true;
  color-scheme: light;

  /* Light base - clean white */
  --color-base-100: #FFFFFF;
  --color-base-200: #F7F7F8;
  --color-base-300: #EBEBED;
  --color-base-content: #191C1F;

  /* Cornflower blue as primary */
  --color-primary: #7F84F6;
  --color-primary-content: #FFFFFF;

  /* Dark for contrast sections */
  --color-secondary: #191C1F;
  --color-secondary-content: #FFFFFF;

  /* Coral accent */
  --color-accent: #F08389;
  --color-accent-content: #FFFFFF;
}

@theme {
  --color-shark: #191C1F;
  --color-shark-light: #26292D;
  --color-prism-blue: #7F84F6;
  --color-prism-coral: #F08389;
  --color-prism-cyan: #22D3EE;
  --color-prism-purple: #6E4CE5;
}

/* Gradient utilities */
.gradient-prism {
  background: linear-gradient(135deg, #7F84F6 0%, #6E4CE5 100%);
}

/* Section backgrounds */
.section-dark { background-color: #191C1F; color: #FFFFFF; }
.section-light { background-color: #FFFFFF; color: #191C1F; }
.section-gray { background-color: #F7F7F8; color: #191C1F; }
```

**Button Variants:**

| Class | Style | Usage |
|-------|-------|-------|
| `.btn-prism` | Gradient blue-purple, white text | Primary CTAs |
| `.btn-dark` | Solid shark, white text | Secondary CTAs |
| `.btn-outline-dark` | Transparent with shark border | Tertiary CTAs |

**Consequences:**

- All daisyUI components use Prism brand colors
- Section classes enable alternating light/dark page rhythm
- Gradient utilities provide consistent brand accent styling
- Single light theme (no dark mode toggle in Phase I)

---

### ADR-011: Content Type Definitions

**Decision:** Define CMS content types as code-first `.opti-type.json` files co-located with components, synced to CMS via CLI.

**Context:** Optimizely CMS uses content types to define the schema for each component. Code-first definitions ensure version control and consistent deployments.

**Content Type Structure:**

```json
// src/cms/components/HeroComponent/Hero.opti-type.json
{
    "key": "Hero",
    "displayName": "Hero",
    "description": "Full-width hero section with background media",
    "baseType": "component",
    "sortOrder": 10,
    "compositionBehaviors": ["sectionEnabled", "elementEnabled"],
    "properties": {
        "Heading": {
            "type": "string",
            "format": "shortString",
            "displayName": "Heading",
            "localized": true,
            "required": true,
            "group": "Content",
            "sortOrder": 10,
            "indexingType": "searchable"
        },
        "SubHeading": {
            "type": "string",
            "format": "shortString",
            "displayName": "Sub Heading",
            "localized": true,
            "group": "Content",
            "sortOrder": 20
        },
        "Body": {
            "type": "string",
            "format": "html",
            "displayName": "Body",
            "localized": true,
            "group": "Content",
            "sortOrder": 30
        },
        "Image": {
            "type": "contentReference",
            "displayName": "Background Image",
            "allowedTypes": ["Image"],
            "group": "Media",
            "sortOrder": 40
        },
        "Video": {
            "type": "contentReference",
            "displayName": "Background Video",
            "allowedTypes": ["Video"],
            "group": "Media",
            "sortOrder": 50
        },
        "Links": {
            "type": "array",
            "displayName": "CTA Links",
            "localized": true,
            "group": "Content",
            "sortOrder": 60,
            "items": {
                "type": "component",
                "contentType": "link"
            }
        }
    }
}
```

**Key Content Type Fields:**

| Field | Required | Description |
|-------|----------|-------------|
| `key` | Yes | Unique identifier (PascalCase) |
| `displayName` | No | Human-readable name for CMS UI |
| `description` | No | Help text for content editors |
| `baseType` | Yes | `component`, `Page`, `Element`, `Experience` |
| `compositionBehaviors` | No | `elementEnabled`, `sectionEnabled` |
| `properties` | Yes | Property definitions |

**Property Types:**

| Type | Description | Example |
|------|-------------|---------|
| `string` | Text field | Heading, Label |
| `string` (format: `html`) | Rich text editor | Body content |
| `string` (format: `selectOne`) | Dropdown enum | Display variant |
| `contentReference` | Media asset reference | Image, Video |
| `component` | Embedded component | Link |
| `array` | Collection of items | Links, Items |
| `boolean` | True/false toggle | Enabled flags |
| `integer` / `float` | Numeric values | Counts, measurements |

**Property Validation:**

```json
{
    "type": "string",
    "minLength": 1,
    "maxLength": 255,
    "pattern": "^[A-Z].*"
}

{
    "type": "integer",
    "minimum": 0,
    "maximum": 100
}

{
    "type": "array",
    "minItems": 1,
    "maxItems": 10,
    "items": {
        "type": "component",
        "contentType": "link"
    }
}
```

**Consequences:**

- Content types version-controlled alongside code
- CLI syncs definitions to CMS
- Consistent schema across environments
- Self-documenting component contracts

---

### ADR-012: CLI Sync Workflow

**Decision:** Use Optimizely CLI to push content types and styles to CMS, then generate TypeScript types from GraphQL schema.

**Context:** Code-first content type and style definitions must be synced to the CMS. GraphQL types must be generated from the CMS schema for type-safe development.

**CLI Commands:**

```bash
# Content Types
yarn types:push           # Push all content types to CMS
yarn type:push Button     # Push specific content type
yarn types:pull           # Pull content types from CMS (backup)

# Styles (Display Templates)
yarn styles:push          # Push all styles to CMS
yarn style:push DefaultButton  # Push specific style
yarn styles:pull          # Pull styles from CMS

# GraphQL Code Generation
yarn codegen              # Generate TypeScript types from schema
yarn codegen:watch        # Watch mode for development
```

**package.json Scripts:**

```json
{
  "scripts": {
    "types:push": "node utils/types/push.mjs",
    "type:push": "node utils/types/push.mjs",
    "types:pull": "node utils/types/pull.mjs",
    "styles:push": "node utils/styles/push.mjs",
    "style:push": "node utils/styles/push.mjs",
    "styles:pull": "node utils/styles/pull.mjs",
    "codegen": "graphql-codegen",
    "codegen:watch": "graphql-codegen --watch"
  }
}
```

**Sync Process:**

1. **Create files** — `.opti-type.json` and `.opti-style.json` co-located with component
2. **Push to CMS** — `yarn type:push ComponentName && yarn style:push DefaultComponentName`
3. **Wait for Graph** — 10-15 seconds for Optimizely Graph to sync
4. **Generate types** — `yarn codegen` to regenerate TypeScript types
5. **Verify** — Check `__generated/sdk.ts` for new fragment types

**Important: Graph Sync Delay**

After pushing content types or styles, wait 10-15 seconds before running codegen:

```bash
yarn type:push Hero
yarn style:push DefaultHero
# WAIT 10-15 seconds for Optimizely Graph to sync
yarn codegen
```

**Consequences:**

- Reproducible CMS configuration
- Type-safe development with generated types
- CI/CD can automate sync process
- Clear workflow for adding new components

---

### ADR-013: GraphQL Fragment Architecture

**Decision:** Each component requires two GraphQL fragments: base fragment and DAM-enriched fragment, added to `allComponents.graphql`.

**Context:** GraphQL fragments define what data to fetch for each component. DAM fragments include additional metadata for Digital Asset Management.

**Fragment Structure:**

```graphql
# src/cms/components/HeroComponent/hero.graphql
fragment Hero on Hero {
    Heading
    SubHeading
    Body {
        html
    }
    Image {
        ...ContentUrl
    }
    Video {
        ...ContentUrl
    }
    Links {
        ...LinkUrl
    }
}
```

```graphql
# src/cms/components/HeroComponent/hero.dam.graphql
fragment Hero on Hero {
    Heading
    SubHeading
    Body {
        html
    }
    Image {
        ...ContentUrl
        ...ContentReferenceItem
    }
    Video {
        ...ContentUrl
        ...ContentReferenceItem
    }
    Links {
        ...LinkUrl
    }
}
```

**Shared Fragments:**

| Fragment | Purpose | File |
|----------|---------|------|
| `LinkUrl` | Link with url, title, target, text | `src/cms/shared/fragments/` |
| `ContentUrl` | Content reference URLs | `src/cms/shared/fragments/` |
| `LinkCollection` | Simplified link array | `src/cms/shared/fragments/` |
| `ContentReferenceItem` | DAM metadata (`.dam.graphql` only) | `src/cms/shared/fragments/` |
| `DisplaySettings` | Style settings | `src/cms/shared/fragments/` |

**Adding to allComponents.graphql:**

```graphql
# src/cms/components/allComponents.graphql
fragment AllComponents on _IComponent {
    ...AllComponentsExceptGrid
    ...Grid
}

fragment AllComponentsExceptGrid on _IComponent {
    ...Text
    ...Button
    ...Card
    ...Hero
    ...Image
    ...Video
    ...Carousel
    ...Collapse
    ...CallToAction
    ...Paragraph
    ...Divider
    # Add new components here (NOT in AllComponents)
}
```

**Important:** Add new components to `AllComponentsExceptGrid`, not `AllComponents`. Grid must remain separate for recursive rendering.

**Rich Text Fields:**

Always request the `html` property for rich text:

```graphql
Body {
    html
}
```

**Consequences:**

- Type-safe data fetching with generated types
- Consistent fragment patterns across components
- DAM metadata available when needed
- Grid component can recursively render other components

---

### ADR-014: Homepage Visual Builder Structure

**Decision:** Map the Prism homepage design to a 6-section Visual Builder structure with specific component assignments.

**Context:** The current homepage design (`http://localhost:4322`) uses alternating light/dark sections with specific component layouts. This ADR documents how each design section maps to Visual Builder compositions.

**Homepage Section Structure:**

| # | Section Name | Background | Component(s) | Row Layout |
|---|--------------|------------|--------------|------------|
| 1 | **Hero** | White (`base_100`) | Hero + Stats + Image | 2-column (8/4 span) |
| 2 | **Features** | Dark (`secondary`) | Grid + 4× Card | Single column |
| 3 | **Card Promo** | White (`base_100`) | Image + Card | 2-column (6/6 span, reversed) |
| 4 | **Crypto** | Gray (`base_200`) | Card + Image | 2-column (6/6 span) |
| 5 | **Testimonials** | Dark (`secondary`) | Carousel | Full-width |
| 6 | **Final CTA** | White (`base_100`) | CallToAction | Centered narrow |

**Section 1: Hero — Visual Builder Structure:**

```
Section (sectionColor: "base_100", vSpacing: "none")
└── Row (showAsRowFrom: "lg", alignItems: "center")
    ├── Column (gridSpan: 8)
    │   ├── Hero
    │   │   ├── Heading: "One app.\nAll things money."
    │   │   ├── Body: "Send, spend, save, and invest..."
    │   │   └── Links: [btn-dark "Get started", btn-outline-dark "See how it works"]
    │   └── Stats  ← Separate component below Hero
    │       └── Items: [{value: "50M+", label: "customers"}, {value: "200+", label: "countries"}, {value: "$0", label: "hidden fees"}]
    └── Column (gridSpan: 4)
        └── Image (phone mockup asset)
```

**Note:** Stats is a separate reusable component (Story 3.12) placed in the same column as Hero via Visual Builder. This allows Stats to be reused on other pages (About Us, etc.).

**Section 2: Features — Visual Builder Structure:**

```
Section (sectionColor: "secondary", vSpacing: "xl")
└── Row
    └── Column (gridSpan: 12)
        └── Grid
            ├── RichText: "<h2>Everything you need...</h2>"
            └── Items: [
                Card (icon, "Send money globally", description),
                Card (icon, "Spend anywhere", description),
                Card (icon, "Grow your wealth", description),
                Card (icon, "Stay in control", description)
            ]
```

**Section 3: Card Promo — Visual Builder Structure:**

```
Section (sectionColor: "base_100", vSpacing: "xl")
└── Row (showAsRowFrom: "lg", alignItems: "center")
    ├── Column (gridSpan: 6, order: 2 on desktop)
        └── Image (bank card visualization)
    └── Column (gridSpan: 6, order: 1 on desktop)
        └── Card
            ├── Heading: "A card that works as hard as you do"
            ├── Body: "<p>Get a physical or virtual card...</p><ul>...</ul>"
            └── Links: [btn-prism "Get your card"]
```

**Section 4: Crypto — Visual Builder Structure:**

```
Section (sectionColor: "base_200", vSpacing: "xl")
└── Row (showAsRowFrom: "lg", alignItems: "center")
    ├── Column (gridSpan: 6)
    │   └── Card
    │       ├── Heading: "Buy, sell, and hold crypto"
    │       ├── Body: "Trade 100+ cryptocurrencies..."
    │       └── Links: [btn-dark "Start trading"]
    └── Column (gridSpan: 6)
        └── Image (chart visualization)
```

**Section 5: Testimonials — Visual Builder Structure:**

```
Section (sectionColor: "secondary", gridWidth: "full", vSpacing: "xl")
└── Row
    └── Column (gridSpan: 12)
        └── Carousel
            ├── Heading: "Loved by millions"
            └── Assets: [Testimonial items with quote, name, title, image]
```

**Section 6: Final CTA — Visual Builder Structure:**

```
Section (sectionColor: "base_100", gridWidth: "narrow", vSpacing: "xl")
└── Row (justifyContent: "center")
    └── Column (gridSpan: 12, textAlign: "center")
        └── CallToAction
            ├── Heading: "Ready to take control of your money?"
            ├── Body: "Join 50 million+ people using Prism..."
            └── Links: [btn-dark "Get started — it's free"]
```

**Display Settings Mapping to CSS:**

| Display Setting | Value | CSS Output |
|-----------------|-------|------------|
| `sectionColor: "base_100"` | → | `.section-light` (white) |
| `sectionColor: "base_200"` | → | `.section-gray` (gray) |
| `sectionColor: "secondary"` | → | `.section-dark` (shark dark) |
| `vSpacing: "xl"` | → | `py-24 md:py-32` |
| `gridSpan: 6` | → | `lg:col-span-6` |

**Consequences:**

- Homepage fully renderable from CMS via Visual Builder
- Section colors drive page visual rhythm
- Component arrangements follow established patterns
- Detailed structure documented for CMS content creation

---

## Folder Structure

**Updated to reflect Visual Builder CMS integration with co-located component definitions:**

```
mosaic-bank-demo/
├── __generated/                    # Generated TypeScript types
│   └── sdk.ts                      # GraphQL SDK with fragment types
│
├── public/
│   ├── fonts/
│   └── images/
│
├── src/
│   ├── cms/                        # CMS Integration Layer
│   │   ├── components/             # CMS components with co-located definitions
│   │   │   ├── _Components.astro   # Central component switcher
│   │   │   ├── allComponents.graphql
│   │   │   ├── ButtonComponent/
│   │   │   │   ├── Button.astro
│   │   │   │   ├── Button.opti-type.json
│   │   │   │   ├── DefaultButton.opti-style.json
│   │   │   │   ├── button.graphql
│   │   │   │   └── button.dam.graphql
│   │   │   ├── HeroComponent/
│   │   │   │   ├── Hero.astro
│   │   │   │   ├── Hero.opti-type.json
│   │   │   │   ├── DefaultHero.opti-style.json
│   │   │   │   ├── hero.graphql
│   │   │   │   └── hero.dam.graphql
│   │   │   ├── CardComponent/
│   │   │   ├── TextComponent/
│   │   │   ├── ParagraphComponent/
│   │   │   ├── ImageComponent/
│   │   │   ├── VideoComponent/
│   │   │   ├── CarouselComponent/
│   │   │   ├── CollapseComponent/
│   │   │   ├── CallToActionComponent/
│   │   │   ├── GridComponent/
│   │   │   └── DividerComponent/
│   │   │
│   │   ├── compositions/           # Visual Builder compositions
│   │   │   ├── Section/
│   │   │   │   ├── Section.astro
│   │   │   │   ├── SectionHelper.ts
│   │   │   │   └── DefaultSection.opti-style.json
│   │   │   ├── Row/
│   │   │   │   ├── Row.astro
│   │   │   │   ├── RowHelper.ts
│   │   │   │   └── DefaultRow.opti-style.json
│   │   │   └── Column/
│   │   │       ├── Column.astro
│   │   │       ├── ColumnHelper.ts
│   │   │       └── DefaultColumn.opti-style.json
│   │   │
│   │   ├── experiences/            # Experience (page) renderers
│   │   │   ├── _Experiences.astro  # Central experience renderer
│   │   │   └── BlankExperience/
│   │   │       ├── BlankExperience.astro
│   │   │       └── blankExperience.graphql
│   │   │
│   │   └── shared/                 # Shared CMS utilities
│   │       ├── fragments/          # Shared GraphQL fragments
│   │       │   ├── linkUrl.graphql
│   │       │   ├── contentUrl.graphql
│   │       │   └── displaySettings.graphql
│   │       ├── globalStylesHelper.ts
│   │       └── utils.ts
│   │
│   ├── components/                 # Non-CMS components
│   │   └── ui/                     # Site chrome
│   │       ├── Header.astro
│   │       ├── Footer.astro
│   │       ├── Logo.astro
│   │       ├── Navigation.svelte   # Mobile nav island
│   │       └── PreviewBanner.astro
│   │
│   ├── design/                     # Pure visual components (design-first)
│   │   ├── components/
│   │   │   ├── Hero.astro
│   │   │   ├── Card.astro
│   │   │   ├── Grid.astro
│   │   │   ├── Carousel.svelte
│   │   │   ├── Collapse.svelte
│   │   │   ├── CallToAction.astro
│   │   │   ├── Button.astro
│   │   │   ├── Image.astro
│   │   │   ├── Text.astro
│   │   │   ├── Paragraph.astro
│   │   │   ├── Divider.astro
│   │   │   └── MyAccountDashboard.svelte
│   │   │
│   │   ├── pages/
│   │   │   └── index.astro         # /design component gallery
│   │   │
│   │   ├── tokens/
│   │   │   └── theme.ts            # Exportable theme tokens
│   │   │
│   │   └── types.ts                # Design component prop interfaces
│   │
│   ├── graphql/                    # GraphQL client and SDK
│   │   ├── getSdk.ts               # SDK factory with auth modes
│   │   └── shared/
│   │       ├── ContentPayload.ts   # Content payload type
│   │       └── displaySettingsHelpers.ts
│   │
│   ├── layouts/
│   │   └── Layout.astro            # Main layout with header/footer
│   │
│   ├── lib/
│   │   ├── mock/
│   │   │   ├── user.ts             # Random user fetching
│   │   │   └── transactions.ts     # Transaction generation
│   │   │
│   │   └── utils/
│   │       └── content.ts          # Content helpers
│   │
│   ├── pages/
│   │   ├── [...page].astro         # Catch-all CMS router (published)
│   │   ├── preview.astro           # Internal CMS preview route
│   │   ├── externalpreview/
│   │   │   └── [...page].astro     # External preview with token
│   │   ├── design/
│   │   │   └── index.astro         # Mounts design gallery
│   │   ├── account.astro           # My Account page
│   │   └── 404.astro
│   │
│   ├── styles/
│   │   └── global.css              # Tailwind imports + custom
│   │
│   └── middleware.ts               # Request pipeline (if needed)
│
├── utils/                          # CLI utilities
│   ├── types/
│   │   ├── push.mjs                # Push content types to CMS
│   │   └── pull.mjs                # Pull content types from CMS
│   └── styles/
│       ├── push.mjs                # Push styles to CMS
│       └── pull.mjs                # Pull styles from CMS
│
├── .env.example
├── astro.config.mjs
├── codegen.ts                      # GraphQL codegen config
├── tsconfig.json
├── package.json
├── vercel.json
└── README.md
```

---

## Component Properties Reference

This section defines the CMS properties for each component, matching the `.opti-type.json` definitions.

### Button

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `ButtonLabel` | `string` | Button text | Yes |
| `ButtonLink` | `component` (link) | Destination URL | No |

### Hero

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Heading` | `string` | Main heading | Yes |
| `SubHeading` | `string` | Subtitle | Yes |
| `Body` | `string` (html) | Rich text content | Yes |
| `Image` | `contentReference` | Background image | Yes |
| `Video` | `contentReference` | Background video | Yes |
| `Links` | `array` (link) | CTA buttons | Yes |

### Card

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Heading` | `string` | Card title | Yes |
| `SubHeading` | `string` | Card subtitle | Yes |
| `Body` | `string` (html) | Card content | Yes |
| `DisplayAs` | `enum` | Layout variant | Yes |
| `Asset` | `contentReference` | Card image | Yes |
| `Links` | `array` (link) | Action links | Yes |

**DisplayAs Options:** `textBelowCard`, `textAboveCard`, `textOnLeft`, `textOnRight`, `hover`

### Image

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `AltText` | `string` | Accessibility text | No |
| `Image` | `contentReference` | Image asset | No |

### Video

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Video` | `contentReference` | Video asset | No |
| `VideoPosterImage` | `contentReference` | Poster image | No |

### Text

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Text` | `string` | Plain text content | Yes |

### Paragraph

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Body` | `string` (html) | Rich text content | Yes |

### Carousel

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Heading` | `string` | Section heading | Yes |
| `Link` | `component` (link) | Optional heading link | No |
| `Assets` | `array` (link) | Carousel items | Yes |

### Grid

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `RichText` | `string` (html) | Header content | Yes |
| `Items` | `array` (content) | Nested components | Yes |

### Collapse

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Heading` | `string` | Accordion title | Yes |
| `Body` | `string` (html) | Expandable content | Yes |

### CallToAction

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `Heading` | `string` | CTA heading | Yes |
| `Body` | `string` (html) | CTA body text | Yes |
| `Links` | `array` (link) | CTA buttons | Yes |

### Divider

| Property | Type | Description | Localized |
|----------|------|-------------|-----------|
| `DividerText` | `string` | Text on divider | Yes |
| `DividerDirection` | `enum` | `horizontal` or `vertical` | No |

---

## Data Flow Diagrams

### Page Rendering Flow

```
┌─────────────┐     ┌─────────────┐     ┌──────────────┐
│   Browser   │────▶│  [...page]  │────▶│  GraphClient │
│   Request   │     │   .astro    │     │   (SSR)      │
└─────────────┘     └─────────────┘     └──────────────┘
                           │                    │
                           │                    ▼
                           │           ┌──────────────┐
                           │           │  Optimizely  │
                           │           │    Graph     │
                           │           └──────────────┘
                           │                    │
                           ▼                    ▼
                    ┌─────────────┐     ┌──────────────┐
                    │   Layout    │◀────│   Content    │
                    │   .astro    │     │   Response   │
                    └─────────────┘     └──────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │  Section    │
                    │  (loop)     │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │    Row      │
                    │  (loop)     │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   Column    │
                    │  (loop)     │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │ Component   │
                    │ (registry)  │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │    HTML     │
                    │  Response   │
                    └─────────────┘
```

### My Account Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                    First Visit                          │
└─────────────────────────────────────────────────────────┘

┌─────────────┐     ┌─────────────┐     ┌──────────────┐
│ /account    │────▶│ Dashboard   │────▶│ Check        │
│  page load  │     │  .svelte    │     │ localStorage │
└─────────────┘     └─────────────┘     └──────────────┘
                                               │
                                          (empty)
                                               │
                                               ▼
                                        ┌──────────────┐
                                        │ randomuser   │
                                        │   .me API    │
                                        └──────────────┘
                                               │
                                               ▼
                                        ┌──────────────┐
                                        │ Generate     │
                                        │ Accounts &   │
                                        │ Transactions │
                                        └──────────────┘
                                               │
                                               ▼
                                        ┌──────────────┐
                                        │ Save to      │
                                        │ localStorage │
                                        └──────────────┘
                                               │
                                               ▼
                                        ┌──────────────┐
                                        │   Render     │
                                        │  Dashboard   │
                                        └──────────────┘

┌─────────────────────────────────────────────────────────┐
│                  Subsequent Visits                      │
└─────────────────────────────────────────────────────────┘

┌─────────────┐     ┌─────────────┐     ┌──────────────┐
│ /account    │────▶│ Dashboard   │────▶│ Check        │
│  page load  │     │  .svelte    │     │ localStorage │
└─────────────┘     └─────────────┘     └──────────────┘
                                               │
                                          (has data)
                                               │
                                               ▼
                                        ┌──────────────┐
                                        │   Render     │
                                        │  Dashboard   │
                                        └──────────────┘
```

---

## Component Interface Specifications

### Design Component Props

All design components receive simple TypeScript interfaces, no GraphQL types.

```typescript
// src/design/types.ts

export interface HeroProps {
  heading: string;
  subHeading?: string;
  body?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  links?: LinkProps[];
  height?: 'small' | 'medium' | 'large';
  textPlacement?: 'left' | 'center' | 'right';
  overlayOpacity?: number;
}

export interface CardProps {
  heading: string;
  subHeading?: string;
  body?: string;
  image?: string;
  imageAlt?: string;
  links?: LinkProps[];
  layout?: 'text-below' | 'text-above' | 'text-left' | 'text-right' | 'overlay';
  hoverEffect?: 'none' | 'zoom' | 'subtle';
}

export interface GridProps {
  items: any[];  // Component nodes
  columns?: 1 | 2 | 3 | 4 | 6;
  gap?: 'small' | 'medium' | 'large';
  variant?: 'standard' | 'bento';
}

export interface CarouselProps {
  items: CarouselItem[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
}

export interface CollapseProps {
  items: CollapseItem[];
  allowMultiple?: boolean;
  defaultOpen?: number[];
}

export interface CallToActionProps {
  heading: string;
  body?: string;
  links?: LinkProps[];
  background?: 'default' | 'primary' | 'secondary' | 'accent';
}

export interface LinkProps {
  text: string;
  href: string;
  style?: 'primary' | 'secondary' | 'ghost' | 'outline';
  external?: boolean;
}
```

### CMS Mapper Pattern

```typescript
// src/lib/cms/mappers/hero.ts
import type { HeroProps } from '@/design/types';

export function mapHeroContent(cmsContent: any): HeroProps {
  return {
    heading: cmsContent.heading || '',
    subHeading: cmsContent.subHeading || undefined,
    body: cmsContent.body?.html || undefined,
    backgroundImage: cmsContent.image?.url || undefined,
    backgroundVideo: cmsContent.video?.url || undefined,
    links: cmsContent.links?.map(mapLink) || [],
    height: cmsContent.displaySettings?.height || 'medium',
    textPlacement: cmsContent.displaySettings?.textPlacement || 'center',
    overlayOpacity: cmsContent.displaySettings?.overlayTint || 50,
  };
}

function mapLink(cmsLink: any): LinkProps {
  return {
    text: cmsLink.text || '',
    href: cmsLink.href || '#',
    style: cmsLink.style || 'primary',
    external: cmsLink.target === '_blank',
  };
}
```

---

## Environment Variables

### Required (Production)

```env
# Optimizely Graph Gateway
OPTIMIZELY_GRAPH_GATEWAY=https://cg.optimizely.com

# CMS API - Required for content fetching (published content)
OPTIMIZELY_GRAPH_SINGLE_KEY=your-graph-single-key

# Site URL (for SEO, OG tags)
PUBLIC_SITE_URL=https://mosaic-bank-demo.vercel.app
```

### Preview Mode (Required for CMS Preview)

```env
# Graph authentication for preview modes
OPTIMIZELY_GRAPH_APP_KEY=your-app-key
OPTIMIZELY_GRAPH_SECRET=your-graph-secret

# External preview feature toggle and token
EXTERNAL_PREVIEW_ENABLED=true
EXTERNAL_PREVIEW_TOKEN=your-secure-preview-token

# Preview refresh delay in milliseconds (optional, default: 0)
PUBLIC_PREVIEW_DELAY=600

# CMS URL for communication injector script (enables auto-refresh)
OPTIMIZELY_CMS_URL=https://your-cms-instance.optimizely.com
```

### Development Only

```env
# CMS CLI - For content type management
OPTIMIZELY_CMS_CLIENT_ID=your-client-id
OPTIMIZELY_CMS_CLIENT_SECRET=your-client-secret

# Development mode - enables GraphQL query logging
OPTIMIZELY_DEV_MODE=true
```

### Phase II (Not Required Now)

```env
# Feature Experimentation
OPTIMIZELY_FX_SDK_KEY=your-fx-sdk-key

# Data Platform (ODP)
OPTIMIZELY_ODP_API_KEY=your-odp-key
OPTIMIZELY_ODP_API_ENDPOINT=https://api.zaius.com
```

---

## Deployment Configuration

### Vercel Configuration

```json
// vercel.json
{
  "framework": "astro",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install"
}
```

### One-Click Deploy Button (README)

```markdown
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_ORG/mosaic-bank-demo&env=OPTIMIZELY_GRAPH_SINGLE_KEY&envDescription=Optimizely%20Graph%20API%20key&envLink=https://github.com/YOUR_ORG/mosaic-bank-demo#environment-variables)
```

---

## Security Considerations

| Concern | Mitigation |
|---------|------------|
| API Key Exposure | `OPTIMIZELY_GRAPH_SINGLE_KEY` is server-side only (not `PUBLIC_`) |
| Preview Mode Abuse | Secret required, 1-hour cookie expiry |
| XSS in Rich Text | Sanitize HTML content from CMS `body` fields |
| localStorage Tampering | Mock data only, no sensitive information |

---

## Testing Strategy

### Phase I Testing (Minimal)

Given the demo nature and tight timeline, testing focuses on:

1. **Manual Testing** — Visual verification of all pages and components
2. **Preview Mode Testing** — Verify draft content displays correctly
3. **Responsive Testing** — Mobile, tablet, desktop breakpoints
4. **Deployment Testing** — One-click deploy produces working site

### Future Testing (Phase II+)

- Unit tests with Vitest for utilities
- Component tests with Testing Library
- E2E tests with Playwright for critical paths

---

## Risks & Mitigations

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| SDK beta bugs | Medium | Medium | Fall back to direct GraphQL queries |
| Tailwind v4 breaking changes | Low | Medium | Pin specific version, document workarounds |
| randomuser.me rate limits | Low | Low | Aggressive localStorage caching |
| Visual Builder complexity | Medium | Medium | Port composition patterns from opti-astro carefully |
| Svelte 5 runes learning curve | Medium | Low | Keep island components simple |

---

## Implementation Sequence

1. **Project Initialization** — Astro setup, integrations, theme config
2. **CMS Client & Registry** — GraphClient wrapper, component registry
3. **Compositions** — Section, Row, Column from Visual Builder
4. **Layout & Chrome** — Header, Footer, Layout wrapper
5. **Design Components** — Pure visual components for `/design` preview
6. **CMS Wrappers** — Data transformation and CMS component wrappers
7. **Page Router** — Catch-all routing with preview support
8. **My Account** — Mock user data and dashboard
9. **Polish & Deploy** — Final styling, Vercel deployment, README

---

**Document Version:** 1.0
**Last Updated:** 2025-12-11
**Author:** Winston (Architect Agent) with Jonat
