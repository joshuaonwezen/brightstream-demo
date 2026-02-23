---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
inputDocuments:
  - docs/PROJECT-BRIEF.md
  - docs/stories/story-homepage-visual-builder-mapping.md
documentCounts:
  briefs: 1
  research: 0
  brainstorming: 0
  projectDocs: 0
workflowType: 'prd'
lastStep: 11
project_name: 'Prism Bank Demo'
user_name: 'Jonat'
date: '2025-12-11'
---

# Product Requirements Document - Prism Bank Demo

**Author:** Jonat
**Date:** 2025-12-11
**Version:** 1.0
**Status:** Draft

---

## Executive Summary

### Vision

Prism Bank (formerly Mosaic Bank) is a visually stunning, production-quality fintech demo website designed to showcase Optimizely's headless CMS capabilities. Inspired by modern fintech apps like Revolut, pre-sales engineers will use it to tell compelling stories to prospects, demonstrating Visual Builder, content management, and preview functionality while presenting a website that looks like a real fintech product - not a demo.

### Problem Statement

Pre-sales teams need an impressive demo environment that:
- Looks professional enough to wow enterprise prospects at first glance
- Demonstrates Optimizely CMS features (Visual Builder, content types, preview mode)
- Can be quickly deployed and customized for different prospect contexts
- Tells a complete banking customer story, including authenticated user experiences

### What Makes This Special

1. **Design-First Architecture** - Separated `/design` route for rapid visual iteration, with CMS wrappers that consume pure design components
2. **Storytelling Capability** - My Account section with mock user data tells a complete banking customer journey
3. **One-Click Deployment** - Vercel deploy button gets prospects hands-on in 60 seconds
4. **Production Quality** - Indistinguishable from a real bank website

### Target Users

| User | Role | Primary Need |
|------|------|--------------|
| **Pre-sales Engineer** | Primary | Run impressive demos, customize for prospects |
| **Prospect** | Secondary | See Optimizely capabilities in action |
| **Sales Rep** | Tertiary | Modify brand elements (name, images) via CMS |

---

## Project Classification

| Attribute | Value |
|-----------|-------|
| **Project Type** | Web Application (SSR) |
| **Domain** | Fintech (Visual/Demo - no compliance requirements) |
| **Complexity** | Low-Medium |
| **Context** | Greenfield |
| **Deadline** | This week (Phase I) |

---

## Success Criteria

### Phase I Success (This Week)

| Criterion | Measurement |
|-----------|-------------|
| **Visual Impact** | Stakeholders rate design as "impressive" or better |
| **CMS Integration** | All pages render from CMS content via Visual Builder |
| **Preview Mode** | Content editors can preview changes before publishing |
| **My Account Story** | Mock user data displays convincingly with transactions |
| **Deployment** | One-click Vercel deploy works with documented env vars |
| **Component Coverage** | All Tier 1 components + Carousel + Collapse functional |

### Phase II Success (Future PRD)

| Criterion | Measurement |
|-----------|-------------|
| A/B testing resolves variants correctly | - |
| ODP form captures and tracks leads | - |
| CMP integration functional | - |

---

## Scope Definition

### Phase I - In Scope (This Week)

| Category | Items |
|----------|-------|
| **Design System** | `/design` route for isolated component preview |
| **Architecture** | Design-first with CMS wrappers |
| **CMS Integration** | Visual Builder, content types, preview mode |
| **Pages** | Homepage, Personal Banking, Business Banking, About, My Account |
| **Components** | 10 total (see Component Specification) |
| **Mock Data** | Random user API integration for My Account |
| **Deployment** | Vercel with one-click deploy button |
| **Branding** | Complete Mosaic Bank theme implementation |

### Phase I - Out of Scope (Phase II)

| Category | Items |
|----------|-------|
| **Experimentation** | Feature Experimentation (A/B testing) |
| **Data Platform** | ODP integration, event tracking |
| **Marketing** | Content Marketing Platform (CMP) |
| **Blog** | ArticleList, blog pages |
| **Video** | Video component |
| **Advanced Forms** | ODP-connected lead capture |

---

## User Stories

### Epic 1: Design System Foundation

**US-1.1: Design Route Preview**
> As a developer, I want to preview components in isolation at `/design` so that I can iterate on visuals without CMS dependencies.

**Acceptance Criteria:**
- `/design` route accessible in development mode
- Each component rendered with hardcoded demo props
- Components visually match Mosaic Bank brand spec
- Route excluded from production builds (or protected)

