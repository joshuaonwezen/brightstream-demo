---
id: story-4.1
epic: 4
title: Homepage Content Structure
status: draft
priority: critical
points: 8
assignee: ''
tags: [page, homepage, content, demo, visual-builder]
created: 2025-12-11
---

# Story 4.1: Homepage Content Structure

## User Story

As a **pre-sales engineer**,
I want **a complete homepage with hero, features, testimonials, and CTA**,
So that **I can demonstrate the full Visual Builder experience**.

## Requirements Covered

- **FR20**: Homepage includes Hero, Features Grid, Trust Stats, Testimonials Carousel, CTA
- **NFR1**: Visual Impact - impressive first impression
- **ADR-003**: Visual Builder Composition Hierarchy

## CMS Component Mapping

This story specifies exactly which CMS components are used and which properties are edited.

### Components Used

| Section | Component | CMS Type | Properties Used |
|---------|-----------|----------|-----------------|
| Hero | Hero | `Hero` | `Heading`, `SubHeading`, `Body`, `Image`, `Links` |
| Features Title | Text | `Text` | `Text` |
| Features Grid | Grid | `Grid` | `RichText`, `Items` |
| Features Cards | Card (x4) | `Card` | `Heading`, `SubHeading`, `Body`, `Asset`, `Links`, `DisplayAs` |
| Trust Stats | Text (x4) | `Text` | `Text` |
| Testimonials | Carousel | `Carousel` | `Heading`, `Items` |
| Testimonial Items | Testimonial (x3) | `Testimonial` | `Quote`, `AuthorName`, `AuthorRole`, `AuthorImage` |
| Final CTA | CallToAction | `CallToAction` | `Heading`, `Body`, `Links` |

## Acceptance Criteria

### AC 4.1.1: Experience Created

**Given** the Optimizely CMS
**When** the homepage Experience is created
**Then** a `BlankExperience` is created with URL path `/`
**And** SEO settings are configured (MetaTitle, MetaDescription)
**And** the composition hierarchy is: Experience → Section → Row → Column → Component

### AC 4.1.2: Hero Section

**Given** the homepage Experience
**When** Section 1 (Hero) is created
**Then** a Hero component is placed with:

| Property | Value |
|----------|-------|
| `Heading` | "Building Your Financial Future, Piece by Piece" |
| `SubHeading` | "Trusted banking solutions for individuals and businesses" |
| `Body` | Rich text with additional value proposition |
| `Image` | Hero background image (financial/family lifestyle) |
| `Links[0]` | text: "Get Started", url: "/personal-banking", target: "_self" |
| `Links[1]` | text: "Learn More", url: "/about", target: "_self" |

**And** display settings are:

| Setting | Value |
|---------|-------|
| `height` | `large` (90vh) |
| `textPlacement` | `center` |
| `overlayTint` | `50` |

### AC 4.1.3: Features Section

**Given** the homepage Experience
**When** Section 2 (Features) is created
**Then** the section contains:

**Row 1: Section Title**
- Column (span: 12) containing Text component

| Property | Value |
|----------|-------|
| `Text` | "Why Choose Mosaic Bank" |

**Row 2: Feature Cards**
- Column (span: 12) containing Grid component

| Grid Property | Value |
|---------------|-------|
| `RichText` | (empty or null) |
| `Items` | Array of 4 Card components |

**Card 1: Savings & Checking**

| Property | Value |
|----------|-------|
| `Heading` | "Savings & Checking" |
| `SubHeading` | (optional) |
| `Body` | "Flexible accounts with competitive rates and no hidden fees." |
| `Asset` | Icon or image for accounts |
| `Links[0]` | text: "Learn More", url: "/personal-banking" |
| `DisplayAs` | `textBelowCard` |

**Card 2: Loans & Credit**

| Property | Value |
|----------|-------|
| `Heading` | "Loans & Credit" |
| `Body` | "Personal loans, mortgages, and credit solutions tailored to you." |
| `Asset` | Icon or image for loans |
| `Links[0]` | text: "Explore Options", url: "/personal-banking" |
| `DisplayAs` | `textBelowCard` |

**Card 3: Investments**

| Property | Value |
|----------|-------|
| `Heading` | "Investments" |
| `Body` | "Grow your wealth with expert guidance and diverse portfolios." |
| `Asset` | Icon or image for investments |
| `Links[0]` | text: "Start Investing", url: "/personal-banking" |
| `DisplayAs` | `textBelowCard` |

**Card 4: Mobile Banking**

| Property | Value |
|----------|-------|
| `Heading` | "Mobile Banking" |
| `Body` | "Bank anywhere, anytime with our award-winning mobile app." |
| `Asset` | Icon or image for mobile |
| `Links[0]` | text: "Download App", url: "/personal-banking" |
| `DisplayAs` | `textBelowCard` |

