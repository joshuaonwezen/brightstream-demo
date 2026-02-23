---
id: story-4.4
epic: 4
title: About Us Page
status: draft
priority: medium
points: 3
assignee: ''
tags: [page, about, content, demo]
created: 2025-12-11
---

# Story 4.4: About Us Page

## User Story

As a **visitor**,
I want **an About Us page that builds trust in Mosaic Bank**,
So that **I can feel confident in the institution**.

## Requirements Covered

- **FR23**: About Us page includes Hero, History, Values Grid, Leadership, Branch finder placeholder

## Acceptance Criteria

### AC 4.4.1: Page Renders

**Given** the About Us URL (`/about`)
**When** a visitor loads the page
**Then** the page renders completely with all sections

### AC 4.4.2: Hero Section

**Given** the About Us page
**When** it renders
**Then** the Hero section displays with:
  - Headline about Mosaic Bank's story
  - Team/office imagery
  - Height: small
  - Professional, trustworthy tone

### AC 4.4.3: Company History Section

**Given** the About Us page
**When** it renders
**Then** a history or milestones section shows:
  - Founded date and origin story
  - Key milestones or timeline
  - Growth and achievement highlights

### AC 4.4.4: Values Grid

**Given** the About Us page
**When** it renders
**Then** the Values grid displays with 4 cards:
  - Trust
  - Innovation
  - Community
  - Excellence
**And** each value has an icon, heading, and description

### AC 4.4.5: Leadership Section

**Given** the About Us page
**When** it renders
**Then** a Leadership section displays with 4-6 team cards
**And** each card shows professional headshot, name, and title

### AC 4.4.6: Leadership Card Layout

**Given** the leadership section
**When** it renders
**Then** cards are arranged in a 4-column grid on desktop
**And** cards stack on mobile

### AC 4.4.7: Branch Finder Placeholder

**Given** the About Us page
**When** it renders
**Then** a Branch finder section displays with:
  - Placeholder text: "Find a Branch Near You"
  - Message indicating "Branch Finder coming soon"
  - Or simple "Contact Us" alternative

### AC 4.4.8: Mobile Responsive

**Given** a mobile device
**When** the page renders
**Then** all sections are fully responsive and usable

## Technical Notes

### CMS Content Structure

```yaml
Page: About Us (Experience type)
├── Section 1: Hero
│   └── Row
│       └── Column (span: 12)
│           └── HeroComponent
│               - heading: "Our Story"
│               - subHeading: "Building trust since 1974"
│               - backgroundImage: [team-office.jpg]
│               - height: small
│               - textPlacement: center
│
├── Section 2: History
│   └── Row
│       └── Column (span: 12)
│           └── TextComponent
│               - content: "50 Years of Building Futures"
│               - variant: heading-1
│               - align: center
│   └── Row
│       └── Column (span: 12)
│           └── ParagraphComponent
│               - html: [Company history content]
│
├── Section 3: Values
│   └── Row
│       └── Column (span: 12)
│           └── TextComponent
│               - content: "Our Core Values"
│               - variant: heading-1
│               - align: center
│   └── Row
│       └── Column (span: 12)
│           └── GridComponent (4 columns)
│               └── CardComponent x4
│
├── Section 4: Leadership
│   └── Row
│       └── Column (span: 12)
│           └── TextComponent
│               - content: "Leadership Team"
│               - variant: heading-1
│               - align: center
│   └── Row
│       └── Column (span: 12)
│           └── GridComponent (4 columns)
│               └── CardComponent x4-6 (text-below, image focus)
│
├── Section 5: Branch Finder Placeholder
│   └── Row
│       └── Column (span: 12)
│           └── CallToActionComponent
│               - heading: "Find a Branch Near You"
│               - body: "Branch finder coming soon. Contact us for assistance."
│               - background: default
│               - buttons: [Contact Us]
```

### Sample Content Data

**Values Cards:**

```json
[
  {
    "heading": "Trust",
    "body": "We build lasting relationships through transparency, integrity, and unwavering commitment to our customers.",
    "icon": "shield-check"
  },
  {
    "heading": "Innovation",
    "body": "We embrace technology to deliver better banking experiences while staying true to personal service.",
    "icon": "lightbulb"
  },
  {
    "heading": "Community",
    "body": "We invest in the communities we serve through volunteering, grants, and local partnerships.",
    "icon": "users"
  },
  {
    "heading": "Excellence",
    "body": "We strive for excellence in everything we do, from customer service to financial solutions.",
    "icon": "star"
  }
]
```

**Leadership Team:**

```json
[
  {
    "heading": "Sarah Mitchell",
    "subHeading": "Chief Executive Officer",
    "image": "/team/ceo.jpg",
    "body": "25+ years in banking leadership"
  },
  {
    "heading": "David Park",
    "subHeading": "Chief Financial Officer",
    "image": "/team/cfo.jpg",
    "body": "Former Big Four audit partner"
  },
  {
    "heading": "Jennifer Adams",
    "subHeading": "Chief Technology Officer",
    "image": "/team/cto.jpg",
    "body": "Digital banking innovator"
  },
  {
    "heading": "Michael Thompson",
    "subHeading": "Chief Operations Officer",
    "image": "/team/coo.jpg",
    "body": "Operations excellence expert"
  }
]
```

**Company History:**

```html
<p>
  Mosaic Bank was founded in 1974 by a group of community leaders who believed
  banking should be personal, accessible, and built on trust. What started as
  a single branch in downtown has grown into a regional powerhouse serving
  over one million customers.
</p>
<p>
  Through economic ups and downs, we've remained committed to our founding
  principles: putting customers first, investing in our communities, and
  embracing innovation to serve you better.
</p>
```

### Stock Images Needed

| Section | Image Type | Suggested Search |
|---------|------------|------------------|
| Hero | Office/Team | "diverse team office", "modern bank interior" |
| Leadership | Portraits | "professional headshot", "business portrait" |
| Values | Icons | Use Lucide icons (shield-check, lightbulb, users, star) |

### Leadership Photos Alternative

For initial development, use randomuser.me to generate placeholder photos:

```javascript
// Generate professional-looking placeholder photos
const leaderPhotos = [
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg',
  'https://randomuser.me/api/portraits/men/75.jpg',
];
```

## Dependencies

- **Blocked by**: Epic 3 components (Hero, Card, Grid, Text, Paragraph, CTA)
- **Blocks**: None
- **Can parallel with**: Stories 4.1, 4.2, 4.3

## Definition of Done

- [ ] Page renders at `/about` URL
- [ ] Hero with team/office imagery (small height)
- [ ] Company history/milestones section
- [ ] Values grid with 4 cards
- [ ] Leadership section with 4-6 team member cards
- [ ] Leadership 4-column grid on desktop
- [ ] Branch finder placeholder section
- [ ] All content editable via CMS
- [ ] Mobile responsive on all breakpoints
