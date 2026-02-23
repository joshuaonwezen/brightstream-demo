# Brightstream Component Mapping

## HTML Patterns → CMS Components

Map Brightstream HTML section patterns to existing or new CMS components.

## Existing Components (Update Styling)

### Hero Component
**HTML Class:** `.hero`
**CMS Component:** `HeroComponent`
**Status:** UPDATE STYLING

**Brightstream Pattern:**
```html
<section class="hero">
    <div class="hero-background"></div>
    <div class="hero-content">
        <h1>Headline</h1>
        <p class="hero-subtitle">Subtitle</p>
        <div class="cta-buttons">
            <a class="btn-primary">Primary</a>
            <a class="btn-secondary">Secondary</a>
        </div>
    </div>
    <div class="scroll-indicator">...</div>
</section>
```

**Required Changes:**
- Add parallax background (CSS `background-attachment: fixed`)
- Add zoom animation on background
- Update overlay gradient (midnight/teal)
- Add scroll indicator animation
- Typography: Playfair Display headings
- Button styles: gold primary, outline secondary

**Display Settings to Add/Update:**
- `backgroundEffect`: `none`, `parallax`, `zoom`
- `overlayGradient`: `midnight_teal`, `midnight`, `teal`

---

### Card Component
**HTML Classes:** `.feature-card`, `.product-card`, `.value-card`, `.service-card`
**CMS Component:** `CardComponent`
**Status:** UPDATE STYLING + ADD VARIANTS

**Feature Card Pattern:**
```html
<div class="feature-card">
    <div class="feature-icon">
        <svg>...</svg>
    </div>
    <h3>Title</h3>
    <p>Description</p>
</div>
```

**Product Card Pattern:**
```html
<div class="product-card">
    <div class="product-image" style="background-image: url(...)"></div>
    <div class="product-content">
        <h3>Product Name</h3>
        <p>Description</p>
        <ul class="product-features">
            <li>Feature 1</li>
        </ul>
        <a class="product-cta">Learn More →</a>
    </div>
</div>
```

**Value Card Pattern (About page):**
```html
<div class="value-card">
    <div class="value-icon">I</div>
    <h3>Integrity</h3>
    <p>Description</p>
</div>
```

**Service Card Pattern (Business page):**
```html
<div class="service-card">
    <div class="service-icon"><svg>...</svg></div>
    <h3>Service Name</h3>
    <p>Description</p>
</div>
```

**Required Changes:**
- Add `variant` display setting: `feature`, `product`, `service`, `value`
- Update styling: cream bg, gold top-border hover, rounded 25px
- Add icon container styling (gradient square background)
- Typography: Playfair headings

**Display Settings to Add/Update:**
- `variant`: `feature`, `product`, `service`, `value`
- `iconStyle`: `gradient_square`, `circle`, `none`
- `hoverEffect`: `lift_border`, `lift`, `none`

---

### Stats Component
**HTML Class:** `.stats-section`, `.stat-item`
**CMS Component:** `StatsComponent`
**Status:** UPDATE STYLING

**Brightstream Pattern:**
```html
<section class="stats-section">
    <div class="stats-grid">
        <div class="stat-item">
            <span class="stat-number">$45B+</span>
            <span class="stat-label">Assets Managed</span>
        </div>
    </div>
</section>
```

**Required Changes:**
- Numbers: Playfair Display, 4rem, gold color
- Labels: uppercase, letter-spacing, cream color
- Background: midnight (dark variant)
- Grid: auto-fit, minmax(250px, 1fr)

**Display Settings to Update:**
- `theme`: `dark` (midnight bg, gold numbers), `light` (cream numbers)

---

### CallToAction Component
**HTML Class:** `.cta-section`
**CMS Component:** `CallToActionComponent`
**Status:** UPDATE STYLING

**Brightstream Pattern:**
```html
<section class="cta-section">
    <div class="cta-background">
        <div class="cta-circle cta-circle-1"></div>
        <div class="cta-circle cta-circle-2"></div>
    </div>
    <div class="cta-content">
        <h2>Title</h2>
        <p>Description</p>
        <a class="btn-primary">CTA Text</a>
    </div>
</section>
```

**Required Changes:**
- Background: gradient (midnight → deep-teal)
- Add decorative circles (radial gradients)
- Center alignment
- Typography: Playfair title, Jost description

**Display Settings to Update:**
- `background`: `gradient_teal`, `midnight`, `cream`
- `decorativeCircles`: `true`, `false`

---

### Button/ButtonGroup Components
**HTML Classes:** `.btn-primary`, `.btn-secondary`, `.nav-cta`
**CMS Components:** `ButtonComponent`, `ButtonGroupComponent`
**Status:** UPDATE STYLING