### AC 4.1.4: Trust Stats Section

**Given** the homepage Experience
**When** Section 3 (Trust Stats) is created
**Then** the section has display settings:

| Setting | Value |
|---------|-------|
| `sectionColor` | `primary` (navy background) |
| `vSpacing` | `default` |

**And** contains Row with 4 Columns (span: 3 each), each containing Text:

| Column | `Text` Property Value |
|--------|----------------------|
| 1 | "50+ Years of Service" |
| 2 | "1M+ Happy Customers" |
| 3 | "$50B+ Assets Managed" |
| 4 | "200+ Branch Locations" |

### AC 4.1.5: Testimonials Section

**Given** the homepage Experience
**When** Section 4 (Testimonials) is created
**Then** the section contains a Carousel component with:

| Property | Value |
|----------|-------|
| `Heading` | "What Our Customers Say" |
| `Link` | (optional - null) |
| `Items` | Array of 3 Testimonial components |

**Testimonial 1:**

| Property | Value |
|----------|-------|
| `Quote` | "Mosaic Bank made buying our first home so easy. The mortgage team walked us through every step and found us a rate we didn't think was possible." |
| `AuthorName` | "Sarah & Michael Chen" |
| `AuthorRole` | "Homeowners since 2023" |
| `AuthorImage` | (testimonial photo 1) |

**Testimonial 2:**

| Property | Value |
|----------|-------|
| `Quote` | "The mobile app is incredible. I can manage my business accounts, transfer funds, and even deposit checks from anywhere. It's saved me hours every week." |
| `AuthorName` | "James Rodriguez" |
| `AuthorRole` | "Business Owner" |
| `AuthorImage` | (testimonial photo 2) |

**Testimonial 3:**

| Property | Value |
|----------|-------|
| `Quote` | "Their wealth management team helped me plan for retirement with confidence. I finally feel secure about my financial future." |
| `AuthorName` | "Patricia Williams" |
| `AuthorRole` | "Retired Teacher" |
| `AuthorImage` | (testimonial photo 3) |

**And** Carousel display settings:

| Setting | Value |
|---------|-------|
| `autoPlay` | `yes` |
| `showDots` | `yes` |
| `showArrows` | `yes` |

### AC 4.1.6: CTA Section

**Given** the homepage Experience
**When** Section 5 (CTA) is created
**Then** the section contains a CallToAction component with:

| Property | Value |
|----------|-------|
| `Heading` | "Open an Account Today" |
| `Body` | "Start your journey to financial freedom. Our team is ready to help you find the right accounts for your needs." |
| `Links[0]` | text: "Get Started", url: "/personal-banking", target: "_self" |

**And** display settings:

| Setting | Value |
|---------|-------|
| `backgroundColor` | `primary` (navy) |

### AC 4.1.7: Visual Builder Composition Structure

**Given** the homepage Experience
**When** viewed in Visual Builder
**Then** the composition structure is:

```
BlankExperience: Homepage
├── composition
    └── grids[0]: Section (Hero)
    │   ├── displaySettings: { gridWidth: "full", vSpacing: "none" }
    │   └── nodes[0]: Row
    │       └── nodes[0]: Column (span: 12)
    │           └── nodes[0]: Hero
    │               ├── displaySettings: { height: "large", textPlacement: "center", overlayTint: "50" }
    │               └── component data...
    │
    └── grids[1]: Section (Features)
    │   ├── displaySettings: { gridWidth: "default", vSpacing: "default" }
    │   └── nodes[0]: Row (Title)
    │   │   └── nodes[0]: Column (span: 12)
    │   │       └── nodes[0]: Text
    │   └── nodes[1]: Row (Cards)
    │       └── nodes[0]: Column (span: 12)
    │           └── nodes[0]: Grid
    │               └── Items: [Card, Card, Card, Card]
    │
    └── grids[2]: Section (Trust Stats)
    │   ├── displaySettings: { sectionColor: "primary", vSpacing: "default" }
    │   └── nodes[0]: Row
    │       ├── nodes[0]: Column (span: 3) → Text
    │       ├── nodes[1]: Column (span: 3) → Text
    │       ├── nodes[2]: Column (span: 3) → Text
    │       └── nodes[3]: Column (span: 3) → Text
    │
    └── grids[3]: Section (Testimonials)
    │   ├── displaySettings: { gridWidth: "default", vSpacing: "default" }
    │   └── nodes[0]: Row
    │       └── nodes[0]: Column (span: 12)
    │           └── nodes[0]: Carousel
    │
    └── grids[4]: Section (CTA)
        ├── displaySettings: { gridWidth: "full", vSpacing: "default" }
        └── nodes[0]: Row
            └── nodes[0]: Column (span: 12)
                └── nodes[0]: CallToAction
                    └── displaySettings: { backgroundColor: "primary" }
```

