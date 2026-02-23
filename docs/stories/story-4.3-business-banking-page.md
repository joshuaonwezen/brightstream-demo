---
id: story-4.3
epic: 4
title: Business Banking Page
status: draft
priority: high
points: 3
assignee: ''
tags: [page, business-banking, content, demo]
created: 2025-12-11
---

# Story 4.3: Business Banking Page

## User Story

As a **business owner**,
I want **a Business Banking page showcasing services for companies**,
So that **I can understand what banking solutions are available for my business**.

## Requirements Covered

- **FR22**: Business Banking page includes Hero, Services Grid, Case Studies, Contact placeholder

## Acceptance Criteria

### AC 4.3.1: Page Renders

**Given** the Business Banking URL (`/business-banking`)
**When** a visitor loads the page
**Then** the page renders completely with all sections

### AC 4.3.2: Hero Section

**Given** the Business Banking page
**When** it renders
**Then** the Hero section displays with:
  - Professional headline about business solutions
  - Subheadline about supporting business growth
  - Professional/office imagery
  - Height: medium
  - Text placement: left or center

### AC 4.3.3: Services Grid

**Given** the Business Banking page
**When** it renders
**Then** the Services grid displays with 3 cards:
  - Business Accounts
  - Commercial Loans
  - Treasury Management
**And** each card has heading, description, and "Learn More" link

### AC 4.3.4: Case Studies Section

**Given** the Business Banking page
**When** it renders
**Then** Case studies section displays with 2-3 cards
**And** cards use horizontal layout (text-left or text-right)

### AC 4.3.5: Case Study Card Content

**Given** the case studies cards
**When** they render
**Then** each card shows:
  - Business name or industry
  - Challenge description
  - Solution summary
  - Key metric or result

### AC 4.3.6: Contact Section Placeholder

**Given** the Business Banking page
**When** it renders
**Then** a Contact section displays with:
  - Placeholder indicating "Contact form coming soon"
  - Or simple "Contact Us" button linking to email/phone

### AC 4.3.7: Mobile Responsive

**Given** a mobile device
**When** the page renders
**Then** all sections are fully responsive and usable

## Technical Notes

### CMS Content Structure

```yaml
Page: Business Banking (Experience type)
├── Section 1: Hero
│   └── Row
│       └── Column (span: 12)
│           └── HeroComponent
│               - heading: "Empowering Business Growth"
│               - subHeading: "Comprehensive solutions for every business size"
│               - backgroundImage: [business-office.jpg]
│               - height: medium
│               - textPlacement: left
│
├── Section 2: Services
│   └── Row
│       └── Column (span: 12)
│           └── TextComponent
│               - content: "Business Banking Solutions"
│               - variant: heading-1
│               - align: center
│   └── Row
│       └── Column (span: 12)
│           └── GridComponent (3 columns)
│               └── CardComponent x3
│
├── Section 3: Case Studies
│   └── Row
│       └── Column (span: 12)
│           └── TextComponent
│               - content: "Success Stories"
│               - variant: heading-1
│               - align: center
│   └── Row
│       └── Column (span: 12)
│           └── GridComponent (2 columns)
│               └── CardComponent x2 (text-left layout)
│
├── Section 4: Contact Placeholder
│   └── Row
│       └── Column (span: 12)
│           └── CallToActionComponent
│               - heading: "Ready to Grow Your Business?"
│               - body: "Our business banking specialists are here to help."
│               - buttons: [Schedule a Consultation, Call Us]
```

### Sample Content Data

**Services Cards:**

```json
[
  {
    "heading": "Business Accounts",
    "body": "Checking and savings accounts designed for businesses of all sizes. Manage cash flow with ease.",
    "image": "/business/accounts.jpg",
    "link": { "text": "View Accounts", "href": "#" }
  },
  {
    "heading": "Commercial Loans",
    "body": "Financing solutions for equipment, expansion, and working capital. Competitive rates available.",
    "image": "/business/loans.jpg",
    "link": { "text": "Explore Options", "href": "#" }
  },
  {
    "heading": "Treasury Management",
    "body": "Optimize your cash management with payables, receivables, and liquidity solutions.",
    "image": "/business/treasury.jpg",
    "link": { "text": "Learn More", "href": "#" }
  }
]
```

**Case Studies:**

