---
stepsCompleted: [1, 2, 3]
inputDocuments:
  - docs/prd.md
  - docs/architecture.md
  - docs/ux-design-specification.md
workflowType: 'epics-stories'
lastStep: 3
project_name: 'Mosaic Bank Demo'
user_name: 'Jonat'
date: '2025-12-11'
---

# Mosaic Bank Demo - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for Mosaic Bank Demo, decomposing the requirements from the PRD, Architecture, and UX Design Specification into implementable stories. All stories are sized for single developer completion and follow the design-first architecture pattern.

---

## Requirements Inventory

### Functional Requirements

| FR | Requirement Description |
|----|------------------------|
| FR1 | Design route (`/design`) must display all components in isolation with hardcoded demo props |
| FR2 | Design components must be separated from CMS wrappers (design-first architecture) |
| FR3 | Visual Builder compositions (Section, Row, Column) must render correctly from CMS |
| FR4 | Components must be placeable within Visual Builder compositions |
| FR5 | Display settings (spacing, alignment, backgrounds) must work from CMS configuration |
| FR6 | Catch-all page router (`[...page].astro`) must render pages based on CMS paths |
| FR7 | 404 page must display for undefined CMS paths |
| FR8 | Preview mode must validate secret and display draft content |
| FR9 | Visual indicator must show when in preview mode |
| FR10 | Hero component must support image/video backgrounds, configurable height, text placement, overlay tint |
| FR11 | Card component must support 5 layout variants (text-below, text-above, text-left, text-right, overlay) |
| FR12 | Grid component must support 1-6 column layouts with gap options and bento variant |
| FR13 | Carousel component must support auto-play, navigation dots/arrows, touch/swipe, keyboard navigation |
| FR14 | Collapse/Accordion component must support multiple items, single/multi-expand mode, smooth animation |
| FR15 | CallToAction component must support headline, body, multiple buttons, background options |
| FR16 | Button component must support primary, secondary, ghost, outline styles |
| FR17 | Image component must be optimized with Astro, support lazy loading |
| FR18 | Text and Paragraph components must render basic and rich text/HTML content |
| FR19 | Divider component must provide visual separation with style options |
| FR20 | Homepage must include Hero, Features Grid, Trust Stats, Testimonials Carousel, CTA |
| FR21 | Personal Banking page must include Hero, Products Grid, FAQ Accordion, CTA |
| FR22 | Business Banking page must include Hero, Services Grid, Case Studies, Contact placeholder |
| FR23 | About Us page must include Hero, History, Values Grid, Leadership, Branch finder placeholder |
| FR24 | My Account must fetch random user from randomuser.me API |
| FR25 | User data must persist in localStorage for session |
| FR26 | My Account dashboard must display user profile, account balances, 10-15 mock transactions |
| FR27 | "Sign Out" must clear localStorage and redirect to homepage |
| FR30 | Header "Get Started" button must open professional sign-up modal overlay |
| FR31 | Header "Log In" button must open login modal with pre-populated credentials from randomuser.me |
| FR32 | Login must auto-redirect to `/account` page after authentication |
| FR33 | Header must show user avatar and "Sign Out" when logged in |
| FR34 | My Account page must be hardcoded (not CMS-managed) |
| FR28 | One-click Vercel deploy must work with documented environment variables |
| FR29 | Local development must work with `npm run dev` and `npm run build` |

### Non-Functional Requirements

| NFR | Requirement Description |
|-----|------------------------|
| NFR1 | Visual Impact: Site must be rated "impressive" by stakeholders (production-quality design) |
| NFR2 | Performance: SSR-first with minimal client-side JavaScript |
| NFR3 | Deployability: One-click deploy with single required env var (`OPTIMIZELY_GRAPH_SINGLE_KEY`) |
| NFR4 | Responsiveness: Mobile, tablet, desktop breakpoints must work correctly |
| NFR5 | Maintainability: Clear separation between design and CMS concerns |
| NFR6 | Preview mode cookie must expire after 1 hour |
| NFR7 | TypeScript types must be maintained/generated |
| NFR8 | API key must be server-side only (not exposed to client) |
| NFR9 | Rich text content must be sanitized for XSS protection |

### Additional Requirements

**From Architecture (ADR decisions):**
- ADR-001: Design components accept simple TypeScript interfaces (no GraphQL types)
- ADR-002: Svelte islands with specific client directives (Carousel: `client:visible`, Collapse: `client:visible`, MyAccountDashboard: `client:load`, Navigation: `client:media`)
- ADR-003: Visual Builder hierarchy: Page → compositionGrids → Section → grids → Row → nodes → Column → nodes → Component
- ADR-004: Centralized component registry mapping CMS types to components
- ADR-005: GraphClient from `@optimizely/cms-sdk` used directly (not React hooks)
- ADR-006: Cookie-based preview with API endpoint
- ADR-007: Display settings utility functions for Tailwind class generation
- ADR-008: Mock user data strategy with localStorage caching
- ADR-009: Catch-all routing with locale and preview support
- ADR-010: Custom Mosaic Bank daisyUI theme
- Fresh Astro project initialization (not from template)
- Specific folder structure required

**From UX Design:**
- 8px spacing grid system
- Type scale: display-1 (64px) through label (12px)
- Mosaic color palette: Navy #1E3A5F, Gold #D4AF37, Teal #2DD4BF
- Typography: Outfit for headings, Inter for body
- Breakpoints: xs (<640), sm (640-767), md (768-1023), lg (1024-1279), xl (1280+)
- WCAG 2.1 AA compliance, focus ring (2px gold), reduced motion support
- Animation timings: Micro 150ms, Standard 200ms, Emphasis 300ms
- Sticky header with hamburger on mobile/tablet
- 44×44px minimum touch targets

---

### FR Coverage Map

| FR | Epic | Coverage |
|----|------|----------|
| FR1 | Epic 1 | Story 1.4 - Design route preview |
| FR2 | Epic 1 | Story 1.3 - Design-first architecture setup |
| FR3 | Epic 2 | Story 2.2 - Visual Builder compositions |
| FR4 | Epic 2 | Story 2.2 - Component placement in compositions |
| FR5 | Epic 2 | Story 2.3 - Display settings system |
| FR6 | Epic 2 | Story 2.4 - Catch-all page router |
| FR7 | Epic 2 | Story 2.4 - 404 page handling |
| FR8 | Epic 2 | Story 2.5 - Preview mode |
| FR9 | Epic 2 | Story 2.5 - Preview indicator |
| FR10 | Epic 3 | Story 3.1 - Hero component |
| FR11 | Epic 3 | Story 3.2 - Card component |
| FR12 | Epic 3 | Story 3.3 - Grid component |
| FR13 | Epic 3 | Story 3.5 - Carousel component |
| FR14 | Epic 3 | Story 3.6 - Collapse component |
| FR15 | Epic 3 | Story 3.4 - CallToAction component |
| FR16 | Epic 3 | Story 3.7 - Button component |
| FR17 | Epic 3 | Story 3.8 - Image component |
| FR18 | Epic 3 | Story 3.9 - Text and Paragraph components |
| FR19 | Epic 3 | Story 3.10 - Divider component |
| FR20 | Epic 4 | Story 4.1 - Homepage |
| FR21 | Epic 4 | Story 4.2 - Personal Banking page |
| FR22 | Epic 4 | Story 4.3 - Business Banking page |
| FR23 | Epic 4 | Story 4.4 - About Us page |
| FR24 | Epic 5 | Story 5.1 - Mock user data service |
| FR25 | Epic 5 | Story 5.1 - localStorage persistence |
| FR26 | Epic 5 | Story 5.4 - My Account dashboard page |
| FR27 | Epic 5 | Story 5.3 - Header authentication state (Sign Out) |
| FR30 | Epic 5 | Story 5.2 - Authentication modals (Sign Up) |
| FR31 | Epic 5 | Story 5.2 - Authentication modals (Login with pre-populated credentials) |
| FR32 | Epic 5 | Story 5.2 - Authentication modals (auto-redirect) |
| FR33 | Epic 5 | Story 5.3 - Header authentication state (logged-in state) |
| FR34 | Epic 5 | Story 5.4 - Hardcoded My Account page |
| FR28 | Epic 6 | Story 6.1 - Vercel deployment |
| FR29 | Epic 6 | Story 6.2 - Development environment |

