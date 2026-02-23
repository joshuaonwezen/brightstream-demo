# Design-to-Visual Builder Mapping Specification

**Project:** Prism Bank Demo (formerly Mosaic Bank)
**Author:** Winston (Architect) with Jonat
**Date:** 2025-12-11
**Version:** 1.0

---

## Executive Summary

This document maps the current Prism homepage design (visible at `http://localhost:4322`) to the Visual Builder component architecture defined in `docs/architecture.md`. Each design section is analyzed and translated into the Section → Row → Column → Component hierarchy required by Optimizely Visual Builder.

---

## Brand Context: Prism

The design uses the **Prism** brand with these key visual characteristics:

| Token | Value | Usage |
|-------|-------|-------|
| `shark` | `#191C1F` | Dark sections, dark buttons, text |
| `shark-light` | `#26292D` | Dark section variants |
| `prism-blue` | `#7F84F6` | Primary accent, gradients |
| `prism-coral` | `#F08389` | Secondary accent |
| `prism-purple` | `#6E4CE5` | Gradient endpoint |
| `section-light` | `#FFFFFF` | Light section backgrounds |
| `section-gray` | `#F7F7F8` | Gray section backgrounds |

---

## Homepage Section Breakdown

### Section 1: Hero (Light Background)

**Visual Description:**
- Full-height hero with white background
- Left side: Headline "One app. All things money.", subheadline, two CTAs, stats row
- Right side: Dark phone mockup showing app UI with balance, quick actions, transactions

**Visual Builder Mapping:**

```
Section (DefaultSection)
├── displaySettings:
│   ├── gridWidth: "default"
│   ├── sectionColor: "base_100" (white)
│   └── vSpacing: "none"
│
└── Row (DefaultRow)
    ├── displaySettings:
    │   ├── showAsRowFrom: "lg"
    │   ├── contentSpacing: "large"
    │   ├── alignItems: "center"
    │   └── justifyContent: "start"
    │
    ├── Column (8-span on lg)
    │   ├── Hero Component
    │   │   ├── Heading: "One app.\nAll things money."
    │   │   ├── SubHeading: null
    │   │   ├── Body: "Send, spend, save, and invest — all in one place. Join 50 million people who've made the switch."
    │   │   ├── Image: null (no background image)
    │   │   ├── Video: null
    │   │   └── Links:
    │   │       ├── { text: "Get started", href: "/account", style: "btn-dark" }
    │   │       └── { text: "See how it works", href: "#features", style: "btn-outline-dark" }
    │   │
    │   └── Stats Component  ← Separate reusable component
    │       └── Items: [
    │           { value: "50M+", label: "customers" },
    │           { value: "200+", label: "countries" },
    │           { value: "$0", label: "hidden fees" }
    │       ]
    │
    └── Column (4-span on lg)
        └── Image Component
            └── (Phone mockup asset)
```

**Architecture Decision:**
Stats is implemented as a **separate reusable component** (Story 3.12) rather than embedded in Hero. This follows Visual Builder composition patterns and allows Stats to be reused on other pages (About Us milestones, etc.).

---

### Section 2: Features (Dark Background)

**Visual Description:**
- Dark `#191C1F` background
- Section headline "Everything you need to manage your money"
- 4-column grid of feature cards with icons, titles, descriptions
- Hover effect on cards

**Visual Builder Mapping:**

```
Section (DefaultSection)
├── displaySettings:
│   ├── gridWidth: "default"
│   ├── sectionColor: "secondary" (shark dark)
│   └── vSpacing: "xl"
│
└── Row (DefaultRow)
    ├── displaySettings:
    │   └── rowWidth: "default"
    │
    └── Column (12-span, full width)
        └── Grid Component
            ├── RichText: "<h2>Everything you need to manage your money</h2><p>One account. Endless possibilities. No hidden fees.</p>"
            └── Items: [Card, Card, Card, Card]
                ├── Card 1:
                │   ├── Heading: "Send money globally"
                │   ├── Body: "Transfer to 160+ countries at the real exchange rate. No hidden fees."
                │   ├── DisplayAs: "textBelowCard"
                │   └── Asset: (globe icon as Image or SVG)
                ├── Card 2:
                │   ├── Heading: "Spend anywhere"
                │   ├── Body: "Get the best rates when you spend abroad. Your money works harder."
                │   ├── DisplayAs: "textBelowCard"
                │   └── Asset: (card icon)
                ├── Card 3:
                │   ├── Heading: "Grow your wealth"
                │   ├── Body: "Save in vaults, earn interest, and invest in stocks and crypto."
                │   ├── DisplayAs: "textBelowCard"
                │   └── Asset: (chart icon)
                └── Card 4:
                    ├── Heading: "Stay in control"
                    ├── Body: "Instant notifications, spending insights, and one-tap card freeze."
                    ├── DisplayAs: "textBelowCard"
                    └── Asset: (shield icon)
```

