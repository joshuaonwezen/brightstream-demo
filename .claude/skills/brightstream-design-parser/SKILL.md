---
name: brightstream-design-parser
description: Parse Brightstream HTML templates and extract design patterns for Visual Builder. Use when (1) analyzing HTML templates for component extraction, (2) mapping CSS to Tailwind classes, (3) extracting content for CMS, (4) creating component specifications from HTML, (5) implementing Brightstream design patterns.
---

# Brightstream Design Parser

Parse static HTML templates from the Brightstream Bank design system and extract structured design patterns, content, and styling for implementation in Optimizely Visual Builder with Astro/Tailwind.

## Source Files Location

Design assets located at: `design/Brightstream-bank/` (relative to project root)

| File | Page | Key Sections |
|------|------|--------------|
| `index.html` | Homepage | Hero (parallax), Features (6 cards), Image Banner, Products, Trust, Stats, CTA |
| `personal.html` | Personal Banking | Hero, Products Grid, Comparison Table, Features, CTA |
| `business.html` | Business Banking | Hero, Services Grid, Feature Items, CTA |
| `wealth.html` | Wealth Management | Hero, Services, Trust, Stats, CTA |
| `about.html` | About Us | Hero, Story, Values, Stats, Timeline, CTA |
| `articles.html` | Articles | Hero, Article Grid, Newsletter CTA |

## ⚠️ CRITICAL: Design Verification Requirements

**ALWAYS verify these elements match the source HTML:**
1. **Count items exactly** - If design has 6 cards, implement 6 cards
2. **Copy text verbatim** - Do not paraphrase headings or descriptions
3. **Use exact CSS values** - Copy grid, gap, padding values directly
4. **Match icon SVG paths** - Use the exact SVG paths from design HTML

**Common mistakes to avoid:**
- Implementing 4 items when design shows 6
- Using different grid layout (e.g., `grid-cols-4` vs `repeat(auto-fit, minmax(320px, 1fr))`)
- Approximating CSS values instead of using exact pixels/rems

## When to Use This Skill

**ALWAYS use this skill when:**
- Converting Brightstream HTML sections to CMS components
- Extracting design tokens (colors, fonts, spacing) from templates
- Mapping section patterns to Visual Builder compositions
- Extracting content (text, images, CTAs) for CMS population
- Understanding animation/interaction patterns
- Implementing new components based on Brightstream designs

## Design System Overview

### Color Palette

```css
:root {
    --midnight: #0a1628;    /* Primary dark - nav, footer, dark sections */
    --navy: #1a2942;        /* Secondary dark - feature backgrounds */
    --sage: #8b9d83;        /* Accent - labels, subtle highlights */
    --cream: #f8f6f1;       /* Light background - alternate sections */
    --gold: #d4af37;        /* Primary accent - CTAs, highlights, stats */
    --warm-white: #fefdfb;  /* Base background */
    --slate: #64748b;       /* Body text, descriptions */
    --deep-teal: #0d4d56;   /* Gradient accent */
}
```

### Typography

| Element | Font | Weight | Size (clamp) |
|---------|------|--------|--------------|
| Display (Hero) | Playfair Display | 700 | 3rem - 6vw - 5rem |
| Section Title | Playfair Display | 700 | 2.5rem - 4vw - 3.5rem |
| Card Title | Playfair Display | 600 | 1.8rem |
| Section Label | Jost | 500 | 0.9rem (uppercase, letter-spacing: 3px) |
| Body | Jost | 300 | 1.1rem - 1.15rem |
| Nav | Jost | 400 | 0.95rem |

**Font Imports:**
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
```

### Spacing & Layout

| Token | Value | Usage |
|-------|-------|-------|
| Section Padding | 6rem 5% | Standard section vertical/horizontal |
| Max Width | 1400px | Content container |
| Card Padding | 3rem | Feature/product cards |
| Grid Gap | 3rem | Card grids |
| Border Radius | 25px | Cards, images |
| Nav Height | ~94px | Fixed header with margin-top on hero |

## Section Patterns

### 1. Hero Section

**HTML Pattern:**
```html
<section class="hero">
    <div class="hero-background"></div>
    <div class="hero-content">
        <h1>Headline</h1>
        <p class="hero-subtitle">Subheadline</p>
        <div class="cta-buttons">
            <a href="#" class="btn-primary">Primary CTA</a>
            <a href="#" class="btn-secondary">Secondary CTA</a>
        </div>
    </div>
    <div class="scroll-indicator">...</div>
</section>
```

**Key Styles:**
- Height: 100vh (full) or 60vh (medium)
- Background: Parallax image with gradient overlay
- Overlay: `linear-gradient(135deg, rgba(10, 22, 40, 0.7), rgba(13, 77, 86, 0.5))`
- Animation: Background zoom on load, scroll indicator bounce

**CMS Mapping:** Hero component with display settings for height, overlay tint

### 2. Feature Card Grid

**HTML Pattern:**
```html
<section class="features-section">
    <div class="section-intro">
        <div class="section-label">LABEL</div>
        <h2 class="section-title">Title</h2>
        <p class="section-description">Description</p>
    </div>
    <div class="features-grid">
        <div class="feature-card">
            <div class="feature-icon"><svg>...</svg></div>
            <h3>Feature Title</h3>
            <p>Feature description...</p>
        </div>
        <!-- More cards -->
    </div>