**Brightstream Patterns:**
```css
.btn-primary {
    background: var(--gold);
    color: var(--midnight);
    padding: 1rem 2.5rem;
    border-radius: 50px;
    font-weight: 500;
}

.btn-secondary {
    background: transparent;
    color: white;
    border: 2px solid rgba(255,255,255,0.3);
    border-radius: 50px;
}
```

**Required Changes:**
- Primary: gold background, midnight text
- Secondary: transparent, white border
- Pill shape: 50px border-radius
- Hover: translateY(-3px), gold shadow

**Display Settings to Update:**
- `style`: `gold`, `outline_white`, `outline_dark`, `midnight`

---

### Text/Paragraph Components
**HTML Classes:** `.section-label`, `.section-title`, `.section-description`
**CMS Components:** `TextComponent`, `ParagraphComponent`
**Status:** UPDATE STYLING

**Required Changes:**
- Add variant for section-label style
- Update typography classes

**Display Settings to Update:**
- `variant`: `sectionLabel`, `sectionTitle`, `sectionDescription`

---

## New Components (Create)

### ImageBanner Component
**HTML Class:** `.image-banner`
**CMS Component:** `ImageBannerComponent` (NEW)
**Status:** CREATE NEW

**Brightstream Pattern:**
```html
<section class="image-banner">
    <div class="banner-content">
        <h2>Title</h2>
        <p>Description</p>
    </div>
</section>
```

**Properties:**
- `Heading` (string)
- `SubHeading` (string)
- `BackgroundImage` (contentReference → _image)

**Display Settings:**
- `height`: `small` (300px), `medium` (400px), `large` (500px)
- `overlayOpacity`: `light`, `medium`, `dark`
- `parallax`: `true`, `false`

---

### TrustSection Component
**HTML Class:** `.trust-section`
**CMS Component:** `TrustSectionComponent` (NEW)
**Status:** CREATE NEW

**Brightstream Pattern:**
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

**Properties:**
- `Label` (string)
- `Heading` (string)
- `Description` (richText)
- `Image` (contentReference → _image)
- `Stat1Value`, `Stat1Label` (strings)
- `Stat2Value`, `Stat2Label` (strings)

**Display Settings:**
- `imagePosition`: `left`, `right`
- `background`: `cream`, `white`

---

### ComparisonTable Component
**HTML Class:** `.comparison-table`
**CMS Component:** `ComparisonTableComponent` (NEW)
**Status:** CREATE NEW

**Brightstream Pattern:**
```html
<section class="comparison-section">
    <table class="comparison-table">
        <thead>
            <tr><th>Feature</th><th>Basic</th><th>Premium</th></tr>
        </thead>
        <tbody>
            <tr><td>Feature</td><td>✓</td><td>✓</td></tr>
        </tbody>
    </table>
</section>
```

**Properties:**
- `Heading` (string)
- `Column1Title`, `Column2Title`, `Column3Title` (strings)
- `Feature1` - `Feature10` (strings)
- `Feature1Col2`, `Feature1Col3` (strings - ✓ or ✗ or text)

**Display Settings:**
- `theme`: `dark` (navy bg), `light`
- `columns`: `two`, `three`

---

### Timeline Component
**HTML Class:** `.timeline-section`
**CMS Component:** `TimelineComponent` (NEW)
**Status:** CREATE NEW (for About page)

**Brightstream Pattern:**
```html
<div class="timeline-item">
    <div class="timeline-year">1994</div>
    <div class="timeline-content">
        <h3>Title</h3>
        <p>Description</p>
    </div>
</div>
```

**Properties:**
- `Heading` (string) - section heading
- `Item1Year`, `Item1Title`, `Item1Description` (strings)
- `Item2Year`, `Item2Title`, `Item2Description` (strings)
- ... up to 6 items

**Display Settings:**
- `yearColor`: `gold`, `sage`
- `lineStyle`: `solid`, `dashed`

---

## Component Priority for Initial Implementation

### High Priority (Homepage + Personal)
1. Hero - UPDATE
2. Card (feature + product variants) - UPDATE
3. Stats - UPDATE
4. CallToAction - UPDATE
5. Button/ButtonGroup - UPDATE
6. ImageBanner - NEW
7. TrustSection - NEW
8. ComparisonTable - NEW

### Medium Priority (Later pages)
9. Timeline - NEW (About page)

### Components Not Needed
- Carousel (not in Brightstream templates)
- Collapse/Accordion (not used)
- Testimonial (not used)
