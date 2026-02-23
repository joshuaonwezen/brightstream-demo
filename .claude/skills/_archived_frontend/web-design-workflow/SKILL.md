---
name: web-design-workflow
description: Orchestrates world-class web design projects by guiding through the optimal workflow of foundation, design translation, domain patterns, and refinement phases. Use when starting a new web project, asking "how should I approach this design", or needing guidance on which design skills to apply. This is the entry point for all web design work.
---

# Web Design Workflow

Entry point for professional web design projects. Guides you through the optimal sequence of design skills to produce distinctive, non-generic results.

## Workflow Phases

### Phase 1: Foundation (Every Project)
Start here. Establishes design tokens, Tailwind config, and component specifications.

**Trigger phrases:** "Start a new project", "Set up design system", "Initialize project styles"

**Uses:** `design-system-forge`

**Output:**
- `tailwind.config.js` with custom theme
- Design tokens (colors, typography, spacing)
- Component specification document

### Phase 2: Design Translation
Convert designs to code or create new designs from requirements.

**Trigger phrases:** "Convert my Figma", "Build this component", "Create the UI for..."

**Uses:** `figma-to-react` + `responsive-architect`

**Output:**
- React components with Tailwind
- Responsive behavior built-in
- Proper semantic HTML

### Phase 3: Domain Patterns (Pick One)
Apply proven patterns for your specific project type.

| Project Type | Skill | Trigger |
|-------------|-------|---------|
| Marketing/Landing | `landing-page-craft` | "Build a landing page", "Create hero section" |
| Internal Tools | `dashboard-studio` | "Build a dashboard", "Create data table" |
| E-commerce | `e-commerce-ux` | "Build product page", "Create checkout" |

### Phase 4: Refinement
Elevate from good to exceptional.

**Uses:** `visual-polish` then `accessibility-audit`

**Output:**
- Refined shadows, spacing, micro-details
- WCAG-compliant, accessible code

### Phase 5: CMS Integration (When Applicable)
Structure output for backend handoff and CMS integration.

**Trigger phrases:** "Make this CMS-ready", "Structure for visual builder", "Output for backend"

**Uses:** `cms-ready-components`

**Output:**
- Componentized sections with typed prop interfaces
- Data attributes for CMS field mapping
- Repeatable item patterns for arrays
- Handoff documentation for backend developers

## Quick Start Decision Tree

```
What are you building?
│
├─► New project from scratch
│   └─► Start with: design-system-forge
│       "Set up my design system for [project description]"
│
├─► Have a reference site for inspiration
│   └─► Start with: design-inspiration
│       "Build something like [site] but with my own style"
│
├─► Have Figma designs
│   └─► Start with: figma-to-react
│       "Convert this Figma export: [paste]"
│
├─► Landing/Marketing page
│   └─► Start with: landing-page-craft
│       "Build a landing page for [product]"
│
├─► Dashboard/Internal app
│   └─► Start with: dashboard-studio
│       "Build a dashboard for [purpose]"
│
├─► E-commerce
│   └─► Start with: e-commerce-ux
│       "Build product listing for [store type]"
│
├─► Existing design needs polish
│   └─► Start with: visual-polish
│       "Polish this component: [paste code]"
│
└─► Building for CMS / Visual Builder
    └─► Add: cms-ready-components
        "Make this CMS-ready" or "Structure for backend handoff"
```

## Example Workflows

### Workflow A: New SaaS Dashboard
```
1. "Start a new dashboard project for an analytics platform"
   → design-system-forge creates tokens + Tailwind config

2. "Here's my Figma export for the sidebar navigation"
   → figma-to-react converts to React component

3. "Build the main data table with filtering"
   → dashboard-studio applies data-dense patterns

4. "Polish the overall look"
   → visual-polish refines shadows, spacing, hierarchy

5. "Check accessibility"
   → accessibility-audit validates and fixes issues
```

### Workflow B: E-commerce Landing
```
1. "Create a product landing page for premium headphones"
   → design-system-forge + landing-page-craft

2. "Add the product showcase section"
   → e-commerce-ux applies product display patterns

3. "Convert these Figma testimonial cards"
   → figma-to-react translates designs

4. "Final polish and accessibility check"
   → visual-polish + accessibility-audit
```

### Workflow C: Reference-Based Design
```
1. "I want to build a landing page inspired by Linear.app"
   → design-inspiration analyzes what makes it work

2. "My brand is warmer and more friendly, coral colors"
   → design-system-forge creates YOUR palette/typography

3. "Build the hero section with that inspiration"
   → landing-page-craft builds with YOUR design system

4. "Now the features section like their grid layout"
   → Continues building, adapting structure not style

5. "Polish and make it distinctly mine"
   → visual-polish adds your signature touches
```

### Workflow D: CMS / Visual Builder Project
```
1. "Build a landing page template for a CMS"
   → cms-ready-components sets output requirements

2. "Create a hero section with editable fields"
   → Outputs typed props interface + data attributes

3. "Add a features grid section (repeatable items)"
   → Outputs array pattern with min/max items

4. "Build testimonials and CTA sections"
   → Each section has clear content/config separation

5. "Generate the handoff documentation"
   → Outputs component inventory + CMS field mapping
```

## Anti-Generic Design Principles

Every skill in this suite enforces these principles:

| Avoid | Instead |
|-------|---------|
| Purple/blue gradient defaults | Intentional, brand-aligned palettes |
| Excessive border-radius | Purposeful, consistent radii system |
| Generic stock illustrations | Authentic imagery guidance |
| Over-animated everything | Purposeful, subtle motion |
| Cookie-cutter hero layouts | Varied, proven conversion patterns |
| Floating elements everywhere | Grounded, hierarchical layouts |

## Skill Reference

| Skill | Purpose | When to Use |
|-------|---------|-------------|
| `design-inspiration` | Transform reference sites into original designs | Have a site you want to use as inspiration |
| `design-system-forge` | Create design tokens, Tailwind config | Project start, establishing foundations |
| `figma-to-react` | Convert Figma to React/Tailwind | Have Figma exports to implement |
| `responsive-architect` | Responsive patterns, breakpoints | Building any component (auto-applied) |
| `landing-page-craft` | Marketing pages, conversion | Public-facing marketing content |
| `dashboard-studio` | Data-dense internal UIs | Admin panels, analytics, tools |
| `e-commerce-ux` | Product, cart, checkout | Online stores, marketplaces |
| `visual-polish` | Elevate design quality | Before launch, refinement phase |
| `accessibility-audit` | WCAG compliance | Before launch, QA phase |
| `cms-ready-components` | CMS/visual builder integration | Backend handoff, template building |