</section>
```

**Key Styles:**
- Grid: `repeat(auto-fit, minmax(320px, 1fr))`
- Card: cream background, 25px radius, gold top-border on hover
- Icon: 70px square, gradient background (midnight → deep-teal)

**CMS Mapping:** Section → Row → Column → Card (icon variant)

### 3. Product Showcase

**HTML Pattern:**
```html
<div class="product-card">
    <div class="product-image" style="background-image: url(...)"></div>
    <div class="product-content">
        <h3>Product Name</h3>
        <p>Description</p>
        <ul class="product-features">
            <li>Feature 1</li>
            <li>Feature 2</li>
        </ul>
        <a href="#" class="product-cta">Learn More →</a>
    </div>
</div>
```

**CMS Mapping:** Card component with product layout variant

### 4. Stats Section

**HTML Pattern:**
```html
<section class="stats-section"> <!-- Dark background -->
    <div class="stats-grid">
        <div class="stat-item">
            <span class="stat-number">$45B+</span>
            <span class="stat-label">Assets Managed</span>
        </div>
        <!-- More stats -->
    </div>
</section>
```

**Key Styles:**
- Background: midnight (#0a1628)
- Numbers: Playfair Display, 4rem, gold color
- Labels: uppercase, letter-spacing, cream color

**CMS Mapping:** Stats component with dark variant

### 5. Trust Section (Two-Column)

**HTML Pattern:**
```html
<section class="trust-section">
    <div class="trust-grid">
        <div class="trust-image"></div>
        <div class="trust-content">
            <div class="section-label">LABEL</div>
            <h2>Title</h2>
            <p>Description</p>
            <div class="trust-stats">
                <div class="trust-stat">
                    <span class="stat-number">98%</span>
                    <span class="stat-label">Satisfaction</span>
                </div>
            </div>
        </div>
    </div>
</section>
```

**CMS Mapping:** NEW TrustSection component

### 6. Image Banner (Parallax)

**HTML Pattern:**
```html
<section class="image-banner">
    <div class="banner-content">
        <h2>Title</h2>
        <p>Description</p>
    </div>
</section>
```

**Key Styles:**
- Fixed background attachment (parallax)
- Height: 400px
- Gradient overlay

**CMS Mapping:** NEW ImageBanner component or Hero banner variant

### 7. CTA Section

**HTML Pattern:**
```html
<section class="cta-section">
    <div class="cta-background">
        <div class="cta-circle cta-circle-1"></div>
        <div class="cta-circle cta-circle-2"></div>
    </div>
    <div class="cta-content">
        <h2>Title</h2>
        <p>Description</p>
        <a href="#" class="btn-primary">CTA Text</a>
    </div>
</section>
```

**Key Styles:**
- Background: `linear-gradient(135deg, #0a1628 0%, #0d4d56 100%)`
- Decorative circles: Radial gradients with gold/sage
- Text: centered, white

**CMS Mapping:** CallToAction with gradient background variant

### 8. Timeline (About Page)

**HTML Pattern:**
```html
<div class="timeline-item">
    <div class="timeline-year">1994</div>
    <div class="timeline-content">
        <h3>Title</h3>
        <p>Description</p>
    </div>
</div>
```

**Key Styles:**
- Grid: 150px (year) + 1fr (content)
- Vertical line connecting items
- Year: Playfair, 3rem, gold

**CMS Mapping:** NEW Timeline component

### 9. Comparison Table

**HTML Pattern:**
```html
<section class="comparison-section">
    <table class="comparison-table">
        <thead>
            <tr><th>Feature</th><th>Basic</th><th>Premium</th></tr>
        </thead>
        <tbody>
            <tr><td>Feature Name</td><td>✓</td><td>✓</td></tr>
        </tbody>
    </table>
</section>
```

**CMS Mapping:** NEW ComparisonTable component

## Button Styles

| Style | Background | Text | Border |
|-------|------------|------|--------|
| `.btn-primary` | gold (#d4af37) | midnight | none |
| `.btn-secondary` | transparent | white | white 2px |
| `.nav-cta` | gold | midnight | none, 30px radius |

**Hover Effects:**
- Transform: `translateY(-2px)` or `translateY(-3px)`
- Box-shadow: `0 10px 40px rgba(212, 175, 55, 0.3)`

## Animation Patterns

### Hero Background Zoom
```css
@keyframes slowZoom {
    from { transform: scale(1); }
    to { transform: scale(1.1); }
}
.hero-background { animation: slowZoom 20s ease-out forwards; }
```

### Scroll Indicator
```css
@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(10px); }
}
```

### Card Hover
```css
.card:hover {
    transform: translateY(-10px);
    box-shadow: 0 30px 60px rgba(10, 22, 40, 0.1);
}
```

## Workflow: Converting a Page

1. **Read the HTML file** from `C:\Projects\Client-Optimizely\Brightstream-bank\`
2. **Identify sections** by class names (hero, features-section, stats-section, etc.)
3. **Map to CMS components** using the table above
4. **Extract content** (headings, body text, image URLs, CTAs)
5. **Identify display settings** needed (colors, layouts, variants)
6. **Generate Visual Builder structure** (Section → Row → Column → Component)

## Content Reference

See `references/content-extraction.md` for full page-by-page content ready for CMS.

## Related Skills

- **cms-component-builder**: Create new CMS components
- **visual-builder-compositions**: Understand Section/Row/Column hierarchy
- **content-api-manager**: Update CMS content after implementation
- **cms-design-matcher**: Verify implementation matches design
