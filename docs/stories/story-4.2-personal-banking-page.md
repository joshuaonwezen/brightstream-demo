---
id: story-4.2
epic: 4
title: Personal Banking Page
status: draft
priority: high
points: 4
assignee: ''
tags: [page, personal-banking, content, demo]
created: 2025-12-11
---

# Story 4.2: Personal Banking Page

## User Story

As a **visitor**,
I want **a Personal Banking page showcasing products for individuals**,
So that **I can understand what banking services are available to me**.

## Requirements Covered

- **FR21**: Personal Banking page includes Hero, Products Grid, FAQ Accordion, CTA

## Acceptance Criteria

### AC 4.2.1: Page Renders

**Given** the Personal Banking URL (`/personal-banking`)
**When** a visitor loads the page
**Then** the page renders completely with all sections

### AC 4.2.2: Hero Section

**Given** the Personal Banking page
**When** it renders
**Then** the Hero section displays with:
  - Headline about personal banking services
  - Subheadline about helping individuals
  - Lifestyle/family imagery with warm tones
  - Height: medium

### AC 4.2.3: Products Grid

**Given** the Personal Banking page
**When** it renders
**Then** the Products grid displays with 4 cards:
  - Checking Accounts
  - Savings Accounts
  - Credit Cards
  - Personal Loans
**And** each card has heading, description, and "Learn More" link

### AC 4.2.4: Account Comparison

**Given** the Personal Banking page
**When** it renders
**Then** an account comparison section shows:
  - Feature comparison table or grid
  - Checkmarks for features per account type
  - Call-to-action for each account type

### AC 4.2.5: FAQ Accordion

**Given** the Personal Banking page
**When** it renders
**Then** an FAQ section displays with 6-8 questions
**And** questions are relevant to personal banking

### AC 4.2.6: FAQ Interaction

**Given** the FAQ accordion section
**When** a user clicks on a question
**Then** the answer expands with smooth animation
**And** other expanded answers collapse (single-expand mode)

### AC 4.2.7: CTA Section

**Given** the Personal Banking page
**When** it renders
**Then** a CTA section displays with:
  - Headline about scheduling a consultation
  - Primary gold CTA button

### AC 4.2.8: Mobile Responsive

**Given** a mobile device
**When** the page renders
**Then** all sections are fully responsive and usable

## Technical Notes

### CMS Content Structure

```yaml
Page: Personal Banking (Experience type)
├── Section 1: Hero
│   └── Row
│       └── Column (span: 12)
│           └── HeroComponent
│               - heading: "Banking That Puts You First"
│               - subHeading: "Personal solutions for every stage of life"
│               - backgroundImage: [family-lifestyle.jpg]
│               - height: medium
│               - textPlacement: left
│
├── Section 2: Products
│   └── Row
│       └── Column (span: 12)
│           └── TextComponent
│               - content: "Our Personal Banking Products"
│               - variant: heading-1
│               - align: center
│   └── Row
│       └── Column (span: 12)
│           └── GridComponent (4 columns)
│               └── CardComponent x4
│
├── Section 3: Comparison (Optional)
│   └── Row
│       └── Column (span: 12)
│           └── [Comparison content]
│
├── Section 4: FAQ
│   └── Row
│       └── Column (span: 12)
│           └── TextComponent
│               - content: "Frequently Asked Questions"
│               - variant: heading-1
│               - align: center
│   └── Row
│       └── Column (span: 12)
│           └── CollapseComponent
│               - items: [faq1, faq2, ...]
│               - allowMultiple: false
│
├── Section 5: CTA
│   └── Row
│       └── Column (span: 12)
│           └── CallToActionComponent
│               - heading: "Ready to Get Started?"
│               - body: "Schedule a consultation..."
│               - background: default
```

### Sample Content Data

**Products Cards:**

```json
[
  {
    "heading": "Checking Accounts",
    "body": "Free checking with no minimum balance. Earn rewards on everyday purchases.",
    "image": "/products/checking.jpg",
    "link": { "text": "Compare Options", "href": "#" }
  },
  {
    "heading": "Savings Accounts",
    "body": "High-yield savings to help your money grow. Competitive APY with no fees.",
    "image": "/products/savings.jpg",
    "link": { "text": "Start Saving", "href": "#" }
  },
  {
    "heading": "Credit Cards",
    "body": "Rewards cards with cashback, travel points, and low APR options.",
    "image": "/products/credit.jpg",
    "link": { "text": "Find Your Card", "href": "#" }
  },
  {
    "heading": "Personal Loans",
    "body": "Flexible loans for any purpose. Fixed rates and predictable payments.",
    "image": "/products/loans.jpg",
    "link": { "text": "Get a Quote", "href": "#" }
  }
]
```

**FAQ Items:**