---

## Epic List

### Epic 1: Project Foundation & Design System
**Goal:** Developers can initialize the project with the Mosaic Bank design system and preview components in isolation, enabling rapid visual iteration without CMS dependencies.

**FRs covered:** FR1, FR2
**NFRs addressed:** NFR1, NFR2, NFR4, NFR5, NFR7

---

### Epic 2: CMS Integration & Page Routing
**Goal:** Content editors can create pages using Visual Builder compositions, preview unpublished content, and have pages render automatically from CMS-defined paths.

**FRs covered:** FR3, FR4, FR5, FR6, FR7, FR8, FR9
**NFRs addressed:** NFR6, NFR8, NFR9

---

### Epic 3: Component Library
**Goal:** Content editors can use a complete library of 11 CMS-managed components to build visually impressive banking pages with full control over layout and styling.

**FRs covered:** FR10, FR11, FR12, FR13, FR14, FR15, FR16, FR17, FR18, FR19
**NFRs addressed:** NFR1, NFR2, NFR4

---

### Epic 4: Demo Pages & Content
**Goal:** Pre-sales engineers can showcase complete, production-quality banking pages that demonstrate Visual Builder capabilities and component variety.

**FRs covered:** FR20, FR21, FR22, FR23
**NFRs addressed:** NFR1

---

### Epic 5: My Account Experience
**Goal:** Demo presenters can showcase an authentic customer journey with mock authentication, realistic user data, and a polished account dashboard - all hardcoded outside the CMS for simplicity.

**FRs covered:** FR24, FR25, FR26, FR27, FR30, FR31, FR32, FR33, FR34
**NFRs addressed:** NFR1, NFR2, NFR4

---

### Epic 6: Deployment & Documentation
**Goal:** Pre-sales engineers can deploy the demo with one click and developers have a smooth local development experience.

**FRs covered:** FR28, FR29
**NFRs addressed:** NFR3, NFR7

---

## Epic 1: Project Foundation & Design System

**Goal:** Developers can initialize the project with the Mosaic Bank design system and preview components in isolation, enabling rapid visual iteration without CMS dependencies.

This epic establishes the foundational architecture that all subsequent epics build upon. It creates the design-first component pattern, Mosaic Bank theming, and developer tooling.

---

### Story 1.1: Project Initialization

As a **developer**,
I want **a properly configured Astro project with all required integrations**,
So that **I have a solid foundation to build the Mosaic Bank demo**.

**Acceptance Criteria:**

**Given** a fresh project directory
**When** the initialization commands are run
**Then** an Astro v5 project is created with TypeScript strict mode
**And** Svelte integration is installed and configured
**And** Tailwind CSS v4 integration is installed with `applyBaseStyles: false`
**And** Vercel adapter is installed and configured for SSR output
**And** `@optimizely/cms-sdk` package is installed
**And** `daisyui@latest` is installed as a dev dependency
**And** `@optimizely/cms-cli` is installed as a dev dependency
**And** `astro.config.mjs` is configured per Architecture ADR with server output mode

**Technical Notes:**
- Follow initialization commands from Architecture document section "Initialization Commands"
- Ensure `output: 'server'` is set in Astro config
- TypeScript should use strict mode

---

### Story 1.2: Mosaic Bank Theme Configuration

As a **developer**,
I want **Tailwind and daisyUI configured with the Mosaic Bank brand colors and typography**,
So that **all components automatically use the correct brand styling**.

**Acceptance Criteria:**

**Given** the Astro project with Tailwind installed
**When** the theme configuration is applied
**Then** `tailwind.config.js` contains the custom Mosaic Bank color palette:
  - Primary: #1E3A5F (Deep Navy)
  - Secondary: #D4AF37 (Warm Gold)
  - Accent: #2DD4BF (Teal)
  - Neutral: #1F2937 (Charcoal)
  - Base-100: #FAFAFA (Off-white)
**And** custom font families are configured (Outfit for headings, Inter for body)
**And** daisyUI is configured with a `mosaic` theme using brand colors
**And** `defaultTheme: 'mosaic'` is set in daisyUI config
**And** `src/styles/global.css` imports Tailwind base, components, and utilities
**And** custom CSS variables are defined for shadows, spacing, and border radius per UX spec

**Technical Notes:**
- Reference Architecture ADR-010 for complete theme configuration
- Reference UX Design section 4 for complete token definitions
- Include all semantic colors (success, warning, error, info)

---

### Story 1.3: Design-First Folder Structure

As a **developer**,
I want **the folder structure organized with design components separate from CMS wrappers**,
So that **I can iterate on visuals without CMS dependencies**.

**Acceptance Criteria:**

**Given** the initialized Astro project
**When** the folder structure is created
**Then** the following directories exist:
  - `src/design/components/` for pure visual components
  - `src/design/pages/` for the design preview route
  - `src/design/tokens/` for exportable theme tokens
  - `src/components/cms/` for CMS wrapper components
  - `src/components/compositions/` for Visual Builder compositions
  - `src/components/ui/` for site chrome (Header, Footer, etc.)
  - `src/layouts/` for page layouts
  - `src/lib/cms/` for CMS client and utilities
  - `src/lib/mock/` for mock data utilities
  - `src/lib/utils/` for shared utilities
  - `src/pages/` for Astro routes
  - `src/pages/api/` for API endpoints
**And** `src/design/tokens/theme.ts` exports the complete design token object per UX Appendix A
**And** `src/design/types.ts` contains TypeScript interfaces for design component props

**Technical Notes:**
- Follow folder structure exactly from Architecture document
- Design component props should NOT include GraphQL types
- Create stub files in each directory to establish structure

---

### Story 1.4: Design Preview Route

As a **developer**,
I want **a `/design` route that displays all components with demo props**,
So that **I can preview and iterate on component designs in isolation**.

**Acceptance Criteria:**

**Given** the design folder structure is in place
**When** I navigate to `/design` in development mode
**Then** a component gallery page is displayed
**And** the page has a navigation sidebar listing all component categories
**And** each component section shows the component name and available variants
**And** components render with hardcoded demo props (not CMS data)
**And** responsive preview controls are available (mobile/tablet/desktop widths)
**And** the route works in development mode

**Given** a production build
**When** the site is deployed
**Then** the `/design` route returns 404 or requires authentication (optional)

**Technical Notes:**
- Create `src/pages/design/index.astro` that imports from `src/design/pages/`
- Use placeholder content until actual design components are built in Epic 3
- Consider using environment variable to control access in production

---

### Story 1.5: Base Layout Component

As a **developer**,
I want **a base Layout component with the Mosaic Bank header and footer**,
So that **all pages have consistent site chrome**.

**Acceptance Criteria:**

**Given** a page using the Layout component
**When** the page renders
**Then** the Header component displays at the top with:
  - Mosaic Bank logo (text placeholder initially)
  - Navigation items: Home, Personal, Business, About
  - Gold CTA button "Open Account"
  - Sticky positioning on scroll with subtle shadow
**And** the Footer component displays at the bottom with:
  - Logo and copyright text
  - Footer link columns (Products, Company, Legal)
  - Placeholder social media icons
**And** the layout accepts `title` and `description` props for SEO meta tags
**And** the layout includes the global CSS stylesheet
**And** the layout uses the mosaic daisyUI theme via `data-theme="mosaic"`

**Given** a mobile viewport (< 768px)
**When** the header renders
**Then** a hamburger menu icon is displayed instead of nav items
**And** clicking the hamburger opens a slide-in navigation drawer (Svelte island)

**Technical Notes:**
- Create `src/layouts/Layout.astro`
- Create `src/components/ui/Header.astro` and `src/components/ui/Footer.astro`
- Create `src/components/ui/Navigation.svelte` for mobile menu (client:media directive)
- Logo can be text "Mosaic Bank" with styling until assets are available

---

## Epic 2: CMS Integration & Page Routing

**Goal:** Content editors can create pages using Visual Builder compositions, preview unpublished content, and have pages render automatically from CMS-defined paths.

This epic establishes the CMS integration layer that connects Optimizely Graph to the Astro frontend, enabling content-driven pages.

---

### Story 2.1: CMS Client Setup

