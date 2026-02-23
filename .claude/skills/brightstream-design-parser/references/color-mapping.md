# Brightstream Color Mapping

## CSS Variables → Tailwind Colors

Map Brightstream CSS variables to Tailwind custom colors for use in global.css and components.

### Primary Palette

| CSS Variable | Hex | Tailwind Class | Usage |
|-------------|-----|----------------|-------|
| `--midnight` | `#0a1628` | `bg-midnight`, `text-midnight` | Nav, footer, dark sections, primary text |
| `--navy` | `#1a2942` | `bg-navy`, `text-navy` | Feature backgrounds, secondary dark |
| `--sage` | `#8b9d83` | `bg-sage`, `text-sage` | Labels, subtle accents, secondary highlights |
| `--cream` | `#f8f6f1` | `bg-cream`, `text-cream` | Alternate section backgrounds |
| `--gold` | `#d4af37` | `bg-gold`, `text-gold` | Primary CTAs, stat numbers, highlights |
| `--warm-white` | `#fefdfb` | `bg-warm-white` | Base page background |
| `--slate` | `#64748b` | `bg-slate`, `text-slate` | Body text, descriptions |
| `--deep-teal` | `#0d4d56` | `bg-deep-teal`, `text-deep-teal` | Gradient accent, overlay |

### Tailwind Configuration

Add to `src/styles/global.css` under `@theme`:

```css
@theme {
  /* Brightstream Colors */
  --color-midnight: #0a1628;
  --color-navy: #1a2942;
  --color-sage: #8b9d83;
  --color-cream: #f8f6f1;
  --color-gold: #d4af37;
  --color-warm-white: #fefdfb;
  --color-slate: #64748b;
  --color-deep-teal: #0d4d56;
}
```

### daisyUI Theme Mapping

Update daisyUI theme variables:

```css
@plugin "daisyui/theme" {
  name: "brightstream";
  default: true;
  color-scheme: light;

  /* Light base - warm white */
  --color-base-100: #fefdfb;  /* warm-white */
  --color-base-200: #f8f6f1;  /* cream */
  --color-base-300: #e8e6e1;  /* cream darker */
  --color-base-content: #0a1628; /* midnight */

  /* Gold as primary */
  --color-primary: #d4af37;
  --color-primary-content: #0a1628;

  /* Midnight for contrast */
  --color-secondary: #0a1628;
  --color-secondary-content: #fefdfb;

  /* Sage accent */
  --color-accent: #8b9d83;
  --color-accent-content: #0a1628;

  --color-neutral: #0a1628;
  --color-neutral-content: #fefdfb;
}
```

### Section Background Classes

```css
/* Section backgrounds */
.section-midnight {
  background-color: #0a1628;
  color: #fefdfb;
}

.section-navy {
  background-color: #1a2942;
  color: #fefdfb;
}

.section-cream {
  background-color: #f8f6f1;
  color: #0a1628;
}

.section-warm-white {
  background-color: #fefdfb;
  color: #0a1628;
}
```

### Gradient Utilities

```css
/* CTA gradient background */
.gradient-cta {
  background: linear-gradient(135deg, #0a1628 0%, #0d4d56 100%);
}

/* Hero overlay gradient */
.gradient-hero-overlay {
  background: linear-gradient(135deg, rgba(10, 22, 40, 0.7), rgba(13, 77, 86, 0.5));
}

/* Gold hover glow */
.shadow-gold {
  box-shadow: 0 10px 40px rgba(212, 175, 55, 0.3);
}

.shadow-gold-lg {
  box-shadow: 0 15px 50px rgba(212, 175, 55, 0.4);
}
```

### Text Colors by Context

| Context | Color | Class |
|---------|-------|-------|
| Primary heading (light bg) | midnight | `text-midnight` |
| Primary heading (dark bg) | warm-white | `text-warm-white` |
| Body text (light bg) | slate | `text-slate` |
| Body text (dark bg) | cream | `text-cream` |
| Section label | sage | `text-sage` |
| Stat numbers | gold | `text-gold` |
| Links/CTAs | gold | `text-gold` |

### Opacity Variants

For overlays and subtle effects:

```css
/* Nav backdrop */
background: rgba(10, 22, 40, 0.8); /* midnight 80% */

/* Light overlay */
background: rgba(10, 22, 40, 0.2); /* midnight 20% */

/* Gold hover shadow */
rgba(212, 175, 55, 0.3) /* gold 30% */
rgba(212, 175, 55, 0.4) /* gold 40% */

/* Dark shadow */
rgba(10, 22, 40, 0.1) /* midnight 10% */
rgba(10, 22, 40, 0.15) /* midnight 15% */
```