**US-1.2: Design-First Component Architecture**
> As a developer, I want design components separated from CMS wrappers so that visual iteration doesn't require CMS context.

**Acceptance Criteria:**
- `src/design/components/` contains pure visual components
- `src/components/cms/` contains CMS wrappers that import design components
- Design components accept simple props (no GraphQL types)
- CMS wrappers handle data transformation

---

### Epic 2: Core CMS Integration

**US-2.1: Visual Builder Compositions**
> As a content editor, I want to use Visual Builder to arrange components on pages so that I can create layouts without developer help.

**Acceptance Criteria:**
- Section, Row, Column compositions render correctly
- Components can be placed within compositions
- Display settings (spacing, alignment) work as expected
- Preview mode shows changes before publish

**US-2.2: Catch-All Page Router**
> As a content editor, I want pages to render based on CMS paths so that I can create new pages without code changes.

**Acceptance Criteria:**
- `[...page].astro` routes all CMS-defined paths
- 404 page shown for undefined paths
- Locale support functional (if configured)

**US-2.3: Preview Mode**
> As a content editor, I want to preview unpublished content so that I can review changes before they go live.

**Acceptance Criteria:**
- Internal preview via `/preview?key=X&locale=Y&ver=Z` (CMS editor integration)
- External preview via `/externalpreview/[path]?ver=X&token=Y` (shareable draft links)
- Preview mode shows draft content using appropriate auth mode
- Clear visual indicator (banner) when in preview mode
- Auto-refresh on content save via CMS event listener
- Token-validated external preview for secure sharing

---

### Epic 3: Component Library

**US-3.1: Hero Component**
> As a content editor, I want a full-width hero section so that I can create impactful above-the-fold experiences.

**Acceptance Criteria:**
- Supports image and video backgrounds OR side-by-side layout with Image component
- Configurable height (small/medium/large/full-screen)
- Text placement options (left/center/right)
- Overlay tint for readability (when using background media)
- Responsive on mobile (stacks vertically)
- Links array for multiple CTA buttons with configurable styles (btn-dark, btn-outline-dark, btn-prism)

**US-3.1b: Stats Component**
> As a content editor, I want a reusable stats/metrics row so that I can display key figures anywhere on the site.

**Acceptance Criteria:**
- Array of value/label pairs (e.g., "50M+" / "customers")
- Horizontal layout with consistent spacing
- Works in light and dark sections
- Reusable across pages (Homepage, About Us, etc.)

**US-3.2: Card Component**
> As a content editor, I want flexible card components so that I can showcase products, features, and services.

**Acceptance Criteria:**
- Multiple layouts: text-below, text-above, text-left, text-right, overlay
- Optional image/asset (supports icons for feature cards)
- Configurable button styles via Links array
- Hover effects (scale, background color transition)
- Auto-inverts styling in dark sections (white text, semi-transparent backgrounds)
- Supports rich text Body with HTML lists for feature bullets

**US-3.3: Grid Component**
> As a content editor, I want multi-column grid layouts so that I can arrange content in visually appealing ways.

**Acceptance Criteria:**
- Column options: 1, 2, 3, 4, 6
- Gap options: small, medium, large
- Bento variant for asymmetric layouts
- Responsive column collapse on mobile

**US-3.4: Carousel Component**
> As a content editor, I want sliding content sections so that I can showcase testimonials and product highlights.

**Acceptance Criteria:**
- Svelte island component with smooth CSS transitions
- Auto-play with 5-second intervals
- Navigation dots (gradient active state) and arrows
- Touch/swipe support on mobile
- Accessible (keyboard navigation, ARIA labels)
- Testimonial variant supporting: quote, name, title, avatar image
- Glass-morphism card styling for dark section backgrounds
- Pause auto-play on hover/interaction

**US-3.5: Collapse/Accordion Component**
> As a content editor, I want expandable FAQ sections so that I can present information progressively.

**Acceptance Criteria:**
- Multiple items with expand/collapse
- Single or multi-expand mode
- Smooth animation
- Accessible (ARIA attributes)

**US-3.6: CallToAction Component**
> As a content editor, I want conversion-focused sections so that I can drive user actions.

**Acceptance Criteria:**
- Headline, body text, multiple buttons
- Background color/image options
- Gold accent styling for primary CTAs

**US-3.7: Supporting Components**
> As a developer, I need basic building blocks to compose pages.

**Acceptance Criteria:**
- Button: Multiple styles (primary, secondary, ghost, outline)
- Image: Optimized with Astro, lazy loading
- Text: Basic text rendering
- Paragraph: Rich text/HTML content
- Divider: Visual separation with style options

