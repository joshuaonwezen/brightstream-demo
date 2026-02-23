# Web Design Skills: Developer Workflow Guide

A practical guide to creating unique, beautiful, original-looking designs using this skill suite.

---

## The Core Principle

**Great design isn't about starting from zero—it's about informed transformation.**

The best designers study what works, understand *why* it works, then apply those principles with their own voice. This workflow enables exactly that.

---

## Non-Functional Requirements

Before starting any project, consider these cross-cutting concerns:

### CMS / Visual Builder Integration
If your output will be integrated into a CMS, activate `cms-ready-components` **at the start**:
```
"This will be integrated into [WordPress/Contentful/Builder.io/etc.]"
"Output should be CMS-ready with editable fields"
"Structure this as reusable sections for a visual builder"
```

This ensures ALL output follows componentization rules:
- Typed prop interfaces for every section
- Data attributes for CMS field mapping
- Content vs configuration separation
- Repeatable item patterns
- Handoff documentation

### Accessibility Requirements
Activate `accessibility-audit` throughout (not just at the end) if:
- Building for government or healthcare
- Requiring WCAG AA or AAA compliance
- Targeting users with disabilities

### Performance Requirements
Mention upfront if you need:
- Specific bundle size limits
- SSR/SSG compatibility
- Image optimization patterns
- Critical CSS extraction

---

## Three Starting Points

Choose your path based on what you have:

```
┌─────────────────────────────────────────────────────────────────┐
│                    WHERE ARE YOU STARTING?                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐           │
│  │ REFERENCE   │   │   FIGMA     │   │   BLANK     │           │
│  │ WEBSITE     │   │   DESIGNS   │   │   SLATE     │           │
│  │             │   │             │   │             │           │
│  │ "I like how │   │ "I have    │   │ "I need to  │           │
│  │  this site  │   │  mockups   │   │  build from │           │
│  │  looks"     │   │  ready"    │   │  scratch"   │           │
│  └──────┬──────┘   └──────┬──────┘   └──────┬──────┘           │
│         │                 │                 │                   │
│         ▼                 ▼                 ▼                   │
│   Path A: Inspired   Path B: Figma    Path C: From             │
│   Original Design    Translation      Requirements             │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Path A: Reference-Inspired Original Design

**Use when:** You found a website you love and want something similar but distinctly yours.

### Step 1: Analyze the Reference
```
Prompt: "I want to build a dashboard inspired by [linear.app / notion.so / etc.]"
```

The `design-inspiration` skill will analyze:
- What makes the design effective
- Layout patterns worth adapting
- Spacing and rhythm relationships
- What to keep (structure) vs replace (styling)

### Step 2: Define Your Identity
```
Prompt: "My brand should feel [warm/professional/playful/minimal].
         I prefer [color direction] and [mood description]."
```

The `design-system-forge` skill creates:
- Your unique color palette (not theirs)
- Typography that fits your brand
- Spacing and sizing systems
- Component specifications

### Step 3: Build with Your Foundation
```
Prompt: "Build the [hero/sidebar/dashboard] section with that inspiration"
```

Domain skills (`landing-page-craft`, `dashboard-studio`, `e-commerce-ux`) build using:
- Reference's structural patterns
- YOUR design system colors/fonts
- YOUR visual personality

### Step 4: Polish to Perfection
```
Prompt: "Polish this to feel more premium and unique"
```

The `visual-polish` skill adds:
- Signature shadow treatments
- Micro-interactions
- Visual hierarchy refinements
- Details that make it distinctly yours

### Example Conversation Flow

```
You: I want to build a SaaS landing page inspired by Linear.app,
     but warmer and more approachable for small business owners.

Claude: [design-inspiration activates]
        Analyzing Linear.app...
        - Clean, spacious sections with generous padding
        - Dark theme with purple accents
        - Feature grid with icon + title + description
        - Alternating content sections

        For your warmer direction, I'll adapt:
        KEEP: Spacious layout, feature grid structure, content pacing
        CHANGE: Light theme, warm coral palette, friendly typography

You: Yes, let's go with coral and cream colors, something inviting.

Claude: [design-system-forge activates]
        Creating your design system...
        [Outputs tailwind.config.js with coral palette, warm neutrals,
         friendly font pairing like Plus Jakarta Sans]

You: Now build the hero section.

Claude: [landing-page-craft activates]
        Building hero with YOUR system...
        [Outputs React component using Linear's spacious structure
         but with your coral colors, warm fonts, friendly tone]
```

---

## Path B: Figma-to-Code Translation

**Use when:** You have Figma designs ready to implement.

### Step 1: Set Up Design Tokens (if not done)
```
Prompt: "Extract the design system from these Figma designs"
        [Paste Figma Dev Mode CSS or describe the design tokens]
```

### Step 2: Convert Components
```
Prompt: "Convert this Figma component to React"
        [Paste Figma CSS, layer structure, or screenshot description]
```

The `figma-to-react` skill handles:
- Auto-layout → Flexbox/Grid conversion
- Figma variants → React props
- Design token mapping
- Responsive behavior

### Step 3: Ensure Responsiveness
```
Prompt: "Make this responsive for mobile"
```

The `responsive-architect` skill applies:
- Mobile-first breakpoint strategy
- Fluid typography
- Responsive spacing adjustments

---

## Path C: Building from Requirements

**Use when:** Starting fresh with only requirements, no visual reference.

### Step 1: Establish Design Direction
```
Prompt: "Set up a design system for [project type] targeting [audience].
         The feel should be [mood/personality descriptors]."
```

### Step 2: Choose Project Type
```
Landing Page → "Build a landing page for [product]"
Dashboard    → "Build a dashboard for [purpose]"
E-commerce   → "Build a product page for [store type]"
```

### Step 3: Build Section by Section
```
Prompt: "Build the [section name] section"
        "Add a [component type] component"
        "Create the [feature] functionality"
