---
name: cms-ready-components
description: Generate CMS-ready, componentized HTML/React output optimized for visual builders and backend integration. Use when building templates, sections, or components that will be integrated into a CMS (WordPress, Contentful, Sanity, Strapi, Builder.io, Webflow, etc.). Ensures clean separation of concerns, predictable prop interfaces, content-editable regions, and minimal refactoring for backend developers. Triggers on "CMS", "visual builder", "componentized", "template", "backend integration", or "content-editable".
---

# CMS-Ready Components

Generate componentized, CMS-friendly output that backend developers can integrate with minimal refactoring.

## Core Principles

### 1. Clean Component Boundaries
Every section/component should be:
- Self-contained (no external dependencies)
- Configurable via props/attributes
- Content-agnostic (works with any content)

### 2. Predictable Data Interfaces
- Clear prop types for all dynamic content
- Sensible defaults for optional fields
- Arrays for repeatable content (features, testimonials, etc.)

### 3. Content-First Structure
- All text content is editable
- Images have src, alt, and optional dimensions
- Links have href and optional target
- Repeatable items use array patterns

### 4. Minimal Coupling
- No hardcoded content
- Styles via utility classes (Tailwind) or scoped CSS
- No global state requirements
- Works in isolation

---

## Output Formats

### Format A: React Component (Recommended)
```tsx
// HeroSection.tsx
interface HeroSectionProps {
  // Content fields (what CMS editors will fill)
  badge?: string;
  headline: string;
  subheadline?: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  image?: {
    src: string;
    alt: string;
  };
  // Configuration fields (what developers control)
  layout?: 'centered' | 'split-left' | 'split-right';
  theme?: 'light' | 'dark';
}

export function HeroSection({
  badge,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  image,
  layout = 'centered',
  theme = 'light',
}: HeroSectionProps) {
  return (
    <section data-section="hero" data-theme={theme}>
      {/* Component implementation */}
    </section>
  );
}
```

### Format B: HTML with Data Attributes
```html
<!-- For static site generators or vanilla CMS -->
<section
  data-component="hero-section"
  data-layout="centered"
  data-theme="light"
>
  <div class="hero-content">
    <!-- Editable region -->
    <span data-field="badge" class="hero-badge">
      {{badge}}
    </span>
    <h1 data-field="headline" class="hero-headline">
      {{headline}}
    </h1>
    <p data-field="subheadline" class="hero-subheadline">
      {{subheadline}}
    </p>

    <!-- CTA Group -->
    <div data-field="ctas" class="hero-ctas">
      <a data-field="primary-cta" href="{{primaryCta.href}}" class="btn-primary">
        {{primaryCta.label}}
      </a>
      <a data-field="secondary-cta" href="{{secondaryCta.href}}" class="btn-secondary">
        {{secondaryCta.label}}
      </a>
    </div>
  </div>
</section>
```

### Format C: JSON Schema + Component
```json
{
  "name": "hero-section",
  "label": "Hero Section",
  "fields": [
    {
      "name": "badge",
      "label": "Badge Text",
      "type": "string",
      "required": false
    },
    {
      "name": "headline",
      "label": "Headline",
      "type": "string",
      "required": true
    },
    {
      "name": "subheadline",
      "label": "Subheadline",
      "type": "text",
      "required": false
    },
    {
      "name": "primaryCta",
      "label": "Primary Button",
      "type": "object",
      "fields": [
        { "name": "label", "type": "string", "required": true },
        { "name": "href", "type": "url", "required": true }
      ]
    },
    {
      "name": "layout",
      "label": "Layout",
      "type": "select",
      "options": ["centered", "split-left", "split-right"],
      "default": "centered"
    }
  ]
}
```

---

## Component Architecture

### Section vs Component

```
PAGE TEMPLATE
├── Header (Global Component)
├── Sections (CMS-Controlled Order)
│   ├── HeroSection
│   ├── LogoBarSection
│   ├── FeaturesGridSection
│   ├── TestimonialsSection
│   ├── PricingSection
│   ├── CtaSection
│   └── FaqSection
└── Footer (Global Component)

SECTION (e.g., FeaturesGridSection)
├── Section wrapper (spacing, background)
├── Section header (optional title, description)
└── Components
    ├── FeatureCard (repeated)
    ├── FeatureCard
    └── FeatureCard
```

### Section Template
```tsx
interface SectionProps {
  // Section-level config
  id?: string;
  className?: string;
  background?: 'white' | 'gray' | 'primary' | 'dark';
  spacing?: 'sm' | 'md' | 'lg';

  // Optional section header
  header?: {
    eyebrow?: string;
    title?: string;
    description?: string;
    alignment?: 'left' | 'center';
  };

  // Section-specific content
  // ... defined per section type
}

// Base section wrapper
function SectionWrapper({
  id,
  className,
  background = 'white',
  spacing = 'lg',
  children
}: SectionWrapperProps) {
  const backgrounds = {
    white: 'bg-white',
    gray: 'bg-neutral-50',
    primary: 'bg-primary-600 text-white',
    dark: 'bg-neutral-900 text-white',
  };

  const spacings = {
    sm: 'py-12 md:py-16',
    md: 'py-16 md:py-24',
    lg: 'py-20 md:py-32',
  };

  return (
    <section
      id={id}
      className={cn(backgrounds[background], spacings[spacing], className)}
      data-section={id}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
```