---

### Epic 4: Demo Pages

**US-4.1: Homepage**
> As a visitor, I want an impressive homepage so that I understand Prism's value proposition as a modern fintech app.

**Acceptance Criteria:**
- Hero section (white bg) with "One app. All things money." headline, phone mockup showing app UI, two CTAs
- Stats component below Hero with metrics: 50M+ customers, 200+ countries, $0 hidden fees
- Features section (dark bg) with 4-card grid: Send money globally, Spend anywhere, Grow your wealth, Stay in control
- Card promo section (white bg) with bank card visualization and feature bullets
- Crypto section (gray bg) with trading features and chart visualization
- Testimonials section (dark bg) with carousel of customer quotes
- Final CTA section (white bg) centered "Ready to take control?" conversion section

**Visual Builder Structure:** (See ADR-014 in architecture.md)
- 6 sections with alternating light/dark backgrounds
- Section 1: Hero + Stats + Image in 8/4 column layout
- Section 2: Grid component with 4 Cards
- Section 3: Image + Card in 6/6 reversed layout
- Section 4: Card + Image in 6/6 layout
- Section 5: Full-width Carousel
- Section 6: Centered CallToAction

**US-4.2: Personal Banking Page**
> As a visitor, I want to explore personal banking products so that I can understand offerings for individuals.

**Acceptance Criteria:**
- Hero with lifestyle/family imagery
- Products grid (Checking, Savings, Credit Cards, Personal Loans)
- Account comparison section
- FAQ accordion
- CTA for consultation

**US-4.3: Business Banking Page**
> As a visitor, I want to explore business banking services so that I can understand offerings for companies.

**Acceptance Criteria:**
- Hero with professional/office imagery
- Services grid (Business accounts, Commercial loans, Treasury)
- Case studies cards
- Contact section (placeholder for Phase II ODP form)

**US-4.4: About Us Page**
> As a visitor, I want to learn about Mosaic Bank so that I can trust the institution.

**Acceptance Criteria:**
- Hero with team/office imagery
- Company history/milestones
- Values grid (Trust, Innovation, Community, Excellence)
- Leadership team cards
- Branch finder placeholder

---

### Epic 5: My Account Dashboard

**US-5.1: Mock User Data Integration**
> As a demo presenter, I want realistic user data so that I can tell a convincing customer story.

**Acceptance Criteria:**
- Fetch random user from `https://randomuser.me/api/`
- Store user data in localStorage for session persistence
- Display user name, photo, email, location
- Generate mock account balances and transaction history

**US-5.2: Account Dashboard Component**
> As a demo presenter, I want a banking dashboard so that I can show what authenticated users see.

**Acceptance Criteria:**
- Single CMS component: `MyAccountDashboard`
- User profile section with photo and details
- Account summary (Checking, Savings, Credit Card balances)
- Recent transactions list (10-15 mock transactions)
- Transactions have realistic merchant names, dates, amounts
- Responsive design
- No actual authentication required (demo mode)

**US-5.3: My Account Page**
> As a visitor, I want to see a mock logged-in experience so that I can visualize the complete banking journey.

**Acceptance Criteria:**
- `/account` URL
- MyAccountDashboard component renders
- Page generates new random user if none in localStorage
- "Log out" clears localStorage and generates new user

---

### Epic 6: Deployment & DevEx

**US-6.1: One-Click Vercel Deploy**
> As a pre-sales engineer, I want to deploy the demo instantly so that I can get prospects hands-on quickly.

**Acceptance Criteria:**
- Deploy button in README
- `vercel.json` with correct configuration
- Environment variables documented clearly
- Deploy works with just `OPTIMIZELY_GRAPH_SINGLE_KEY`

**US-6.2: Development Environment**
> As a developer, I want a smooth local development experience.

**Acceptance Criteria:**
- `npm run dev` starts local server
- `npm run build` produces deployable build
- `.env.example` with all variables documented
- TypeScript types generated/maintained

---

## Technical Architecture

### Design-First Component Pattern

```
src/
├── design/                      # Pure visual components (NO CMS)
│   ├── components/
│   │   ├── Hero.astro           # Props: heading, subHeading, image, etc.
│   │   ├── Card.astro
│   │   ├── Grid.astro
│   │   ├── Carousel.svelte
│   │   ├── Collapse.svelte
│   │   └── ...
│   ├── pages/
│   │   └── index.astro          # /design route - component gallery
│   └── tokens/
│       └── mosaic-theme.ts      # Exportable theme tokens
│
├── components/
│   └── cms/                     # CMS-aware wrappers
│       ├── Hero.astro           # Imports design/Hero, maps CMS data
│       ├── Card.astro
│       └── ...
│
└── lib/
    └── cms/
        ├── mappers/             # Transform CMS data → design props
        └── types/               # Generated from CMS schema
```