As a **developer**,
I want **a configured GraphQL client that connects to Optimizely Graph**,
So that **I can fetch content from the CMS**.

**Acceptance Criteria:**

**Given** the Optimizely Graph single key environment variable is set
**When** the CMS client is initialized
**Then** `getCmsClient()` returns a configured GraphClient instance
**And** the client uses `OPTIMIZELY_GRAPH_SINGLE_KEY` from environment variables
**And** the client supports preview mode toggle via parameter
**And** `getContentByPath(path, locale, preview)` fetches content by URL path
**And** `getContentById(id, locale, preview)` fetches content by content ID
**And** the API key is never exposed to client-side code (server-side only)

**Given** preview mode is enabled
**When** content is fetched
**Then** draft/unpublished content is returned from the CMS

**Technical Notes:**
- Create `src/lib/cms/client.ts` following Architecture ADR-005
- Use `import.meta.env` for environment variables
- Single client instance pattern (except for preview mode)

---

### Story 2.2: Visual Builder Compositions

As a **content editor**,
I want **Section, Row, and Column compositions that render from Visual Builder data**,
So that **I can create flexible page layouts in the CMS**.

**Acceptance Criteria:**

**Given** a page with Visual Builder composition data
**When** the page renders
**Then** Section compositions render as `<section>` elements with display settings applied
**And** Row compositions render within sections with gap and alignment settings
**And** Column compositions render within rows with span and offset settings
**And** Components render within columns based on their content type
**And** the composition hierarchy matches: Page → compositionGrids → Section → grids → Row → nodes → Column → nodes → Component

**Given** a Section with background display setting of "primary"
**When** the section renders
**Then** the section has `bg-primary text-primary-content` Tailwind classes

**Given** a Row with gap setting of "large"
**When** the row renders
**Then** the row has appropriate gap classes applied

**Technical Notes:**
- Create `src/components/compositions/Section.astro`
- Create `src/components/compositions/Row.astro`
- Create `src/components/compositions/Column.astro`
- Follow Architecture ADR-003 for composition hierarchy
- Use display settings utility for class generation

---

### Story 2.3: Display Settings System

As a **developer**,
I want **utility functions that transform CMS display settings to Tailwind classes**,
So that **component styling is consistent and CMS-driven**.

**Acceptance Criteria:**

**Given** display settings from CMS content
**When** `getDisplayStyles(settings)` is called
**Then** appropriate Tailwind classes are returned for:
  - Spacing: none → p-0, small → p-4, medium → p-8, large → p-16
  - Background: default → bg-base-100, primary → bg-primary text-primary-content, secondary → bg-secondary, accent → bg-accent
  - Text alignment: left → text-left, center → text-center, right → text-right
**And** component-specific utilities exist:
  - `getHeroStyles()` for Hero display settings
  - `getCardStyles()` for Card display settings
  - `getGridStyles()` for Grid display settings
**And** utilities handle undefined/null settings gracefully with defaults

**Technical Notes:**
- Create `src/lib/utils/display-settings.ts`
- Follow Architecture ADR-007 for implementation pattern
- Map all display settings from UX Design specification

---

### Story 2.4: Catch-All Page Router

As a **content editor**,
I want **pages to render automatically based on their CMS URL path**,
So that **I can create new pages without code changes**.

**Acceptance Criteria:**

**Given** a URL path that exists in the CMS (e.g., `/personal-banking`)
**When** a user navigates to that path
**Then** the page content is fetched from the CMS by path
**And** the page renders using the Layout component
**And** all compositionGrids are rendered as Sections
**And** SEO meta tags are populated from CMS seoSettings

**Given** a URL path that does not exist in the CMS
**When** a user navigates to that path
**Then** a 404 page is displayed with appropriate styling

**Given** the homepage path (`/`)
**When** a user navigates to the root URL
**Then** the homepage content is fetched and rendered correctly

**Technical Notes:**
- Create `src/pages/[...page].astro` following Architecture ADR-009
- Create `src/pages/404.astro` with Mosaic Bank styling
- Handle both root path and nested paths
- Pass locale from `Astro.currentLocale` if configured

---

### Story 2.5: Preview Mode

As a **content editor**,
I want **to preview unpublished content before it goes live**,
So that **I can review changes before publishing**.

**Acceptance Criteria:**

**Given** a valid preview secret
**When** a POST request is made to `/api/preview` with the secret and path
**Then** a preview cookie is set with 1-hour expiry
**And** the user is redirected to the specified path
**And** the page renders with draft/unpublished content

**Given** an invalid preview secret
**When** a POST request is made to `/api/preview`
**Then** a 401 Unauthorized response is returned

**Given** preview mode is active (cookie set)
**When** any page renders
**Then** a yellow preview banner is displayed at the top of the page
**And** the banner shows "Preview Mode" text and an "Exit" link
**And** the CMS client fetches preview (draft) content

**Given** the "Exit" link is clicked (or DELETE to `/api/preview`)
**When** the request completes
**Then** the preview cookie is deleted
**And** the user is redirected to the homepage
**And** subsequent pages show published content only

**Technical Notes:**
- Create `src/pages/api/preview.ts` following Architecture ADR-006
- Create `src/components/ui/PreviewBanner.astro`
- Use `OPTIMIZELY_PREVIEW_SECRET` environment variable
- Cookie should be httpOnly and secure

---

### Story 2.6: Component Registry

As a **developer**,
I want **a centralized registry mapping CMS content types to components**,
So that **the page router can dynamically render any component type**.

**Acceptance Criteria:**

**Given** a CMS content type name (e.g., "HeroComponent")
**When** `getComponent(typeName)` is called
**Then** the corresponding Astro/Svelte component is returned
**And** the registry includes mappings for all 12 component types:
  - HeroComponent → Hero
  - CardComponent → Card
  - GridComponent → Grid
  - CarouselComponent → Carousel
  - CollapseComponent → Collapse
  - CallToActionComponent → CallToAction
  - ButtonComponent → Button
  - ImageComponent → Image
  - TextComponent → Text
  - ParagraphComponent → Paragraph
  - DividerComponent → Divider
  - MyAccountDashboardComponent → MyAccountDashboard

**Given** an unknown content type name
**When** `getComponent(typeName)` is called
**Then** `null` is returned (graceful degradation)

**Technical Notes:**
- Create `src/lib/cms/registry.ts` following Architecture ADR-004
- Initially register placeholder components until Epic 3 is complete
- Export both `componentRegistry` object and `getComponent` function

---

## Epic 3: Component Library

**Goal:** Content editors can use a complete library of 11 CMS-managed components to build visually impressive banking pages with full control over layout and styling.

This epic implements all design components and their CMS wrappers, following the design-first pattern established in Epic 1.

---

### Story 3.1: Hero Component

As a **content editor**,
I want **a full-width hero section with flexible backgrounds and text options**,
So that **I can create impactful above-the-fold experiences**.

**Acceptance Criteria:**

**Given** Hero content from the CMS
**When** the Hero component renders
**Then** the hero displays with the specified background (image or video)
**And** the heading renders in display-1 typography (64px desktop)
**And** optional subheading and body text render below the heading
**And** CTA buttons render with specified styles
**And** an overlay tint is applied over the background for text readability

**Given** height setting of "small"
**When** the Hero renders on desktop
**Then** the hero height is approximately 50vh

**Given** height setting of "medium" (default)
**When** the Hero renders on desktop
**Then** the hero height is approximately 70vh

**Given** height setting of "large"
**When** the Hero renders on desktop
**Then** the hero height is approximately 90vh

**Given** textPlacement setting of "left"
**When** the Hero renders
**Then** text content is aligned to the left side

**Given** textPlacement setting of "center" (default)
**When** the Hero renders
**Then** text content is centered horizontally

**Given** textPlacement setting of "right"
**When** the Hero renders
**Then** text content is aligned to the right side

**Given** a mobile viewport
**When** the Hero renders
**Then** text size reduces to display-2 (48px)
**And** CTAs stack vertically
**And** height adjusts to 70vh

**Technical Notes:**
- Create `src/design/components/Hero.astro` with HeroProps interface
- Create `src/components/cms/Hero.astro` that maps CMS data and imports design component
- Create `src/lib/cms/mappers/hero.ts` for data transformation
- Support both image and video backgrounds (video should autoplay muted)
- Overlay should use rgba with configurable opacity