**Grid Configuration:**
- Grid `columns`: 4 (on desktop), responsive to 2 on tablet, 1 on mobile
- Grid `gap`: medium

**Styling Note:**
The dark section inverts Card styling. Requires either:
1. Section-level CSS that inverts child component colors
2. Card `variant` property: `light` | `dark`
3. Rely on `sectionColor` to cascade text colors via Tailwind `text-white` on `.section-dark`

---

### Section 3: Card Section (Light Background)

**Visual Description:**
- White background
- Left: Prism bank card visualization (gradient card design)
- Right: Headline, body text, bullet list, CTA button
- Card has hover rotation effect

**Visual Builder Mapping:**

```
Section (DefaultSection)
├── displaySettings:
│   ├── gridWidth: "default"
│   ├── sectionColor: "base_100"
│   └── vSpacing: "xl"
│
└── Row (DefaultRow)
    ├── displaySettings:
    │   ├── showAsRowFrom: "lg"
    │   ├── contentSpacing: "xl"
    │   └── alignItems: "center"
    │
    ├── Column (6-span on lg) - ORDER 2 on desktop, ORDER 1 on mobile
    │   └── Image Component
    │       └── Image: (Bank card visualization asset)
    │
    └── Column (6-span on lg) - ORDER 1 on desktop, ORDER 2 on mobile
        └── Card Component (textOnly variant)
            ├── Heading: "A card that works as hard as you do"
            ├── Body: "<p>Get a physical or virtual card instantly. Spend anywhere in the world with the best exchange rates.</p><ul><li>Instant virtual cards</li><li>Freeze & unfreeze in one tap</li><li>Real-time notifications</li><li>Up to 3% cashback</li></ul>"
            ├── DisplayAs: "textAboveCard" (or dedicated textOnly)
            └── Links:
                └── { text: "Get your card", href: "/cards", style: "btn-prism" }
```

**Column Order Handling:**
Visual Builder Row settings should support `columnOrderReverse` or use CSS `order` classes in Column displaySettings.

---

### Section 4: Crypto Section (Gray Background)

**Visual Description:**
- Gray `#F7F7F8` background
- Left: Headline, body, crypto coin badges (BTC, ETH, SOL), CTA
- Right: Elevated card with Bitcoin price chart visualization

**Visual Builder Mapping:**

```
Section (DefaultSection)
├── displaySettings:
│   ├── gridWidth: "default"
│   ├── sectionColor: "base_200" (gray)
│   └── vSpacing: "xl"
│
└── Row (DefaultRow)
    ├── displaySettings:
    │   ├── showAsRowFrom: "lg"
    │   ├── contentSpacing: "xl"
    │   └── alignItems: "center"
    │
    ├── Column (6-span)
    │   └── Card Component
    │       ├── Heading: "Buy, sell, and hold crypto"
    │       ├── Body: "<p>Trade 100+ cryptocurrencies with zero commission. Set up recurring buys and track your portfolio in real-time.</p>"
    │       ├── DisplayAs: "textAboveCard"
    │       └── Links:
    │           └── { text: "Start trading", href: "/crypto", style: "btn-dark" }
    │
    └── Column (6-span)
        └── Image Component OR Custom ChartCard Component
            └── (Chart visualization asset or custom component)
```

**Crypto Badges:**
The BTC/ETH/SOL badges in the design are decorative. Options:
1. Include in Card Body as HTML
2. Create dedicated `CryptoBadges` component
3. Use Image component with badge graphic

---

### Section 5: Testimonials (Dark Background)

**Visual Description:**
- Dark background
- Section headline "Loved by millions"
- Carousel of testimonial cards with avatar, quote, name, title
- Navigation arrows and dots
- Auto-play with 5-second intervals

**Visual Builder Mapping:**

```
Section (DefaultSection)
├── displaySettings:
│   ├── gridWidth: "full"
│   ├── sectionColor: "secondary" (shark dark)
│   └── vSpacing: "xl"
│
└── Row (DefaultRow)
    └── Column (12-span)
        └── Carousel Component
            ├── Heading: "Loved by millions"
            ├── Link: null
            └── Assets: [Testimonial, Testimonial, Testimonial]
                ├── Testimonial 1:
                │   ├── quote: "I've saved hundreds on international transfers..."
                │   ├── name: "James Chen"
                │   ├── title: "Freelance Designer"
                │   └── image: (avatar URL)
                ├── Testimonial 2: ...
                └── Testimonial 3: ...
```

**Implementation Note:**
The Carousel component in architecture uses `Assets` array for slides. For testimonials, we need either:
1. **Testimonial content type** that can be referenced in Assets
2. **Carousel variant** specifically for testimonials
3. **Rich content in Assets** where each item has quote/name/title/image fields

**Recommended Approach:**
Create a `TestimonialItem` content type (or use the existing Link-like pattern) that Carousel can render. The Carousel design component (`src/design/components/Carousel.svelte`) already handles this pattern via the Svelte island implementation.

---

### Section 6: Final CTA (Light Background)

