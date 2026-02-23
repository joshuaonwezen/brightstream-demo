# Brightstream Section Patterns

## Complete catalog of section types found in Brightstream HTML templates.

---

## 1. Hero Section (Full Height)

**Used in:** Homepage (index.html)
**Height:** 100vh
**Background:** Parallax image with gradient overlay + zoom animation

```html
<section class="hero">
    <div class="hero-background"></div>
    <div class="hero-content">
        <h1>Banking Reimagined for the Modern Age</h1>
        <p class="hero-subtitle">Experience financial services designed around you...</p>
        <div class="cta-buttons">
            <a href="#" class="btn-primary">Open Account</a>
            <a href="#" class="btn-secondary">Explore Services</a>
        </div>
    </div>
    <div class="scroll-indicator">
        <div class="scroll-arrow"></div>
    </div>
</section>
```

**CSS Key Properties:**
```css
.hero {
    height: 100vh;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}

.hero-background {
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(10, 22, 40, 0.7), rgba(13, 77, 86, 0.5)),
                url('image.jpg') center/cover;
    animation: slowZoom 20s ease-out forwards;
}
```

**Visual Builder Structure:**
```
Section (sectionColor: transparent, vSpacing: none, gridWidth: full)
└── Row
    └── Column
        └── Hero (height: large, overlayTint: tint_50)
```

---

## 2. Hero Section (Medium Height)

**Used in:** Personal, Business, About, Wealth pages
**Height:** 60vh
**Background:** Image with gradient overlay (no animation)

```html
<section class="hero">
    <div class="hero-background"></div>
    <div class="hero-content">
        <h1>Page Title</h1>
        <p class="hero-subtitle">Subtitle text...</p>
    </div>
</section>
```

**Visual Builder Structure:**
```
Section (sectionColor: transparent, vSpacing: none, gridWidth: full)
└── Row
    └── Column
        └── Hero (height: small, overlayTint: tint_50)
```

---

## 3. Feature Grid Section