---

### Story 3.2: Card Component

As a **content editor**,
I want **flexible card components with multiple layout options**,
So that **I can showcase products, features, and services in various formats**.

**Acceptance Criteria:**

**Given** Card content from the CMS
**When** the Card component renders
**Then** the card displays with heading, optional subheading, body text, and image
**And** CTA buttons render if provided
**And** the card has rounded corners (radius-md: 8px) and shadow

**Given** layout setting of "text-below" (default)
**When** the Card renders
**Then** the image displays above the text content

**Given** layout setting of "text-above"
**When** the Card renders
**Then** the text content displays above the image

**Given** layout setting of "text-left"
**When** the Card renders
**Then** the text displays on the left, image on the right (horizontal layout)

**Given** layout setting of "text-right"
**When** the Card renders
**Then** the image displays on the left, text on the right (horizontal layout)

**Given** layout setting of "overlay"
**When** the Card renders
**Then** text content overlays the image with a gradient background

**Given** hoverEffect setting of "zoom"
**When** user hovers over the card
**Then** the image scales to 1.05 with smooth transition (200ms)

**Given** hoverEffect setting of "subtle" (default)
**When** user hovers over the card
**Then** the card lifts (translateY -4px) with shadow increase

**Given** a mobile viewport with horizontal layout
**When** the Card renders
**Then** the layout switches to vertical (text-below) for better mobile UX

**Technical Notes:**
- Create `src/design/components/Card.astro` with CardProps interface
- Create `src/components/cms/Card.astro` wrapper
- Create mapper in `src/lib/cms/mappers/card.ts`
- Use CSS transitions for hover effects (150ms ease-out)

---

### Story 3.3: Grid Component

As a **content editor**,
I want **multi-column grid layouts with gap and variant options**,
So that **I can arrange content in visually appealing ways**.

**Acceptance Criteria:**

**Given** Grid content with child items from the CMS
**When** the Grid component renders
**Then** child items render in a CSS grid layout
**And** the grid is responsive by default

**Given** columns setting of 1, 2, 3, 4, or 6
**When** the Grid renders on desktop
**Then** the grid displays that many columns

**Given** gap setting of "small"
**When** the Grid renders
**Then** gap between items is 16px (space-4)

**Given** gap setting of "medium" (default)
**When** the Grid renders
**Then** gap between items is 24px (space-6)

**Given** gap setting of "large"
**When** the Grid renders
**Then** gap between items is 32px (space-8)

**Given** variant setting of "bento"
**When** the Grid renders
**Then** an asymmetric layout is applied with varied item sizes
**And** first item spans 2 columns on desktop

**Given** a mobile viewport
**When** the Grid renders
**Then** items stack in a single column regardless of column setting

**Given** a tablet viewport
**When** the Grid renders with 4+ columns
**Then** the grid displays 2 columns maximum

**Technical Notes:**
- Create `src/design/components/Grid.astro` with GridProps interface
- Create `src/components/cms/Grid.astro` wrapper
- Use CSS Grid with responsive breakpoints
- Bento variant requires special CSS grid template

---

### Story 3.4: CallToAction Component

As a **content editor**,
I want **conversion-focused sections with prominent buttons**,
So that **I can drive user actions effectively**.

**Acceptance Criteria:**

**Given** CallToAction content from the CMS
**When** the CallToAction component renders
**Then** the section displays with headline text
**And** optional body text renders below the headline
**And** one or more CTA buttons render prominently
**And** the section has appropriate padding (space-16 on desktop)

**Given** background setting of "default"
**When** the CallToAction renders
**Then** the background is base-100 (off-white)