### Component Template
```tsx
interface FeatureCardProps {
  icon?: React.ReactNode | string; // Icon component or emoji/URL
  title: string;
  description: string;
  link?: {
    label: string;
    href: string;
  };
}

function FeatureCard({ icon, title, description, link }: FeatureCardProps) {
  return (
    <div data-component="feature-card" className="...">
      {icon && (
        <div data-field="icon" className="...">
          {typeof icon === 'string' ? <img src={icon} alt="" /> : icon}
        </div>
      )}
      <h3 data-field="title" className="...">{title}</h3>
      <p data-field="description" className="...">{description}</p>
      {link && (
        <a data-field="link" href={link.href} className="...">
          {link.label}
        </a>
      )}
    </div>
  );
}
```

---

## Repeatable Content Patterns

### Array-Based Repeaters
```tsx
// Features section with repeatable cards
interface FeaturesGridSectionProps {
  header?: SectionHeader;
  features: FeatureCardProps[]; // Array of feature items
  columns?: 2 | 3 | 4;
}

function FeaturesGridSection({ header, features, columns = 3 }: FeaturesGridSectionProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <SectionWrapper>
      {header && <SectionHeader {...header} />}
      <div
        data-field="features"
        data-repeater="feature-card"
        className={cn('grid gap-8', gridCols[columns])}
      >
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </SectionWrapper>
  );
}
```

### Min/Max Items
```tsx
interface TestimonialsSectionProps {
  testimonials: TestimonialProps[]; // min: 1, max: 6
}

// Document constraints in TypeScript or schema
/**
 * @minItems 1
 * @maxItems 6
 */
```

---

## CMS-Specific Patterns

### Contentful / Sanity / Strapi
```tsx
// Component receives data from CMS
interface Props {
  data: {
    fields: {
      headline: string;
      // ... CMS field structure
    };
  };
}

// Map CMS data to component props
function mapContentfulToProps(entry: ContentfulEntry): HeroSectionProps {
  return {
    headline: entry.fields.headline,
    subheadline: entry.fields.subheadline,
    primaryCta: {
      label: entry.fields.ctaLabel,
      href: entry.fields.ctaLink,
    },
    image: entry.fields.image ? {
      src: entry.fields.image.fields.file.url,
      alt: entry.fields.image.fields.description,
    } : undefined,
  };
}
```

### WordPress / PHP
```php
<!-- Component template -->
<section class="hero-section" data-section="hero">
  <div class="container">
    <?php if ($badge = get_field('badge')): ?>
      <span class="hero-badge"><?php echo esc_html($badge); ?></span>
    <?php endif; ?>

    <h1 class="hero-headline">
      <?php echo esc_html(get_field('headline')); ?>
    </h1>

    <?php if ($features = get_field('features')): ?>
      <div class="features-grid">
        <?php foreach ($features as $feature): ?>
          <?php get_template_part('components/feature-card', null, $feature); ?>
        <?php endforeach; ?>
      </div>
    <?php endif; ?>
  </div>
</section>
```

### Visual Builders (Builder.io, Webflow)
```tsx
// Register component with visual builder
Builder.registerComponent(HeroSection, {
  name: 'Hero Section',
  inputs: [
    { name: 'badge', type: 'string' },
    { name: 'headline', type: 'string', required: true },
    { name: 'subheadline', type: 'longText' },
    {
      name: 'layout',
      type: 'enum',
      enum: ['centered', 'split-left', 'split-right'],
      defaultValue: 'centered',
    },
    {
      name: 'primaryCta',
      type: 'object',
      subFields: [
        { name: 'label', type: 'string' },
        { name: 'href', type: 'url' },
      ],
    },
  ],
});
```

---

## File Organization

```
components/
├── sections/                    # Page sections (CMS blocks)
│   ├── HeroSection.tsx
│   ├── FeaturesGridSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── PricingSection.tsx
│   ├── CtaSection.tsx
│   ├── FaqSection.tsx
│   └── index.ts                 # Barrel export
├── ui/                          # Atomic components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   └── index.ts
├── layout/                      # Layout components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Container.tsx
│   └── SectionWrapper.tsx
└── types/                       # Shared types
    ├── sections.ts              # Section prop types
    └── cms.ts                   # CMS integration types
```

---

## Handoff Documentation

When delivering components, include:

### 1. Component Inventory
```markdown
## Sections Delivered

| Section | Props Interface | Repeatable Fields |
|---------|-----------------|-------------------|
| HeroSection | headline, subheadline, ctas, image | - |
| FeaturesGrid | header, features[] | features (2-6) |
| Testimonials | header, testimonials[] | testimonials (1-4) |
| Pricing | header, plans[] | plans (2-4) |
```

### 2. Props Reference
```markdown
## HeroSection Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| headline | string | Yes | - | Main heading (H1) |
| subheadline | string | No | - | Supporting text |
| badge | string | No | - | Small label above headline |
| primaryCta | { label, href } | Yes | - | Main call-to-action |
| secondaryCta | { label, href } | No | - | Secondary action |
| layout | enum | No | 'centered' | 'centered' | 'split-left' | 'split-right' |
```

### 3. CMS Field Mapping
```markdown
## CMS Configuration

### Hero Section Fields
- **Badge** (text, optional): Short label text
- **Headline** (text, required): Main heading, max 80 chars recommended
- **Subheadline** (textarea, optional): Supporting paragraph
- **Primary CTA** (group):
  - Label (text, required)
  - URL (url, required)
- **Layout** (select): centered, split-left, split-right
```

---

## Integration with Other Skills

This skill modifies output from other skills:

```
design-system-forge  → Creates tokens
         ↓
landing-page-craft   → Builds sections
         ↓
cms-ready-components → Restructures for CMS integration
         ↓
Output: Componentized, typed, documented sections
```

### Activation
```
"Make this CMS-ready"
"Output this as a reusable section"
"Structure this for visual builder integration"
"Add props interface for backend handoff"
```