```json
[
  {
    "heading": "Tech Startup Scales with Mosaic",
    "subHeading": "CloudTech Solutions",
    "body": "When CloudTech needed flexible financing to expand their team, Mosaic Bank provided a $500K line of credit with terms that matched their growth trajectory.",
    "image": "/cases/tech-startup.jpg",
    "layout": "text-left",
    "link": { "text": "Read Full Story", "href": "#" }
  },
  {
    "heading": "Family Restaurant Chain Expansion",
    "subHeading": "Maria's Kitchen",
    "body": "Maria's Kitchen grew from 2 to 8 locations with our commercial real estate loans and treasury management services.",
    "image": "/cases/restaurant.jpg",
    "layout": "text-right",
    "link": { "text": "Read Full Story", "href": "#" }
  }
]
```

### Stock Images Needed

| Section | Image Type | Suggested Search |
|---------|------------|------------------|
| Hero | Professional | "business team meeting", "corporate office modern" |
| Services | Abstract | "business banking", "commercial finance" |
| Case Studies | Industry | "tech startup office", "restaurant business" |

## Tasks/Subtasks

### Task 1: Create Page Experience in CMS [AC 4.3.1]
- [ ] Create Business Banking Experience in Optimizely CMS
- [ ] Set URL path to `/business-banking`
- [ ] Configure SEO settings

### Task 2: Build Hero Section [AC 4.3.2]
- [ ] Create Section with HeroComponent
- [ ] Set heading: "Empowering Business Growth"
- [ ] Set subheading: "Comprehensive solutions for every business size"
- [ ] Add professional/office background image
- [ ] Set height: medium, textPlacement: left

### Task 3: Build Services Grid [AC 4.3.3]
- [ ] Create Section with heading TextComponent
- [ ] Add GridComponent (3 columns)
- [ ] Create Card 1: Business Accounts
- [ ] Create Card 2: Commercial Loans
- [ ] Create Card 3: Treasury Management
- [ ] Add "Learn More" links to each card

### Task 4: Build Case Studies Section [AC 4.3.4, AC 4.3.5]
- [ ] Create Section with heading TextComponent: "Success Stories"
- [ ] Add GridComponent (2 columns)
- [ ] Create Card 1: Tech Startup (text-left layout)
  - [ ] Business: "CloudTech Solutions"
  - [ ] Challenge/Solution: financing for team expansion
  - [ ] Result: $500K line of credit
- [ ] Create Card 2: Restaurant Chain (text-right layout)
  - [ ] Business: "Maria's Kitchen"
  - [ ] Challenge/Solution: expansion financing
  - [ ] Result: 2 to 8 locations

### Task 5: Build Contact Section [AC 4.3.6]
- [ ] Create Section with CallToActionComponent
- [ ] Set heading: "Ready to Grow Your Business?"
- [ ] Set body: "Our business banking specialists are here to help."
- [ ] Add CTA: "Schedule a Consultation"
- [ ] Add secondary CTA: "Call Us" (or phone number)

### Task 6: Add Stock Images
- [ ] Source hero professional/office image
- [ ] Source service card images
- [ ] Source case study industry images
- [ ] Upload to CMS media library

### Task 7: Mobile Responsiveness [AC 4.3.7]
- [ ] Test on mobile viewport
- [ ] Test horizontal cards collapse to vertical
- [ ] Verify all sections display correctly

## Dev Notes

### Architecture Context
- Business Banking targets B2B audience
- Case studies showcase Card component horizontal layouts
- Professional tone and imagery throughout

### Case Study Format
Each case study should include:
1. Business name/industry
2. Challenge they faced
3. Mosaic Bank solution
4. Quantifiable result/metric

### Content Tone
- Professional, authoritative
- Results-focused
- Emphasize partnership

### Testing Approach
- Visual review of all sections
- Test horizontal card layouts
- Mobile responsiveness testing

## Dependencies

- **Blocked by**: Epic 3 components (Hero, Card, Grid, CTA), Story 2.4 (Page Router)
- **Blocks**: None
- **Can parallel with**: Stories 4.1, 4.2

## Definition of Done

- [ ] Page renders at `/business-banking` URL
- [ ] Hero with professional/office imagery
- [ ] Services grid with 3 cards
- [ ] Case studies section with 2-3 horizontal cards
- [ ] Case study cards show business name, challenge, solution, metric
- [ ] Contact section with placeholder or simple CTA
- [ ] All content editable via CMS
- [ ] Mobile responsive on all breakpoints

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