**Given** background setting of "primary"
**When** the CallToAction renders
**Then** the background is navy (#1E3A5F) with white text
**And** buttons use gold styling for contrast

**Given** background setting of "secondary"
**When** the CallToAction renders
**Then** the background is gold (#D4AF37) with dark text

**Given** background setting of "accent"
**When** the CallToAction renders
**Then** the background is teal (#2DD4BF) with dark text

**Technical Notes:**
- Create `src/design/components/CallToAction.astro` with CallToActionProps interface
- Create `src/components/cms/CallToAction.astro` wrapper
- Gold accent styling for primary CTAs
- Center-align content by default

---

### Story 3.5: Carousel Component (Svelte)

As a **content editor**,
I want **sliding content sections for testimonials and product highlights**,
So that **I can showcase multiple items in an engaging way**.

**Acceptance Criteria:**

**Given** Carousel content with multiple items from the CMS
**When** the Carousel component renders
**Then** items display in a horizontally scrolling carousel
**And** only one item is fully visible at a time (or partial peek of next)
**And** the carousel is a Svelte component with `client:visible` directive

**Given** autoPlay setting is true (default)
**When** the carousel is visible
**Then** slides automatically advance every 5 seconds
**And** auto-play pauses when user hovers over the carousel

**Given** showDots setting is true (default)
**When** the carousel renders
**Then** navigation dots appear below the carousel
**And** the current slide dot is highlighted (gold color)
**And** clicking a dot navigates to that slide

**Given** showArrows setting is true (default)
**When** the carousel renders
**Then** left and right arrow buttons appear on the sides
**And** clicking arrows navigates to previous/next slide

**Given** a touch device
**When** the user swipes left or right on the carousel
**Then** the carousel navigates to the next/previous slide with momentum

**Given** keyboard navigation
**When** the carousel is focused and arrow keys are pressed
**Then** left arrow goes to previous slide, right arrow goes to next slide

**Technical Notes:**
- Create `src/design/components/Carousel.svelte` using Svelte 5 runes
- Create `src/components/cms/Carousel.astro` wrapper with `client:visible`
- Consider using Splide.js or building custom with Svelte transitions
- Implement ARIA attributes for accessibility (aria-live, aria-roledescription)

---

### Story 3.6: Collapse/Accordion Component (Svelte)

As a **content editor**,
I want **expandable FAQ sections with smooth animations**,
So that **I can present information progressively without overwhelming users**.

**Acceptance Criteria:**

**Given** Collapse content with multiple items from the CMS
**When** the Collapse component renders
**Then** each item shows a header/question with expand/collapse indicator
**And** the component is a Svelte island with `client:visible` directive

**Given** an item in collapsed state
**When** the user clicks the item header
**Then** the item expands with smooth height animation (200ms ease-out)
**And** the expand/collapse indicator rotates or changes

**Given** allowMultiple setting is false (default)
**When** one item is expanded and another item is clicked
**Then** the previously expanded item collapses
**And** the newly clicked item expands

**Given** allowMultiple setting is true
**When** multiple items are clicked
**Then** multiple items can be expanded simultaneously

**Given** defaultOpen array contains item indices
**When** the component initially renders
**Then** those items are expanded by default

**Given** keyboard navigation
**When** an item header is focused
**Then** Enter or Space key toggles the item
**And** appropriate ARIA attributes are set (aria-expanded, aria-controls)

**Given** the accordion is expanded
**When** rendered
**Then** the expanded item has a gold accent (left border or underline)

**Technical Notes:**
- Create `src/design/components/Collapse.svelte` using Svelte 5 runes
- Create `src/components/cms/Collapse.astro` wrapper with `client:visible`
- Use CSS transitions for smooth height animation
- Implement proper ARIA attributes for accessibility

---

### Story 3.7: Button Component

As a **content editor**,
I want **buttons with multiple style variants**,
So that **I can create appropriate visual hierarchy for different actions**.

**Acceptance Criteria:**

**Given** Button content from the CMS
**When** the Button component renders
**Then** the button displays with the specified text and link

**Given** style setting of "primary"
**When** the Button renders
**Then** the button has gold background (#D4AF37) with dark text
**And** hover state darkens the background slightly

**Given** style setting of "secondary"
**When** the Button renders
**Then** the button has navy background (#1E3A5F) with white text

**Given** style setting of "ghost"
**When** the Button renders
**Then** the button has transparent background with navy text
**And** hover state adds a light background

**Given** style setting of "outline"
**When** the Button renders
**Then** the button has transparent background with navy border and text
**And** hover state fills the background with navy

**Given** size setting of "sm", "md" (default), or "lg"
**When** the Button renders
**Then** padding and font size adjust accordingly

**Given** user hovers over the button
**When** the hover animation plays
**Then** the button scales to 1.02 with shadow lift (150ms ease-out)

**Given** the button has focus
**When** keyboard navigation is used
**Then** a 2px gold focus ring is visible with 2px offset

**Technical Notes:**
- Create `src/design/components/Button.astro` with ButtonProps interface
- Create `src/components/cms/Button.astro` wrapper
- Use daisyUI button classes as base, customize with Mosaic theme
- Ensure minimum 44px touch target on mobile

---

### Story 3.8: Image Component

As a **content editor**,
I want **optimized images with lazy loading**,
So that **pages load quickly while displaying high-quality visuals**.

**Acceptance Criteria:**

**Given** Image content from the CMS with an image URL
**When** the Image component renders
**Then** the image displays with the specified alt text
**And** the image uses Astro's built-in image optimization
**And** lazy loading is enabled by default

**Given** aspectRatio setting (e.g., "16:9", "4:3", "1:1")
**When** the Image renders
**Then** the image container maintains that aspect ratio
**And** the image uses object-fit: cover to fill the container

**Given** no aspectRatio setting
**When** the Image renders
**Then** the image displays at its natural aspect ratio

**Given** an image is below the viewport fold
**When** the page loads
**Then** the image is not loaded until it approaches the viewport

**Given** an image is loading
**When** before the image fully loads
**Then** a gray placeholder with the correct aspect ratio is shown

**Technical Notes:**
- Create `src/design/components/Image.astro` with ImageProps interface
- Create `src/components/cms/Image.astro` wrapper
- Use Astro's `<Image>` component for optimization
- Support WebP/AVIF formats where possible

---

### Story 3.9: Text and Paragraph Components

As a **content editor**,
I want **text components for headings and rich content**,
So that **I can add textual content to pages with proper formatting**.

**Acceptance Criteria:**

**Given** Text content from the CMS
**When** the Text component renders
**Then** the text displays with the specified content

**Given** variant setting of "display-1"
**When** the Text renders
**Then** the text uses 64px font size with heading font family

**Given** variant setting of "display-2"
**When** the Text renders
**Then** the text uses 48px font size with heading font family

**Given** variant setting of "heading-1", "heading-2", or "heading-3"
**When** the Text renders
**Then** the text uses the corresponding heading size (36px, 28px, 20px)

**Given** variant setting of "body-lg", "body" (default), or "body-sm"
**When** the Text renders
**Then** the text uses the corresponding body size (18px, 16px, 14px)

**Given** align setting of "left", "center", or "right"
**When** the Text renders
**Then** the text is aligned accordingly

**Given** Paragraph content with HTML/rich text from the CMS
**When** the Paragraph component renders
**Then** the HTML is rendered with proper prose styling
**And** links are styled with navy color and underline on hover
**And** lists have proper indentation and markers
**And** the HTML is sanitized to prevent XSS attacks

**Technical Notes:**
- Create `src/design/components/Text.astro` with TextProps interface
- Create `src/design/components/Paragraph.astro` with ParagraphProps interface
- Create CMS wrappers for both components
- Use DOMPurify or similar for HTML sanitization (NFR9)

---

### Story 3.10: Divider Component

As a **content editor**,
I want **visual dividers to separate content sections**,
So that **I can create clear visual hierarchy on pages**.

**Acceptance Criteria:**

**Given** Divider content from the CMS
**When** the Divider component renders
**Then** a horizontal line is displayed

**Given** style setting of "solid" (default)
**When** the Divider renders
**Then** a solid line is displayed with neutral-300 color

**Given** style setting of "dashed"
**When** the Divider renders
**Then** a dashed line is displayed

**Given** style setting of "gradient"
**When** the Divider renders
**Then** a gradient line fades from transparent to gold to transparent

**Given** spacing setting of "small", "medium" (default), or "large"
**When** the Divider renders
**Then** vertical margin adjusts accordingly (16px, 32px, 48px)

**Technical Notes:**
- Create `src/design/components/Divider.astro` with DividerProps interface
- Create `src/components/cms/Divider.astro` wrapper
- Use `<hr>` element with appropriate styling

---

## Epic 4: Demo Pages & Content

**Goal:** Pre-sales engineers can showcase complete, production-quality banking pages that demonstrate Visual Builder capabilities and component variety.

This epic focuses on creating the CMS content types and initial page structures. Actual content will be created in the CMS, but this epic ensures all page templates and content type definitions are ready.

---

### Story 4.1: Homepage Content Structure

As a **pre-sales engineer**,
I want **a complete homepage with hero, features, testimonials, and CTA**,
So that **I can demonstrate the full Visual Builder experience**.

**Acceptance Criteria:**

**Given** the homepage URL (`/`)
**When** a visitor loads the homepage
**Then** the page renders with the following sections (from CMS):
  1. Hero section with "Building Your Financial Future, Piece by Piece" headline
  2. Features grid with 4 cards (Accounts, Loans, Investments, Mobile Banking)
  3. Trust stats section with key metrics (Years in business, Customers served, Assets managed)
  4. Testimonials carousel with customer quotes and photos
  5. CTA section with "Open an Account Today" call to action

**Given** the homepage content is managed in Visual Builder
**When** a content editor modifies a section
**Then** the change is reflected on the site after publish

**Given** the homepage loads
**When** measuring performance
**Then** the page achieves good Core Web Vitals (LCP < 2.5s)

**Technical Notes:**
- This story focuses on creating the CMS content type definitions
- Ensure all required component content types are registered
- Create sample/default content for initial deployment
- Document the expected CMS content structure

---

### Story 4.2: Personal Banking Page

As a **visitor**,
I want **a Personal Banking page showcasing products for individuals**,
So that **I can understand what banking services are available to me**.

**Acceptance Criteria:**

**Given** the Personal Banking URL (`/personal-banking`)
**When** a visitor loads the page
**Then** the page renders with the following sections:
  1. Hero section with lifestyle/family imagery and warm tones
  2. Products grid with 4 cards (Checking, Savings, Credit Cards, Personal Loans)
  3. Account comparison section with feature comparison
  4. FAQ accordion with 6-8 common banking questions
  5. CTA section for scheduling a consultation

**Given** the FAQ accordion section
**When** a user clicks on a question
**Then** the answer expands with smooth animation
**And** other expanded answers collapse (single-expand mode)

**Given** a mobile device
**When** the page renders
**Then** all sections are fully responsive and usable

**Technical Notes:**
- Define content types for product cards
- Include realistic FAQ content for banking context
- Ensure responsive behavior for all breakpoints

---

### Story 4.3: Business Banking Page

As a **business owner**,
I want **a Business Banking page showcasing services for companies**,
So that **I can understand what banking solutions are available for my business**.

**Acceptance Criteria:**

**Given** the Business Banking URL (`/business-banking`)
**When** a visitor loads the page
**Then** the page renders with the following sections:
  1. Hero section with professional/office imagery
  2. Services grid with 3 cards (Business Accounts, Commercial Loans, Treasury Management)
  3. Case studies section with 2-3 success story cards (horizontal layout)
  4. Contact section placeholder (for Phase II ODP form)

**Given** the case studies cards
**When** they render
**Then** each card shows a business name, challenge, solution summary, and key metric

**Given** the contact section
**When** it renders
**Then** a placeholder is shown indicating "Contact form coming soon" or similar

**Technical Notes:**
- Case studies should use horizontal card layout (text-left or text-right)
- Contact section is a placeholder for Phase II ODP integration
- Include professional business imagery

---

### Story 4.4: About Us Page

As a **visitor**,
I want **an About Us page that builds trust in Mosaic Bank**,
So that **I can feel confident in the institution**.

**Acceptance Criteria:**

**Given** the About Us URL (`/about`)
**When** a visitor loads the page
**Then** the page renders with the following sections:
  1. Hero section (small height) with team/office imagery
  2. Company history or milestones section
  3. Values grid with 4 cards (Trust, Innovation, Community, Excellence)
  4. Leadership team section with 4-6 team member cards (photo, name, title)
  5. Branch finder placeholder section

**Given** the leadership section
**When** it renders
**Then** each card shows a professional headshot, name, and job title
**And** cards are arranged in a 4-column grid on desktop

**Given** the branch finder section
**When** it renders
**Then** a placeholder indicates "Branch Finder coming soon" or similar

**Technical Notes:**
- Leadership photos can use placeholder images from randomuser.me initially
- Values should include subtle icons if available
- Branch finder is a placeholder for potential Phase II feature

---

## Epic 5: My Account Experience

**Goal:** Demo presenters can showcase an authentic customer journey with mock authentication, realistic user data, and a polished account dashboard - all hardcoded outside the CMS for simplicity.

This epic implements a simplified mock authentication flow with "Get Started" and "Log In" modals, automatic redirect to a hardcoded My Account page, and header state management. No CMS integration required - pages are standalone Astro routes.

**Key Design Decisions:**
- All pages in this epic are hardcoded Astro routes (not CMS-managed)
- Authentication modals use randomuser.me API for realistic credentials
- User session persists in localStorage until explicit sign-out
- Header dynamically shows auth state (logged in vs logged out)

---

### Story 5.1: Mock User Data Service

As a **demo presenter**,
I want **realistic user data generated from randomuser.me**,
So that **the authentication flow and dashboard feel like a real banking experience**.

**Acceptance Criteria:**

**Given** the Login modal is triggered
**When** new credentials are needed
**Then** a random user is fetched from `https://randomuser.me/api/`
**And** the user data includes: first name, last name, email, username, photo URL, city, state
**And** a mock password is generated (displayed as dots in the UI)
**And** mock account data is generated:
  - Checking account with balance between $1,000-$15,000
  - Savings account with balance between $5,000-$50,000
  - Credit card with balance between $100-$3,000
**And** mock transaction data is generated (10-15 transactions)
**And** all data is stored in localStorage under key `prism-bank-user`

**Given** a returning visitor (localStorage has `prism-bank-user`)
**When** any page loads
**Then** the existing user data is loaded from localStorage
**And** no API call is made to randomuser.me
**And** the header shows logged-in state

**Given** the generated transactions
**When** they are created
**Then** each transaction has:
  - Unique ID
  - Date within the past 30 days
  - Merchant name from realistic list (Amazon, Starbucks, Shell, Whole Foods, Netflix, Uber, Target, Costco, Apple, Spotify)
  - Amount between $5 and $500
  - Type (debit or credit, 85% debits)
**And** transactions are sorted by date (most recent first)

**Technical Notes:**
- Create `src/lib/mock/user.ts` with `getMockUser()` and `generateCredentials()` functions
- Create `src/lib/mock/transactions.ts` with `generateTransactions()` function
- Create `src/lib/mock/accounts.ts` with `generateAccounts()` function
- localStorage key: `prism-bank-user`
- Use crypto.randomUUID() for transaction IDs

---

### Story 5.2: Authentication Modals (Svelte)

As a **demo presenter**,
I want **polished Sign Up and Log In modals triggered from the header**,
So that **I can demonstrate a realistic authentication journey**.

**Acceptance Criteria:**

**Sign Up Modal (Get Started):**

**Given** the header "Get Started" button is clicked
**When** the modal opens
**Then** a professional overlay modal appears with backdrop blur
**And** the modal displays a sign-up form with fields:
  - First Name
  - Last Name
  - Email Address
  - Password (with show/hide toggle)
  - Confirm Password
**And** a prominent "Create Account" button is displayed
**And** text links to "Already have an account? Log in" (switches to login modal)
**And** clicking outside the modal or pressing Escape closes it

**Given** the user submits the sign-up form
**When** any values are entered (validation is cosmetic only)
**Then** a brief loading spinner shows
**And** user data is fetched from randomuser.me (overriding form values for demo)
**And** data is saved to localStorage
**And** the modal closes
**And** the user is redirected to `/account`

**Log In Modal:**

**Given** the header "Log In" button is clicked
**When** the modal opens
**Then** a professional overlay modal appears with backdrop blur
**And** the modal displays a login form with:
  - Username field (pre-populated with generated username from randomuser.me)
  - Password field (pre-populated with masked dots showing 8-12 characters)
**And** a "Forgot Password?" link (no action, just visual)
**And** a prominent "Sign In" button is displayed
**And** text links to "Don't have an account? Sign up" (switches to sign-up modal)

**Given** the pre-populated credentials
**When** the modal loads
**Then** a random user is fetched from randomuser.me
**And** the username field shows the user's login.username value
**And** the password field shows bullet characters (masked) with realistic length
**And** the user can click "Sign In" immediately without typing

**Given** the user clicks "Sign In"
**When** the form submits
**Then** a brief loading spinner shows (500ms-1s)
**And** user data is saved to localStorage
**And** the modal closes
**And** the user is redirected to `/account`

**Technical Notes:**
- Create `src/components/ui/AuthModal.svelte` using Svelte 5 runes
- Use daisyUI modal component as base
- Implement with `client:load` directive for immediate availability
- Modal state managed via Svelte store or runes
- Smooth fade/scale animations for modal open/close (200ms ease-out)
- Form fields should have proper focus states with gold accent ring

---

### Story 5.3: Header Authentication State

As a **demo presenter**,
I want **the header to dynamically show authentication state**,
So that **the demo flows naturally from anonymous to logged-in user**.

**Acceptance Criteria:**

**Given** no user in localStorage (logged out state)
**When** the header renders
**Then** the header displays:
  - "Log In" text link (opens login modal)
  - "Get Started" primary button (opens sign-up modal)
**And** these replace or supplement existing header CTA buttons

**Given** user data exists in localStorage (logged in state)
**When** the header renders
**Then** the header displays:
  - User's avatar (circular, from randomuser.me photo)
  - User's first name (on desktop, hidden on mobile)
  - Dropdown menu or "Sign Out" link
**And** clicking avatar/name shows dropdown with:
  - "My Account" link (navigates to `/account`)
  - "Sign Out" option
**And** "Get Started" and "Log In" buttons are hidden

**Given** the user clicks "Sign Out"
**When** the action completes
**Then** localStorage key `prism-bank-user` is cleared
**And** the page redirects to homepage (`/`)
**And** the header reverts to logged-out state

**Given** a mobile viewport
**When** the header renders in logged-in state
**Then** the avatar is visible in the mobile menu
**And** "My Account" and "Sign Out" options are accessible

**Technical Notes:**
- Update `src/components/ui/Header.astro` to check auth state
- Create `src/components/ui/UserMenu.svelte` for logged-in dropdown
- Auth state check must happen client-side (localStorage)
- Consider `client:load` for immediate auth state on page load
- Use existing Navigation.svelte for mobile menu integration

---

### Story 5.4: My Account Dashboard Page

As a **demo presenter**,
I want **a polished My Account dashboard showing user profile, accounts, and transactions**,
So that **I can demonstrate a realistic authenticated banking experience**.

**Acceptance Criteria:**

**Given** the My Account URL (`/account`)
**When** a logged-in user navigates to the page
**Then** the page renders as a hardcoded Astro route (not CMS-managed)
**And** the dashboard displays:
  - Welcome message with user's first name
  - User profile card with photo, full name, email, and location
  - Account summary with balances for Checking, Savings, and Credit Card
  - Recent transactions list (10-15 transactions)

**Given** the user profile section
**When** it renders
**Then** the user's photo displays in a circular avatar (80px)
**And** the full name uses heading-2 typography
**And** email and location display in muted text
**And** a subtle card background contains the profile info

**Given** the account summary section
**When** it renders
**Then** three account cards display in a row (stacked on mobile):
  - Checking: icon, account type, balance
  - Savings: icon, account type, balance
  - Credit Card: icon, account type, available credit
**And** balances are formatted as currency ($X,XXX.XX)
**And** each card has distinct icon and subtle color coding

**Given** the transactions list
**When** it renders
**Then** transactions display in a clean table/list format
**And** each transaction shows:
  - Merchant name with category icon
  - Transaction date (formatted as "Dec 15, 2025")
  - Amount (red for debits, green for credits)
**And** debits show negative amounts (-$XX.XX)
**And** credits show positive amounts (+$XX.XX)

**Given** a mobile viewport
**When** the dashboard renders
**Then** the profile section displays at the top
**And** account cards stack vertically
**And** transactions list remains scrollable

**Given** no user data in localStorage
**When** visiting `/account` directly
**Then** the user is redirected to homepage
**Or** a "Please log in" message is shown with login button

**Technical Notes:**
- Create `src/pages/account.astro` as direct route (bypasses CMS catch-all)
- Create `src/design/components/AccountDashboard.svelte` using Svelte 5 runes
- Use `client:load` directive for immediate data loading
- Implement loading skeleton states during initial render
- Page uses main Layout but is not CMS-managed

---

### Story 5.5: Authentication Flow Integration

As a **demo presenter**,
I want **a seamless flow from homepage to authenticated dashboard**,
So that **I can demonstrate the complete customer journey in demos**.

**Acceptance Criteria:**

**Given** a complete demo flow
**When** walking through the customer journey
**Then** the following sequence works smoothly:

1. **Homepage (logged out):** Header shows "Log In" and "Get Started"
2. **Click "Log In":** Modal opens with pre-populated credentials
3. **Click "Sign In":** Brief loading, then redirect to `/account`
4. **My Account:** Dashboard displays with user data, header shows avatar
5. **Click "Sign Out":** Returns to homepage, header reverts to logged-out state
6. **Click "Get Started":** Sign-up modal opens
7. **Submit sign-up:** Redirect to `/account` with new user data

**Given** the user refreshes any page while logged in
**When** the page loads
**Then** the auth state persists from localStorage
**And** the header shows logged-in state immediately

**Given** the user opens the site in a new tab
**When** they are already logged in (localStorage has data)
**Then** the new tab shows logged-in state
**And** navigating to `/account` works without re-authentication

**Given** multiple demo runs
**When** the presenter wants a fresh user each time
**Then** clicking "Sign Out" then "Log In" generates a completely new user
**And** all account balances and transactions are regenerated

**Technical Notes:**
- Ensure localStorage checks happen early in page lifecycle
- Test cross-tab behavior with localStorage events if needed
- Modal transitions should feel polished (no flicker)
- Loading states should be brief but visible (500ms-1s)

---

## Epic 6: Deployment & Documentation

**Goal:** Pre-sales engineers can deploy the demo with one click and developers have a smooth local development experience.

This epic ensures the project is production-ready and easily deployable.

---

### Story 6.1: Vercel Deployment Configuration

As a **pre-sales engineer**,
I want **to deploy the demo with one click**,
So that **I can get prospects hands-on quickly**.

**Acceptance Criteria:**

**Given** a GitHub repository with the project
**When** a user clicks the "Deploy with Vercel" button in the README
**Then** Vercel prompts for the required environment variable (`OPTIMIZELY_GRAPH_SINGLE_KEY`)
**And** the deployment starts automatically after variable entry
**And** the site is live within 2-3 minutes

**Given** the Vercel deployment
**When** the build completes
**Then** all pages render correctly
**And** SSR functions work properly
**And** the preview API endpoint functions

**Given** the `vercel.json` configuration
**When** deployment runs
**Then** the framework is detected as Astro
**And** the correct build command and output directory are used

**Given** the README file
**When** a user views it
**Then** a prominent "Deploy with Vercel" button is visible
**And** environment variables are clearly documented
**And** the deploy URL includes the required env vars prompt

**Technical Notes:**
- Create `vercel.json` with Astro framework configuration
- Add deploy button to README with proper URL encoding
- Document all environment variables with descriptions
- Test one-click deploy flow end-to-end

---

### Story 6.2: Development Environment Setup

As a **developer**,
I want **a smooth local development experience**,
So that **I can quickly make changes and test them**.

**Acceptance Criteria:**

**Given** a developer clones the repository
**When** they run `npm install`
**Then** all dependencies install without errors

**Given** a properly configured `.env` file
**When** a developer runs `npm run dev`
**Then** the local development server starts
**And** the site is accessible at `http://localhost:4321` (or configured port)
**And** hot module replacement works for changes

**Given** the local development server
**When** a developer makes changes to a file
**Then** the changes are reflected without full page reload (where possible)

**Given** the project
**When** a developer runs `npm run build`
**Then** the production build completes without errors
**And** the output is in the `dist` directory

**Given** an `.env.example` file
**When** a developer views it
**Then** all required and optional environment variables are listed with descriptions:
  - `OPTIMIZELY_GRAPH_SINGLE_KEY` (required) - CMS API key
  - `OPTIMIZELY_PREVIEW_SECRET` (required) - Preview mode secret
  - `PUBLIC_SITE_URL` (optional) - Site URL for SEO
  - `OPTIMIZELY_CMS_CLIENT_ID` (development only) - CMS CLI client ID
  - `OPTIMIZELY_CMS_CLIENT_SECRET` (development only) - CMS CLI secret

**Given** TypeScript configuration
**When** a developer writes code
**Then** type checking works correctly
**And** IDE autocomplete functions properly
**And** path aliases (e.g., `@/`) resolve correctly

**Technical Notes:**
- Create `.env.example` with all variables documented
- Configure `tsconfig.json` with path aliases
- Ensure package.json scripts are properly configured
- Test full development workflow on clean clone

---

### Story 6.3: README Documentation

As a **developer or pre-sales engineer**,
I want **comprehensive README documentation**,
So that **I can understand how to use and deploy the project**.

**Acceptance Criteria:**

**Given** the README file
**When** a user reads it
**Then** the following sections are present and complete:

1. **Project Overview**
   - Brief description of Mosaic Bank Demo
   - Key features and capabilities
   - Screenshot or GIF of the demo

2. **Quick Start**
   - One-click Vercel deploy button
   - Environment variables required
   - Link to Optimizely Graph setup if needed

3. **Local Development**
   - Prerequisites (Node.js version, etc.)
   - Clone and install instructions
   - Environment setup steps
   - Run development server command

4. **Project Structure**
   - Folder structure overview
   - Key files and their purposes

5. **Component Library**
   - List of available components
   - Link to `/design` route for preview

6. **CMS Integration**
   - How content is managed
   - Preview mode usage

7. **Deployment**
   - Vercel deployment details
   - Environment variables reference

**Technical Notes:**
- Keep README concise but complete
- Use markdown formatting for readability
- Include badges for build status, license, etc. if desired
- Link to additional documentation if needed

---

## Appendix: Story Dependencies

### Epic Dependencies

```
Epic 1 (Foundation) → Epic 2 (CMS Integration) → Epic 3 (Components) → Epic 4 (Pages)
                                                      ↓
                                               Epic 5 (My Account)
                                                      ↓
                                               Epic 6 (Deployment)
```

### Critical Path

1. Story 1.1 (Project Init) must complete before any other work
2. Story 1.2 (Theme) and 1.3 (Folder Structure) can run in parallel after 1.1
3. Epic 2 requires Epic 1 completion
4. Epic 3 requires Story 2.6 (Component Registry) at minimum
5. Epic 4 requires Epic 3 components
6. Epic 5 can begin after Story 3.2 (Card) for layout patterns
7. Epic 6 can begin any time but should complete last

### Parallel Work Opportunities

- Stories 1.2, 1.3, 1.4, 1.5 can be worked in parallel after 1.1
- Stories 2.1, 2.2, 2.3 can be worked in parallel
- All Epic 3 component stories (3.1-3.10) can be worked in parallel
- Stories 4.1-4.4 can be worked in parallel after Epic 3
- Stories 5.1, 5.2, 5.3 are sequential
- Stories 6.1, 6.2, 6.3 can be worked in parallel

---

## Epic 9: Demo Controls & Persona System

**Goal:** Demo presenters have a complete persona-based demo system with a footer control panel to switch between predefined users, reset demo state, and log in with known credentials - all with consistent, hardcoded data and ODP identification.

This epic replaces the random user generation from Epic 5 with a deterministic persona-based system, adding Demo Controls for easy persona switching and ODP integration for demonstrating personalisation capabilities.

**FRs covered:** FR35, FR36, FR37, FR38, FR39, FR40, FR41, FR42, FR43
**NFRs covered:** NFR10, NFR11, NFR12

### New Requirements (Epic 7)

| ID | Requirement |
|----|-------------|
| FR35 | System shall display a Demo Controls panel fixed at the bottom of the page |
| FR36 | Demo Controls shall include a Reset button that clears all cookies and localStorage |
| FR37 | Demo Controls shall provide a toggle/selector for choosing between predefined demo personas |
| FR38 | System shall support two demo personas: Personal Banking customer and Business Banking customer |
| FR39 | When a persona is selected, system shall first clear all cookies and localStorage (reset), then call `Zaius.customer()` API to identify the new user in ODP |
| FR40 | Each demo persona shall have predefined username and password credentials |
| FR41 | When valid credentials are entered, user shall be considered logged in as that persona (mocked auth) |
| FR42 | Logged-in user shall access My Account with data corresponding to their persona |
| FR43 | Demo user data (profile, accounts, transactions) shall be hard-coded and consistent across demos |
| NFR10 | Demo Controls panel shall be discrete but visible (non-intrusive to demo flow) |
| NFR11 | No backend or real user persistence required - all data client-side |
| NFR12 | Demo state shall be easily resettable for repeated demos |

---

### Story 9.1: Create Demo Persona Data

As a **developer**,
I want **predefined demo persona data files with complete profile, account, and transaction information**,
So that **the demo system has consistent, hardcoded data for both personas**.

**Acceptance Criteria:**

**Given** the demo system needs two personas
**When** I access the persona data module
**Then** two complete personas are defined: "Personal Banking" and "Business Banking"
**And** each persona has: unique ID, first name, last name, email, avatar URL, location, member since date

**Given** a demo persona exists
**When** I access their banking data
**Then** the persona has 3 bank accounts (checking, savings, credit card)
**And** each account has: account ID, account type, account name, balance, account number (masked)

**Given** a demo persona exists
**When** I access their transaction history
**Then** the persona has 10-15 realistic transactions
**And** each transaction has: ID, date, description, amount, category, merchant
**And** transactions span the last 30 days

**Given** the personas are hardcoded
**When** the demo is run multiple times
**Then** the data is identical each time (no random generation)

**Technical Notes:**
- Create `src/lib/demo/personas.ts` with hardcoded persona data
- Create TypeScript interfaces for Persona, Account, Transaction
- Personal Banking persona: Sarah Johnson, individual customer focus
- Business Banking persona: Michael Chen, small business owner focus
- Store credentials: `personal@prismbank.demo` / `demo1234` and `business@prismbank.demo` / `demo1234`

---

### Story 9.2: Demo Controls Panel UI

As a **demo presenter**,
I want **a Demo Controls panel fixed at the bottom of the page**,
So that **I can access demo functions without disrupting the demo flow**.

**Acceptance Criteria:**

**Given** I am on any page of the demo site
**When** the page loads
**Then** a Demo Controls panel is visible fixed at the bottom of the viewport
**And** the panel is discrete (minimal height, subtle styling) but clearly visible

**Given** the Demo Controls panel is displayed
**When** I view its contents
**Then** I see placeholder areas for: Reset button, Persona selector
**And** the panel does not obstruct page content when scrolling

**Given** the Demo Controls panel exists
**When** I am in CMS preview mode
**Then** the panel is still visible (not hidden in preview)

**Technical Notes:**
- Create `src/components/ui/DemoControls.svelte` with `client:load` directive
- Use fixed positioning at bottom of viewport
- Subtle background (semi-transparent dark or glass effect)
- Collapse/expand toggle to minimize when not needed
- Z-index above page content but below modals

---

### Story 9.3: Reset Functionality

As a **demo presenter**,
I want **a Reset button that clears all demo state**,
So that **I can quickly return to a clean state between demos**.

**Acceptance Criteria:**

**Given** I am viewing the Demo Controls panel
**When** I click the Reset button
**Then** all localStorage items related to the demo are cleared
**And** all cookies are cleared
**And** any selected persona is deselected
**And** any logged-in state is cleared

**Given** I have a persona selected and am logged in
**When** I click the Reset button
**Then** the persona selector shows no selection
**And** the header shows logged-out state
**And** navigating to /account shows not-logged-in state

**Given** I click the Reset button
**When** the reset completes
**Then** I see visual confirmation (button state change or brief message)

**Technical Notes:**
- Create `resetDemoState()` function in `src/lib/demo/state.ts`
- Clear `prism-bank-user` localStorage key
- Clear `prism-bank-persona` localStorage key (new)
- Clear all cookies using `document.cookie` manipulation
- Dispatch custom event for header to update state

---

### Story 9.4: Persona Selection with ODP Identification

As a **demo presenter**,
I want **to select a demo persona from the controls panel with automatic ODP identification**,
So that **I can demonstrate personalisation, segmentation, and targeting features**.

**Acceptance Criteria:**

**Given** I am viewing the Demo Controls panel
**When** I view the persona selector
**Then** I see two options: "Personal Banking" and "Business Banking"
**And** I can see which persona is currently selected (if any)

**Given** no persona is currently selected
**When** I select a persona (e.g., "Personal Banking")
**Then** the system calls `Zaius.customer()` with that persona's identifier
**And** the persona selector shows the selected persona as active

**Given** a persona is already selected (e.g., "Personal Banking")
**When** I select a different persona (e.g., "Business Banking")
**Then** the system first clears all cookies and localStorage (reset)
**And** then calls `Zaius.customer()` with the new persona's identifier
**And** any previous login state is cleared
**And** the persona selector shows the new selection as active

**Given** I select a persona
**When** the ODP identification completes
**Then** the persona's data is available for login (Story 9.5)

**Technical Notes:**
- Add persona selector UI to DemoControls.svelte
- Create `selectPersona(personaId)` function that:
  1. Calls `resetDemoState()` if different persona was selected
  2. Stores selected persona ID in localStorage (`prism-bank-persona`)
  3. Calls `window.zaius.customer({ customer_id: personaId, email: personaEmail })`
- Use toggle buttons or dropdown for persona selection
- Visual indicator (checkmark, highlight) for active persona

---

### Story 9.5: Persona-Based Login & My Account

As a **demo presenter**,
I want **to log in using known credentials for each persona and see their account data**,
So that **I can demonstrate the My Account section with consistent, predictable data**.

**Acceptance Criteria:**

**Given** I have selected a persona in Demo Controls
**When** I open the login modal
**Then** I can enter the predefined username and password for that persona

**Given** I enter valid credentials for the selected persona
**When** I submit the login form
**Then** I am logged in as that persona (mocked authentication)
**And** I am redirected to /account
**And** the header shows the persona's name/avatar

**Given** I enter invalid credentials
**When** I submit the login form
**Then** I see an error message
**And** I am not logged in

**Given** I am logged in as a persona
**When** I view the My Account dashboard
**Then** I see that persona's profile information (name, email, location, member since)
**And** I see that persona's 3 bank accounts with correct balances
**And** I see that persona's transaction history

**Given** I am logged in as "Personal Banking" persona
**When** I log out and log in as "Business Banking" persona
**Then** the My Account dashboard shows completely different data
**And** the data matches the Business Banking persona's hardcoded information

**Given** no persona is selected in Demo Controls
**When** I attempt to log in
**Then** login is not available OR shows appropriate message to select a persona first

**Technical Notes:**
- Modify `src/components/ui/AuthModal.svelte` to validate against persona credentials
- Modify `src/lib/mock/user.ts` to load persona data instead of random data
- Create `validateCredentials(username, password)` function
- Create `getPersonaData(personaId)` function to retrieve full persona data
- Update AccountDashboard.svelte to use persona data from localStorage
- Credentials: `personal@prismbank.demo`/`demo1234`, `business@prismbank.demo`/`demo1234`

---

### Epic 9 FR Coverage Map

| FR | Story | Description |
|----|-------|-------------|
| FR35 | 9.2 | Demo Controls panel display |
| FR36 | 9.3 | Reset button functionality |
| FR37 | 9.4 | Persona toggle/selector |
| FR38 | 9.1 | Two demo personas defined |
| FR39 | 9.4 | Reset + Zaius.customer() on persona select |
| FR40 | 9.1, 9.5 | Predefined credentials per persona |
| FR41 | 9.5 | Mocked login validation |
| FR42 | 9.5 | My Account shows persona data |
| FR43 | 9.1 | Hardcoded consistent demo data |

---

**Document Version:** 1.1
**Updated:** 2026-01-06
**Author:** John (Product Manager Agent) with Jonat
**Status:** Ready for Development
**Change Log:**
- v1.1: Added Epic 7 (Demo Controls & Persona System)