```json
[
  {
    "title": "How do I open a checking account?",
    "content": "Opening a checking account is easy! You can apply online in just minutes. You'll need a valid ID, Social Security number, and a minimum opening deposit of $25."
  },
  {
    "title": "What are the current savings account rates?",
    "content": "Our high-yield savings accounts currently offer up to 4.50% APY. Rates may vary based on your account balance and are subject to change."
  },
  {
    "title": "How do I apply for a credit card?",
    "content": "Apply online and get an instant decision in most cases. We'll review your credit history and income to find the best card option for you."
  },
  {
    "title": "What documents do I need for a personal loan?",
    "content": "You'll need proof of income (pay stubs or tax returns), valid ID, proof of address, and bank statements from the last 2-3 months."
  },
  {
    "title": "Is online banking secure?",
    "content": "Absolutely. We use bank-grade encryption, multi-factor authentication, and 24/7 fraud monitoring to keep your accounts safe."
  },
  {
    "title": "How do I set up direct deposit?",
    "content": "Log into online banking, navigate to Account Services, and select Direct Deposit Setup. You'll receive a pre-filled form to give your employer."
  }
]
```

### Stock Images Needed

| Section | Image Type | Suggested Search |
|---------|------------|------------------|
| Hero | Lifestyle | "family planning finances", "young couple home" |
| Products | Abstract | "banking services", "financial products" |

## Tasks/Subtasks

### Task 1: Create Page Experience in CMS [AC 4.2.1]
- [ ] Create Personal Banking Experience in Optimizely CMS
- [ ] Set URL path to `/personal-banking`
- [ ] Configure SEO settings

### Task 2: Build Hero Section [AC 4.2.2]
- [ ] Create Section with HeroComponent
- [ ] Set heading: "Banking That Puts You First"
- [ ] Set subheading: "Personal solutions for every stage of life"
- [ ] Add lifestyle/family background image
- [ ] Set height: medium, textPlacement: left

### Task 3: Build Products Grid [AC 4.2.3]
- [ ] Create Section with heading TextComponent
- [ ] Add GridComponent (4 columns)
- [ ] Create Card 1: Checking Accounts
- [ ] Create Card 2: Savings Accounts
- [ ] Create Card 3: Credit Cards
- [ ] Create Card 4: Personal Loans
- [ ] Add "Learn More" links to each card

### Task 4: Build Comparison Section (Optional) [AC 4.2.4]
- [ ] Evaluate: Table or Grid approach
- [ ] Create comparison content if included
- [ ] Show feature checkmarks per account type

### Task 5: Build FAQ Section [AC 4.2.5, AC 4.2.6]
- [ ] Create Section with heading TextComponent
- [ ] Add CollapseComponent
- [ ] Set allowMultiple: false (single expand)
- [ ] Add FAQ: "How do I open a checking account?"
- [ ] Add FAQ: "What are the current savings rates?"
- [ ] Add FAQ: "How do I apply for a credit card?"
- [ ] Add FAQ: "What documents for personal loan?"
- [ ] Add FAQ: "Is online banking secure?"
- [ ] Add FAQ: "How to set up direct deposit?"

### Task 6: Build CTA Section [AC 4.2.7]
- [ ] Create Section with CallToActionComponent
- [ ] Set heading: "Ready to Get Started?"
- [ ] Set body: "Schedule a consultation..."
- [ ] Add primary CTA button
- [ ] Set background: default

### Task 7: Add Stock Images
- [ ] Source hero lifestyle image
- [ ] Source product card images
- [ ] Upload to CMS media library

### Task 8: Mobile Responsiveness [AC 4.2.8]
- [ ] Test on mobile viewport
- [ ] Test FAQ accordion on mobile
- [ ] Verify touch targets adequate

## Dev Notes

### Architecture Context
- Personal Banking targets individual consumers
- FAQ section showcases Collapse component
- Warm, lifestyle imagery for emotional appeal

### FAQ Best Practices
- Keep answers concise (2-3 sentences)
- Address common customer questions
- Include actionable next steps

### Content Tone
- Friendly, approachable
- Focus on benefits, not features
- Use "you" language

### Testing Approach
- Visual review of all sections
- Test FAQ expand/collapse
- Mobile responsiveness testing

## Dependencies

- **Blocked by**: Story 3.6 (Collapse/Accordion for FAQ), Story 2.4 (Page Router)
- **Blocks**: None
- **Can parallel with**: Stories 4.1, 4.3

## Definition of Done

- [ ] Page renders at `/personal-banking` URL
- [ ] Hero with lifestyle imagery and warm tones
- [ ] Products grid with 4 cards
- [ ] FAQ accordion with 6-8 questions
- [ ] FAQ single-expand mode works
- [ ] CTA section renders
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