### Data Flow

```
CMS Content → GraphQL → CMS Wrapper → Mapper → Design Component → HTML
```

### My Account Data Flow

```
randomuser.me API → localStorage → MyAccountDashboard → Rendered UI
                        ↓
              Mock transaction generator
```

---

## Component Specification

### Tier 1: Essential (Phase I Required)

| Component | Type | CMS Editable | Notes |
|-----------|------|--------------|-------|
| Hero | Astro | Yes | Full-width, video/image backgrounds |
| Card | Astro | Yes | Multiple layout variants |
| Grid | Astro | Yes | Standard + Bento layouts |
| Button | Astro | Yes | Multiple styles |
| Image | Astro | Yes | Optimized, lazy loading |
| Text | Astro | Yes | Basic text |
| Paragraph | Astro | Yes | Rich text/HTML |
| CallToAction | Astro | Yes | Conversion sections |

### Tier 2: High Priority (Phase I Required)

| Component | Type | CMS Editable | Notes |
|-----------|------|--------------|-------|
| Carousel | Svelte | Yes | Testimonials, products |
| Collapse | Svelte | Yes | FAQ sections |
| Divider | Astro | Yes | Visual separation |

### Tier 3: Phase I Special

| Component | Type | CMS Editable | Notes |
|-----------|------|--------------|-------|
| MyAccountDashboard | Svelte | Minimal | Single wrapper component |

### Compositions (Visual Builder)

| Composition | Purpose |
|-------------|---------|
| Section | Page-level container |
| Row | Horizontal grouping |
| Column | Vertical content stacking |

---

## Page Structure

### URL Map

| Page | URL | Priority | Components Used |
|------|-----|----------|-----------------|
| Homepage | `/` | P1 | Hero, Grid, Card, Carousel, CallToAction |
| Personal Banking | `/personal-banking` | P1 | Hero, Grid, Card, Collapse, CallToAction |
| Business Banking | `/business-banking` | P2 | Hero, Grid, Card, CallToAction |
| About Us | `/about` | P2 | Hero, Grid, Card |
| My Account | `/account` | P1 | MyAccountDashboard |
| Design Preview | `/design` | P1 (dev) | All components |

---

## Brand Implementation (Prism)

### Color Palette

```css
/* Core Brand */
--shark:        #191C1F;  /* Dark sections, buttons, text */
--shark-light:  #26292D;  /* Hover states */
--prism-blue:   #7F84F6;  /* Primary accent, gradients */
--prism-coral:  #F08389;  /* Secondary accent */
--prism-purple: #6E4CE5;  /* Gradient endpoint */
--prism-cyan:   #22D3EE;  /* Tertiary accent */

/* Backgrounds */
--base-100:     #FFFFFF;  /* Light sections */
--base-200:     #F7F7F8;  /* Gray sections */
--base-300:     #EBEBED;  /* Borders, dividers */
```

### Typography

| Use | Font | Fallback |
|-----|------|----------|
| Headlines | Inter | system-ui |
| Body | Inter | system-ui |

### Visual Style

- Modern fintech aesthetic inspired by Revolut
- Clean, spacious layouts with generous whitespace
- Alternating light/dark section rhythm for visual impact
- Gradient accents (blue to purple) for CTAs
- Dark phone/card mockups against light backgrounds
- High-quality stock imagery for testimonial avatars

---

## Environment Variables

### Required (Phase I)

```env
# Optimizely Graph Gateway
OPTIMIZELY_GRAPH_GATEWAY=https://cg.optimizely.com

# CMS SDK (Runtime) - Published content
OPTIMIZELY_GRAPH_SINGLE_KEY=your-graph-key

# Site
PUBLIC_SITE_URL=https://your-site.vercel.app
```

### Preview Mode (Required for CMS Preview)

```env
# Graph authentication for preview modes
OPTIMIZELY_GRAPH_APP_KEY=your-app-key
OPTIMIZELY_GRAPH_SECRET=your-graph-secret

# External preview feature toggle and token
EXTERNAL_PREVIEW_ENABLED=true
EXTERNAL_PREVIEW_TOKEN=your-secure-preview-token

# Preview refresh delay in milliseconds (optional)
PUBLIC_PREVIEW_DELAY=600

# CMS URL for communication injector script
OPTIMIZELY_CMS_URL=https://your-cms-instance.optimizely.com
```