### AC 4.1.8: Performance

**Given** the homepage loads
**When** measuring performance
**Then** LCP < 2.5 seconds
**And** Hero image is optimized (WebP, compressed)
**And** Below-fold images use lazy loading

## Technical Notes

### Prerequisite Components

Before this story can be implemented, the following components must exist in CMS:

| Component | Content Type Key | Style Key |
|-----------|-----------------|-----------|
| Hero | `Hero` | `DefaultHero` |
| Card | `Card` | `DefaultCard` |
| Grid | `Grid` | `DefaultGrid` |
| Text | `Text` | `DefaultText` |
| Carousel | `Carousel` | `DefaultCarousel` |
| Testimonial | `Testimonial` | `DefaultTestimonial` |
| CallToAction | `CallToAction` | `DefaultCallToAction` |

### Content Type Property Reference

**Hero Properties:**
- `Heading` (string, localized) - Main headline
- `SubHeading` (string, localized) - Subtitle
- `Body` (html, localized) - Rich text content
- `Image` (contentReference) - Background image
- `Video` (contentReference) - Background video (optional)
- `Links` (array of link) - CTA buttons

**Card Properties:**
- `Heading` (string, localized) - Card title
- `SubHeading` (string, localized) - Card subtitle
- `Body` (html, localized) - Card content
- `DisplayAs` (enum) - Layout variant: `textBelowCard`, `textAboveCard`, `textOnLeft`, `textOnRight`, `hover`
- `Asset` (contentReference) - Card image
- `Links` (array of link) - Action links

**Grid Properties:**
- `RichText` (html, localized) - Header content
- `Items` (array of content) - Nested components (Cards)

**Text Properties:**
- `Text` (string, localized) - Plain text content

**Carousel Properties:**
- `Heading` (string, localized) - Section heading
- `Link` (link) - Optional heading link
- `Items` (array of content) - Nested components (Testimonial, Card, Image)

**Testimonial Properties:**
- `Quote` (html, localized) - The testimonial quote text
- `AuthorName` (string, localized) - Name of the person giving testimonial
- `AuthorRole` (string, localized) - Job title or role
- `AuthorImage` (contentReference) - Photo of the author

**CallToAction Properties:**
- `Heading` (string, localized) - CTA heading
- `Body` (html, localized) - CTA body text
- `Links` (array of link) - CTA buttons

### Image Requirements

| Image | Purpose | Dimensions | Format |
|-------|---------|------------|--------|
| hero-homepage.jpg | Hero background | 1920x1080 min | WebP, JPG |
| icon-accounts.svg | Features card | 64x64 | SVG |
| icon-loans.svg | Features card | 64x64 | SVG |
| icon-investments.svg | Features card | 64x64 | SVG |
| icon-mobile.svg | Features card | 64x64 | SVG |
| testimonial-1.jpg | Carousel | 200x200 | WebP, JPG |
| testimonial-2.jpg | Carousel | 200x200 | WebP, JPG |
| testimonial-3.jpg | Carousel | 200x200 | WebP, JPG |

## Tasks/Subtasks

### Task 1: Verify Component Availability
- [ ] Confirm Hero content type and style exist in CMS
- [ ] Confirm Card content type and style exist in CMS
- [ ] Confirm Grid content type and style exist in CMS
- [ ] Confirm Text content type and style exist in CMS
- [ ] Confirm Carousel content type and style exist in CMS
- [ ] Confirm CallToAction content type and style exist in CMS

### Task 2: Prepare Media Assets
- [ ] Source hero background image (financial/family lifestyle)
- [ ] Create or source 4 feature icons (SVG)
- [ ] Source 3 testimonial photos (or use randomuser.me)
- [ ] Upload all assets to CMS media library

### Task 3: Create Homepage Experience [AC 4.1.1]
- [ ] Create new BlankExperience in CMS
- [ ] Set URL path to `/`
- [ ] Configure SEO: MetaTitle = "Mosaic Bank - Building Your Financial Future"
- [ ] Configure SEO: MetaDescription = "Trusted banking solutions..."

### Task 4: Build Hero Section [AC 4.1.2]
- [ ] Add Section with gridWidth: full, vSpacing: none
- [ ] Add Row and Column (span: 12)
- [ ] Add Hero component
- [ ] Set Heading, SubHeading, Body as specified
- [ ] Set Image to hero background
- [ ] Add 2 Links (Get Started, Learn More)
- [ ] Set display settings: height=large, textPlacement=center, overlayTint=50