**Used in:** Homepage (index.html lines 984-1051), Business
**Background:** Cream (#f8f6f1 / var(--cream))
**Layout:** Auto-fit grid of feature cards

### ⚠️ CRITICAL: Homepage has 6 feature cards

**Homepage Feature Cards (from design/Brightstream-bank/index.html):**

| # | Card Title | Icon | Icon Type |
|---|-----------|------|-----------|
| 1 | Fort Knox Security | lock | `<rect x="3" y="11">` + `<path d="M7 11V7">` |
| 2 | Instant Everything | lightning | `<polygon points="13 2 3 14...">` |
| 3 | Premium Rewards | star | `<path d="M12 2l3.09 6.26...">` |
| 4 | Personalized Insights | trendingUp | `<polyline points="23 6 13.5 15.5...">` |
| 5 | Global Access | globe | `<circle>` + `<line>` + `<path>` |
| 6 | 24/7 Concierge | headphones | `<path d="M3 18v-6...">` |

```html
<section class="features" id="personal">
    <div class="section-header">
        <div class="section-label">Why Choose Brightstream</div>
        <h2 class="section-title">Built Around You</h2>
        <p class="section-description">Every feature, every service, every interaction is designed with one thing in mind: your financial wellbeing and success.</p>
    </div>
    <div class="feature-grid">
        <!-- 6 feature cards -->
    </div>
</section>
```

**CSS Key Properties (EXACT VALUES):**
```css
.features {
    padding: 8rem 5%;
    background: var(--cream);  /* #f8f6f1 */
}

.section-header {
    max-width: 700px;
    margin: 0 auto 5rem;
    text-align: center;
}

.feature-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 3rem;  /* 48px */
    max-width: 1400px;
    margin: 0 auto;
}

.feature-card {
    background: var(--warm-white);  /* #fefdfb */
    padding: 3rem 2.5rem;
    border-radius: 20px;
}

.feature-icon {
    width: 70px;
    height: 70px;
    border-radius: 18px;
    margin-bottom: 2rem;
}
```

**Visual Builder Structure:**
```
Section (sectionColor: base_200/cream, vSpacing: large)
├── Row (Features Header)
│   └── Column (maxWidth: narrow = 700px)
│       ├── Text (variant: sectionLabel) - "Why Choose Brightstream"
│       ├── Text (variant: display2) - "Built Around You"
│       └── Text (variant: bodyLg) - Description
└── Row (Features Grid - layoutMode: gridAutoFit, contentSpacing: xlarge)
    ├── Column → Card (icon: lock, variant: feature)
    ├── Column → Card (icon: lightning, variant: feature)
    ├── Column → Card (icon: star, variant: feature)
    ├── Column → Card (icon: trendingUp, variant: feature)
    ├── Column → Card (icon: globe, variant: feature)
    └── Column → Card (icon: headphones, variant: feature)
```

---

## 4. Image Banner Section (Parallax)

**Used in:** Homepage
**Height:** 400px
**Background:** Fixed attachment (parallax effect)

```html
<section class="image-banner">
    <div class="banner-content">
        <h2>Your Financial Future Starts Today</h2>
        <p>Join thousands of customers who have already made the switch.</p>
    </div>
</section>
```

**CSS Key Properties:**
```css
.image-banner {
    height: 400px;
    background: linear-gradient(rgba(10, 22, 40, 0.7), rgba(10, 22, 40, 0.7)),
                url('image.jpg') center/cover fixed;
    display: flex;
    align-items: center;
    justify-content: center;
}
```

**Visual Builder Structure:**
```
Section (sectionColor: transparent, vSpacing: none, gridWidth: full)
└── Row
    └── Column
        └── ImageBanner (NEW COMPONENT)
```

---

## 5. Product Showcase Section

**Used in:** Homepage, Personal
**Background:** White
**Layout:** Grid of product cards with images

```html
<section class="products-section">
    <div class="section-intro">
        <div class="section-label">OUR PRODUCTS</div>
        <h2 class="section-title">Financial Solutions for Every Need</h2>
    </div>
    <div class="products-grid">
        <div class="product-card">
            <div class="product-image" style="background-image: url(...)"></div>
            <div class="product-content">
                <h3>Premium Checking</h3>
                <p>Description...</p>
                <ul class="product-features">
                    <li>No monthly fees</li>
                    <li>Free ATM access</li>
                </ul>
                <a href="#" class="product-cta">Learn More →</a>
            </div>
        </div>
    </div>
</section>
```

**Visual Builder Structure:**
```
Section (sectionColor: white, vSpacing: default)
├── Row (intro)
│   └── Column
│       └── Text components
└── Row
    ├── Column (span4)
    │   └── Card (variant: product)
    ├── Column (span4)
    │   └── Card (variant: product)
    └── Column (span4)
        └── Card (variant: product)
```

---

## 6. Trust Section (Two-Column)

**Used in:** Homepage, Wealth
**Background:** Cream
**Layout:** Image left, content + stats right

```html
<section class="trust-section">
    <div class="trust-grid">
        <div class="trust-image"></div>
        <div class="trust-content">
            <div class="section-label">TRUSTED BY MILLIONS</div>
            <h2>Three Decades of Excellence</h2>
            <p>Description text...</p>
            <div class="trust-stats">
                <div class="trust-stat">
                    <span class="stat-number">98%</span>
                    <span class="stat-label">Customer Satisfaction</span>
                </div>
                <div class="trust-stat">
                    <span class="stat-number">30+</span>
                    <span class="stat-label">Years of Service</span>
                </div>
            </div>
        </div>
    </div>
</section>
```

**CSS Key Properties:**
```css
.trust-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5rem;
    align-items: center;
}

.trust-image {
    height: 500px;
    background: url(...) center/cover;
    border-radius: 25px;
}
```

**Visual Builder Structure:**
```
Section (sectionColor: cream, vSpacing: default)
└── Row
    └── Column
        └── TrustSection (NEW COMPONENT)
```

---

## 7. Stats Section

**Used in:** Homepage, About, Wealth
**Background:** Midnight (dark)
**Layout:** Grid of stat items

```html
<section class="stats-section">
    <div class="stats-grid">
        <div class="stat-item">
            <span class="stat-number">$45B+</span>
            <span class="stat-label">Assets Under Management</span>
        </div>
        <div class="stat-item">
            <span class="stat-number">2M+</span>
            <span class="stat-label">Happy Customers</span>
        </div>
        <!-- More stats -->
    </div>
</section>
```

**CSS Key Properties:**
```css
.stats-section {
    padding: 6rem 5%;
    background: var(--midnight);
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 4rem;
}

.stat-number {
    font-family: 'Playfair Display', serif;
    font-size: 4rem;
    font-weight: 700;
    color: var(--gold);
}
```

**Visual Builder Structure:**
```
Section (sectionColor: section-midnight, vSpacing: default)
└── Row
    └── Column
        └── Stats (theme: dark)
```

---

## 8. CTA Section

**Used in:** All pages
**Background:** Gradient (midnight → deep-teal) with decorative circles
**Layout:** Centered content

```html
<section class="cta-section">
    <div class="cta-background">
        <div class="cta-circle cta-circle-1"></div>
        <div class="cta-circle cta-circle-2"></div>
    </div>
    <div class="cta-content">
        <h2>Ready to Get Started?</h2>
        <p>Open your account in minutes...</p>
        <a href="#" class="btn-primary">Open Account</a>
    </div>
</section>
```

**CSS Key Properties:**
```css
.cta-section {
    background: linear-gradient(135deg, #0a1628 0%, #0d4d56 100%);
    position: relative;
    overflow: hidden;
}

.cta-circle {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212,175,55,0.1), transparent);
}
```

**Visual Builder Structure:**
```
Section (sectionColor: gradient-cta, vSpacing: default)
└── Row
    └── Column
        └── CallToAction (background: gradient_teal, decorativeCircles: true)
```

---

## 9. Timeline Section

**Used in:** About page
**Background:** White
**Layout:** Vertical timeline with year markers

```html
<section class="timeline-section">
    <div class="section-intro">
        <div class="section-label">OUR JOURNEY</div>
        <h2 class="section-title">Milestones</h2>
    </div>
    <div class="timeline-item">
        <div class="timeline-year">1994</div>
        <div class="timeline-content">
            <h3>The Beginning</h3>
            <p>Brightstream Bank opens its first branch...</p>
        </div>
    </div>
    <!-- More items -->
</section>
```

**CSS Key Properties:**
```css
.timeline-item {
    display: grid;
    grid-template-columns: 150px 1fr;
    gap: 3rem;
    position: relative;
}

.timeline-year {
    font-family: 'Playfair Display', serif;
    font-size: 3rem;
    font-weight: 700;
    color: var(--gold);
}
```

**Visual Builder Structure:**
```
Section (sectionColor: white, vSpacing: default)
├── Row (intro)
│   └── Column
│       └── Text components
└── Row
    └── Column
        └── Timeline (NEW COMPONENT)
```

---

## 10. Values Grid Section

**Used in:** About page
**Background:** Cream
**Layout:** Grid of value cards with letter icons

```html
<section class="values-section">
    <div class="section-intro">...</div>
    <div class="values-grid">
        <div class="value-card">
            <div class="value-icon">I</div>
            <h3>Integrity</h3>
            <p>Description...</p>
        </div>
    </div>
</section>
```

**Visual Builder Structure:**
```
Section (sectionColor: cream, vSpacing: default)
├── Row (intro)
└── Row
    ├── Column
    │   └── Card (variant: value, icon: I)
    └── ...
```

---

## 11. Services Grid Section

**Used in:** Business page
**Background:** White
**Layout:** Grid of service cards with icons

```html
<section class="content-section">
    <div class="section-intro">...</div>
    <div class="services-grid">
        <div class="service-card">
            <div class="service-icon"><svg>...</svg></div>
            <h3>Business Checking</h3>
            <p>Description...</p>
        </div>
    </div>
</section>
```

**Visual Builder Structure:**
```
Section (sectionColor: white, vSpacing: default)
├── Row (intro)
└── Row
    ├── Column
    │   └── Card (variant: service)
    └── ...
```

---

## 12. Feature Items Section (Numbered)

**Used in:** Business page
**Background:** Midnight
**Layout:** Grid of numbered feature items

```html
<section class="feature-section">
    <div class="section-intro">...</div>
    <div class="feature-grid">
        <div class="feature-item">
            <div class="feature-number">01</div>
            <div class="feature-content">
                <h4>Lightning-Fast Approvals</h4>
                <p>Description...</p>
            </div>
        </div>
    </div>
</section>
```

**Visual Builder Structure:**
```
Section (sectionColor: section-midnight, vSpacing: default)
├── Row (intro)
└── Row
    ├── Column (span6)
    │   └── Card (variant: numbered, showNumber: num1)
    └── ...
```

---

## 13. Comparison Table Section

**Used in:** Personal page
**Background:** Navy
**Layout:** Responsive comparison table

```html
<section class="comparison-section">
    <div class="section-intro">...</div>
    <table class="comparison-table">
        <thead>
            <tr>
                <th>Features</th>
                <th>Basic</th>
                <th>Premium</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Mobile Banking</td>
                <td>✓</td>
                <td>✓</td>
            </tr>
        </tbody>
    </table>
</section>
```

**Visual Builder Structure:**
```
Section (sectionColor: section-navy, vSpacing: default)
└── Row
    └── Column
        └── ComparisonTable (NEW COMPONENT)
```

---

## 14. Story Section (Two-Column)

**Used in:** About page
**Background:** White
**Layout:** Text left, image right

```html
<section class="story-section">
    <div class="story-content">
        <div class="story-text">
            <h2>Our Story</h2>
            <p>Paragraph 1...</p>
            <p>Paragraph 2...</p>
        </div>
        <div class="story-image"></div>
    </div>
</section>
```

**Visual Builder Structure:**
```
Section (sectionColor: white, vSpacing: default)
└── Row
    ├── Column (span6)
    │   ├── Text (variant: sectionTitle)
    │   └── Paragraph
    └── Column (span6)
        └── Image
```