**Visual Description:**
- White background
- Centered headline "Ready to take control of your money?"
- Subheadline
- Single CTA button centered

**Visual Builder Mapping:**

```
Section (DefaultSection)
├── displaySettings:
│   ├── gridWidth: "narrow"
│   ├── sectionColor: "base_100"
│   └── vSpacing: "xl"
│
└── Row (DefaultRow)
    ├── displaySettings:
    │   └── justifyContent: "center"
    │
    └── Column (12-span, text-center)
        └── CallToAction Component
            ├── Heading: "Ready to take control of your money?"
            ├── Body: "<p>Join 50 million+ people using Prism. Sign up in minutes.</p>"
            └── Links:
                └── { text: "Get started — it's free", href: "/account", style: "btn-dark" }
```

---

## Component Requirements Summary

Based on this design analysis, here are the required components and their status:

| Component | Architecture Status | Design Usage | Additional Properties Needed |
|-----------|---------------------|--------------|------------------------------|
| **Hero** | Defined | Hero section | `DisplayAs` variant for side-by-side layout, `Stats` array |
| **Card** | Defined | Features grid, info sections | Works as-is with `DisplayAs` variants |
| **Grid** | Defined | Features section | Works as-is |
| **Image** | Defined | Phone mockup, card visual, chart | Works as-is |
| **CallToAction** | Defined | Final CTA | Works as-is |
| **Carousel** | Defined | Testimonials | Need `TestimonialItem` support in Assets |
| **Text** | Defined | Not used directly | - |
| **Paragraph** | Defined | Not used directly | - |
| **Button** | Defined | Embedded in CTAs | Works as-is |
| **Collapse** | Defined | Not on homepage | - |
| **Divider** | Defined | Not on homepage | - |

---

## Display Settings Required

### Section Display Settings

| Setting | Choices | Used In Design |
|---------|---------|----------------|
| `gridWidth` | default, full, wide, narrow | All sections |
| `sectionColor` | base_100, base_200, base_300, primary, secondary, accent | Hero (white), Features (dark), Card (white), Crypto (gray), Testimonials (dark), CTA (white) |
| `vSpacing` | none, small, medium, large, xl, xxl | All sections |

### Row Display Settings

| Setting | Choices | Used In Design |
|---------|---------|----------------|
| `showAsRowFrom` | sm, md, lg, xl | Hero, Card section, Crypto |
| `contentSpacing` | none, small, medium, large, xl | All rows |
| `alignItems` | start, center, end, stretch | Hero (center), Card (center) |
| `justifyContent` | start, center, end, between | CTA (center) |

### Column Display Settings

| Setting | Choices | Used In Design |
|---------|---------|----------------|
| `gridSpan` | 1-12 | Various column widths |
| `showFrom` | sm, md, lg, xl | Responsive visibility |

---

## Implementation Checklist

### Phase 1: Content Type Setup
- [ ] Create/verify Hero.opti-type.json with DisplayAs property
- [ ] Create/verify Card.opti-type.json
- [ ] Create/verify Grid.opti-type.json
- [ ] Create/verify Carousel.opti-type.json
- [ ] Create/verify CallToAction.opti-type.json
- [ ] Create/verify Image.opti-type.json

### Phase 2: Style Definitions
- [ ] DefaultSection.opti-style.json with sectionColor choices
- [ ] DefaultRow.opti-style.json with alignment choices
- [ ] DefaultColumn.opti-style.json with span choices

### Phase 3: GraphQL Fragments
- [ ] hero.graphql with all properties
- [ ] card.graphql with DisplayAs
- [ ] grid.graphql with Items
- [ ] carousel.graphql with Assets
- [ ] callToAction.graphql
- [ ] image.graphql

### Phase 4: Component Implementation
- [ ] Hero.astro with layout variants
- [ ] Card.astro with all DisplayAs variants
- [ ] Grid.astro with responsive columns
- [ ] Carousel.astro wrapper for Carousel.svelte
- [ ] CallToAction.astro
- [ ] Image.astro

### Phase 5: CMS Content Creation
- [ ] Homepage experience in Visual Builder
- [ ] Hero section with content
- [ ] Features section with Grid + Cards
- [ ] Card section (bank card)
- [ ] Crypto section
- [ ] Testimonials section with Carousel
- [ ] Final CTA section

---

## Visual Reference

The current design at `http://localhost:4322` shows a modern fintech aesthetic with:

1. **Clean typography** - Large display headings, readable body text
2. **Strategic use of color** - Alternating light/dark sections for visual rhythm
3. **Compelling imagery** - Phone mockup, card visualization, charts
4. **Clear CTAs** - High-contrast buttons with hover effects
5. **Social proof** - Testimonial carousel with auto-play

This design effectively demonstrates Optimizely CMS capabilities while maintaining production-quality visual polish appropriate for enterprise demo scenarios.

---

**Document Version:** 1.0
**Last Updated:** 2025-12-11
**Author:** Winston (Architect) with Jonat