### Task 5: Build Features Section [AC 4.1.3]
- [ ] Add Section with default settings
- [ ] Add Row 1 with Column (span: 12) and Text component
- [ ] Set Text to "Why Choose Mosaic Bank"
- [ ] Add Row 2 with Column (span: 12) and Grid component
- [ ] Create Card 1 (Savings & Checking) with all properties
- [ ] Create Card 2 (Loans & Credit) with all properties
- [ ] Create Card 3 (Investments) with all properties
- [ ] Create Card 4 (Mobile Banking) with all properties
- [ ] Add all cards to Grid Items

### Task 6: Build Trust Stats Section [AC 4.1.4]
- [ ] Add Section with sectionColor: primary
- [ ] Add Row with 4 Columns (gridSpan: span3 each)
- [ ] Add Text component to Column 1: "50+ Years of Service"
- [ ] Add Text component to Column 2: "1M+ Happy Customers"
- [ ] Add Text component to Column 3: "$50B+ Assets Managed"
- [ ] Add Text component to Column 4: "200+ Branch Locations"

### Task 7: Build Testimonials Section [AC 4.1.5]
- [ ] Add Section with default settings
- [ ] Add Row and Column (span: 12)
- [ ] Add Carousel component
- [ ] Set Heading: "What Our Customers Say"
- [ ] Create Testimonial 1 component (Sarah & Michael Chen)
- [ ] Create Testimonial 2 component (James Rodriguez)
- [ ] Create Testimonial 3 component (Patricia Williams)
- [ ] Add all 3 Testimonial components to Carousel.Items
- [ ] Configure Carousel display settings: autoPlay=yes, showDots=yes, showArrows=yes

### Task 8: Build CTA Section [AC 4.1.6]
- [ ] Add Section with gridWidth: full
- [ ] Add Row and Column (span: 12)
- [ ] Add CallToAction component
- [ ] Set Heading: "Open an Account Today"
- [ ] Set Body text as specified
- [ ] Add Link: "Get Started" → /personal-banking
- [ ] Set display settings: backgroundColor=primary

### Task 9: Validation [AC 4.1.7, AC 4.1.8]
- [ ] Publish Experience and verify renders at `/`
- [ ] Run Lighthouse audit - verify LCP < 2.5s
- [ ] Test mobile responsiveness
- [ ] Test all CTA links work
- [ ] Edit content in CMS and verify changes reflect

## Dev Notes

### Architecture Context
- Homepage is a `BlankExperience` type in Optimizely CMS
- Uses Visual Builder composition hierarchy from ADR-003
- All component properties align with ADR-011 Content Type Definitions
- Display settings align with ADR-007 Style Definitions

### Content Editor Workflow
1. Open Visual Builder for Homepage
2. Click into any Section to edit
3. Select component to edit properties
4. Use "Display" tab to adjust presentation settings
5. Save and Publish to see changes

### Testing Approach
- Preview in CMS before publish
- Test all responsive breakpoints
- Verify all links navigate correctly
- Performance audit with Lighthouse

## Dependencies

- **Blocked by**:
  - Story 2.2 (Visual Builder Compositions)
  - Story 3.1 (Hero Component)
  - Story 3.2 (Card Component)
  - Story 3.3 (Grid Component)
  - Story 3.4 (CallToAction Component)
  - Story 3.5 (Carousel Component)
  - Story 3.9 (Text Component)
  - Story 3.11 (Testimonial Component)
- **Blocks**: None
- **Can parallel with**: Stories 4.2, 4.3, 4.4 (once components ready)

## Definition of Done

- [ ] Homepage Experience created in CMS with URL path `/`
- [ ] Hero section renders with correct properties and display settings
- [ ] Features section renders with 4 cards in grid
- [ ] Trust stats section renders with navy background and 4 columns
- [ ] Testimonials carousel renders with 3+ items
- [ ] CTA section renders with navy background
- [ ] All component properties match specification
- [ ] All display settings apply correctly
- [ ] All images uploaded and rendering
- [ ] All links functional
- [ ] Mobile responsive on all breakpoints
- [ ] LCP < 2.5 seconds
- [ ] Content editable via CMS Visual Builder

---

## Dev Agent Record

### Implementation Plan
<!-- Dev agent will document approach here -->

### Debug Log
<!-- Dev agent will log issues/solutions here -->

### Completion Notes
<!-- Dev agent will summarize implementation here -->

---

## File List
<!-- Files created/modified during implementation -->

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Updated story to specify exact CMS component properties and Visual Builder structure | Winston (Architect) |
| 2025-12-11 | Updated Testimonials section to use Testimonial components in Carousel.Items instead of link-based assets | Winston (Architect) |