### Development Only

```env
# CMS CLI (Type management)
OPTIMIZELY_CMS_CLIENT_ID=your-client-id
OPTIMIZELY_CMS_CLIENT_SECRET=your-client-secret

# Development mode - enables query logging
OPTIMIZELY_DEV_MODE=true
```

### Phase II (Not Required Now)

```env
OPTIMIZELY_FX_SDK_KEY=your-fx-sdk-key
OPTIMIZELY_ODP_API_KEY=your-odp-key
OPTIMIZELY_ODP_API_ENDPOINT=https://api.zaius.com
```

---

## Dependencies

### Runtime Dependencies

| Package | Purpose | Version |
|---------|---------|---------|
| astro | Framework | v5.x |
| svelte | Interactive components | v5.x |
| @optimizely/cms-sdk | CMS integration | beta |
| tailwindcss | Styling | v4.x |
| daisyui | Component library | v5.x |

### Development Dependencies

| Package | Purpose |
|---------|---------|
| @optimizely/cms-cli | Content type management |
| typescript | Type safety |

---

## Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| SDK is beta, may have bugs | Medium | Medium | Fall back to direct GraphQL if needed |
| One-week timeline aggressive | High | Medium | Ruthless scope control, cut Blog/Video |
| Stock images don't match brand | Low | Low | Curate backup images in advance |
| Visual Builder complexity | Medium | Medium | Port composition structure carefully from opti-astro reference |
| randomuser.me API rate limits | Low | Low | Cache aggressively in localStorage |

---

## Acceptance Testing

### Phase I Acceptance Checklist

**Visual & Brand**
- [ ] Homepage renders with full Mosaic Bank branding
- [ ] All pages responsive on mobile, tablet, desktop
- [ ] Typography and colors match brand spec
- [ ] Stock images integrated and high-quality

**CMS Integration**
- [ ] All 5 pages render from CMS content
- [ ] Visual Builder compositions work (Section/Row/Column)
- [ ] Preview mode functions from CMS
- [ ] Content changes reflect on site after publish

**Components**
- [ ] Hero: image/video backgrounds, text placement options
- [ ] Card: all layout variants functional
- [ ] Grid: column options and gap sizes work
- [ ] Carousel: auto-play, navigation, touch support
- [ ] Collapse: expand/collapse animation, multi-item support
- [ ] All Tier 1 components render correctly

**My Account**
- [ ] Random user generated on first visit
- [ ] User persists in localStorage
- [ ] Dashboard shows profile, balances, transactions
- [ ] "Log out" generates new user

**Deployment**
- [ ] One-click Vercel deploy works
- [ ] Environment variables clearly documented
- [ ] `npm run dev` and `npm run build` work locally

---

## Future Considerations (Phase II+)

### Phase II Scope (Separate PRD)

1. **Optimizely Feature Experimentation**
   - A/B testing integration
   - Variant resolution with cookie-based user ID
   - Flag key pattern: `cms_` + content key

2. **Optimizely Data Platform (ODP)**
   - Event tracking
   - Lead capture forms
   - User profile enrichment

3. **Content Marketing Platform (CMP)**
   - Campaign integration
   - Content scheduling

4. **Additional Features**
   - Blog/ArticleList component
   - Video component
   - Advanced personalization

---

## Appendix: Reference Implementation

### Key Files from opti-astro Reference

| File | Purpose |
|------|---------|
| `src/pages/[...page].astro` | Catch-all CMS router pattern |
| `src/graphql/getSdk.ts` | GraphQL client auth modes |
| `src/cms/components/_Components.astro` | Component registry |
| `src/cms/compositions/Section/` | Visual Builder structure |
| `src/middleware.ts` | Request pipeline |

### Random User API Response Shape

```json
{
  "results": [{
    "name": { "first": "John", "last": "Smith" },
    "email": "john.smith@example.com",
    "picture": { "large": "https://..." },
    "location": { "city": "Austin", "state": "Texas" }
  }]
}
```

### Mock Transaction Generator

```typescript
// Generate 10-15 transactions with:
// - Realistic merchant names (Amazon, Starbucks, Shell, etc.)
// - Recent dates (past 30 days)
// - Varied amounts ($5 - $500)
// - Mix of debits and credits
```

---

**Document Version:** 1.0
**Last Updated:** 2025-12-11
**Next Review:** After Phase I completion
