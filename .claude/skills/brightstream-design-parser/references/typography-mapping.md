# Brightstream Typography Mapping

## Font Families

### Playfair Display (Headings)
- **Type:** Serif, editorial luxury
- **Weights:** 400, 500, 600, 700, 800
- **Usage:** All headings, stat numbers, display text

### Jost (Body)
- **Type:** Sans-serif, modern geometric
- **Weights:** 300, 400, 500, 600
- **Usage:** Body text, navigation, labels, descriptions

### Google Fonts Import

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
```

## Tailwind Configuration

Add to `src/styles/global.css`:

```css
@theme {
  --font-family-heading: 'Playfair Display', Georgia, serif;
  --font-family-sans: 'Jost', system-ui, sans-serif;
}
```

## Type Scale

### Display Text (Hero Headlines)

```css
.text-display {
  font-family: 'Playfair Display', serif;
  font-size: clamp(3rem, 6vw, 5rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -2px;
}
```

**Tailwind:** `font-heading text-[clamp(3rem,6vw,5rem)] font-bold leading-tight tracking-tighter`

### Section Title

```css
.section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.5rem, 4vw, 3.5rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -1px;
}
```

**Tailwind:** `font-heading text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-snug tracking-tight`

### Card/Feature Title

```css
.card-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.8rem;
  font-weight: 600;
}
```

**Tailwind:** `font-heading text-3xl font-semibold`

### Section Label

```css
.section-label {
  font-family: 'Jost', sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: var(--sage);
}
```

**Tailwind:** `font-sans text-sm font-medium uppercase tracking-[3px] text-sage`

### Section Description

```css
.section-description {
  font-family: 'Jost', sans-serif;
  font-size: 1.15rem;
  font-weight: 300;
  line-height: 1.8;
  color: var(--slate);
}
```

**Tailwind:** `font-sans text-lg font-light leading-relaxed text-slate`

### Body Text

```css
body {
  font-family: 'Jost', sans-serif;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.6;
  color: var(--midnight);
}

p {
  font-size: 1.1rem;
  font-weight: 300;
  line-height: 1.8;
}
```

**Tailwind:** `font-sans text-base font-normal leading-relaxed` / `text-lg font-light leading-loose`

### Navigation

```css
.nav-link {
  font-family: 'Jost', sans-serif;
  font-size: 0.95rem;
  font-weight: 400;
  letter-spacing: 0.5px;
}
```

**Tailwind:** `font-sans text-[0.95rem] font-normal tracking-wide`

### Hero Subtitle

```css
.hero-subtitle {
  font-family: 'Jost', sans-serif;
  font-size: clamp(1.1rem, 2vw, 1.3rem);
  font-weight: 300;
  letter-spacing: 0.5px;
  opacity: 0.95;
}
```

**Tailwind:** `font-sans text-[clamp(1.1rem,2vw,1.3rem)] font-light tracking-wide opacity-95`

### Stat Number

```css
.stat-number {
  font-family: 'Playfair Display', serif;
  font-size: 4rem;
  font-weight: 700;
  color: var(--gold);
}
```

**Tailwind:** `font-heading text-6xl font-bold text-gold`

### Stat Label

```css
.stat-label {
  font-family: 'Jost', sans-serif;
  font-size: 1.1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 300;
}
```

**Tailwind:** `font-sans text-lg uppercase tracking-wide font-light`

### Button Text

```css
.btn {
  font-family: 'Jost', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.5px;
}
```

**Tailwind:** `font-sans text-base font-medium tracking-wide`

## Typography Utility Classes

Add to `src/styles/global.css`:

```css
/* Brightstream Typography Utilities */

.text-display-hero {
  font-family: 'Playfair Display', serif;
  font-size: clamp(3rem, 6vw, 5rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -2px;
}

.text-section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.5rem, 4vw, 3.5rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -1px;
}

.text-card-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.8rem;
  font-weight: 600;
  line-height: 1.3;
}

.text-section-label {
  font-family: 'Jost', sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: var(--color-sage);
}

.text-section-desc {
  font-family: 'Jost', sans-serif;
  font-size: 1.15rem;
  font-weight: 300;
  line-height: 1.8;
  color: var(--color-slate);
}

.text-body-lg {
  font-family: 'Jost', sans-serif;
  font-size: 1.1rem;
  font-weight: 300;
  line-height: 1.9;
}

.text-stat-number {
  font-family: 'Playfair Display', serif;
  font-size: 4rem;
  font-weight: 700;
  color: var(--color-gold);
}

.text-stat-label {
  font-family: 'Jost', sans-serif;
  font-size: 1.1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 300;
}
```

## Component Text Patterns

### Hero Section
- **h1:** `.text-display-hero` + `text-warm-white`
- **subtitle:** `.text-body-lg` + `text-cream` + `opacity-95`

### Section Intro
- **label:** `.text-section-label` (includes sage color)
- **title:** `.text-section-title` + `text-midnight` (light bg) or `text-warm-white` (dark bg)
- **description:** `.text-section-desc` (includes slate color)

### Cards
- **title:** `.text-card-title` + `text-midnight`
- **body:** `.text-body-lg` + `text-slate`

### Stats
- **number:** `.text-stat-number` (includes gold color)
- **label:** `.text-stat-label` + `text-cream` (dark bg)

### Dark Section Text
On midnight/navy backgrounds:
- Headings: `text-warm-white`
- Body: `text-cream`
- Labels: `text-gold`