```

---

## The Anti-Generic Checklist

Before considering any design complete, verify:

### Colors
- [ ] Not using default blue (#3B82F6) or purple (#8B5CF6) as primary
- [ ] Palette is intentional and brand-aligned
- [ ] Using warm or cool neutrals consistently (not pure gray)
- [ ] Semantic colors (success, error, warning) are defined

### Typography
- [ ] Font pairing has personality (not just system fonts)
- [ ] Heading weight/size creates clear hierarchy
- [ ] Letter-spacing is tightened on headings
- [ ] Line heights optimized for readability

### Spacing & Layout
- [ ] Consistent spacing scale throughout
- [ ] Generous whitespace in key areas
- [ ] Visual grouping through proximity
- [ ] Grid alignment is intentional

### Details
- [ ] Border radius system is consistent and purposeful
- [ ] Shadows create appropriate depth hierarchy
- [ ] Hover/focus states on all interactive elements
- [ ] Micro-interactions add polish (not distraction)

### Avoiding AI Clichés
- [ ] No floating gradient blobs
- [ ] No excessive glassmorphism
- [ ] No purple-to-blue gradients everywhere
- [ ] No over-rounded corners on everything
- [ ] No generic stock illustration style

---

## Skill Quick Reference

| Skill | Trigger Phrases |
|-------|-----------------|
| `design-inspiration` | "inspired by", "like this site", "similar to [URL]" |
| `design-system-forge` | "set up design system", "create color palette", "tailwind config" |
| `figma-to-react` | "convert this Figma", "translate this design" |
| `responsive-architect` | "make this responsive", "mobile layout" |
| `landing-page-craft` | "landing page", "hero section", "marketing page" |
| `dashboard-studio` | "dashboard", "admin panel", "data table" |
| `e-commerce-ux` | "product page", "shopping cart", "checkout" |
| `visual-polish` | "polish this", "make it premium", "refine the details" |
| `accessibility-audit` | "check accessibility", "WCAG compliance", "a11y audit" |
| `cms-ready-components` | "CMS-ready", "visual builder", "backend handoff", "componentized" |

---

## Example Project Workflows

### SaaS Dashboard (Reference-Inspired)

```
1. "I want to build an analytics dashboard inspired by Linear's clean aesthetic"

2. "My brand is for healthcare, should feel trustworthy and calm.
    Think teal/green palette."

3. "Build the sidebar navigation"

4. "Now the main dashboard with stat cards and a chart"

5. "Add a data table for patient records"

6. "Polish everything and check accessibility"
```

### E-commerce Landing (From Scratch)

```
1. "Set up a design system for a premium cookware brand.
    Minimal, sophisticated, warm neutrals with copper accents."

2. "Build a hero section showcasing the hero product"

3. "Add a features grid highlighting key benefits"

4. "Create the product showcase section"

5. "Build the testimonials and final CTA"

6. "Polish and run accessibility audit"
```

### Marketing Site (Figma Translation)

```
1. "Here's my Figma export for the navbar: [paste CSS]"

2. "Convert the hero section: [paste CSS]"

3. "Make it responsive for mobile"

4. "Convert the features section"

5. "Polish the transitions and hover states"
```

### CMS Template Project

```
1. "Build a landing page template for WordPress.
    Sections should be reusable blocks with editable fields."

2. "Create a hero section with:
    - Editable headline, subheadline, badge
    - Configurable layout (centered vs split)
    - Primary and secondary CTA buttons"

3. "Add a features grid section:
    - 2-6 feature cards
    - Each card has icon, title, description, optional link"

4. "Create testimonials section:
    - 1-4 testimonials
    - Each has quote, author name, role, avatar"

5. "Generate the component inventory and CMS field documentation"
```

---

## Tips for Best Results

### Be Specific About Mood
```
❌ "Make it look nice"
✅ "Make it feel premium but approachable, like Notion meets Airbnb"
```

### Provide Context
```
❌ "Build a dashboard"
✅ "Build a dashboard for a B2B SaaS analytics tool,
    users are marketing managers who need quick insights"
```

### Iterate in Layers
```
1. Structure first (layout, sections)
2. Content second (components, data)
3. Polish last (shadows, animations, details)
```

### Reference Strategically
```
❌ "Copy this website"
✅ "I like Linear's spacing and Stripe's use of gradients,
    but want it warmer for a wellness brand"
```

---

## File Structure Reference

```
.claude/skills/
├── WORKFLOW-GUIDE.md        # This guide
├── web-design-workflow/     # Orchestrator - start here
│   └── SKILL.md
├── design-inspiration/      # Reference analysis
│   └── SKILL.md
├── design-system-forge/     # Tokens & Tailwind config
│   ├── SKILL.md
│   └── references/
│       ├── typography-pairings.md
│       ├── color-palettes.md
│       └── component-specs.md
├── figma-to-react/          # Design translation
│   ├── SKILL.md
│   └── references/
│       ├── figma-tailwind-mapping.md
│       └── common-patterns.md
├── responsive-architect/    # Responsive patterns
│   └── SKILL.md
├── landing-page-craft/      # Marketing pages
│   ├── SKILL.md
│   └── references/
│       ├── pricing-patterns.md
│       └── conversion-tips.md
├── dashboard-studio/        # Internal apps
│   └── SKILL.md
├── e-commerce-ux/           # Online stores
│   └── SKILL.md
├── visual-polish/           # Refinement
│   └── SKILL.md
├── accessibility-audit/     # WCAG compliance
│   └── SKILL.md
└── cms-ready-components/    # CMS / Visual builder integration
    ├── SKILL.md
    └── references/
        └── section-templates.md
```
