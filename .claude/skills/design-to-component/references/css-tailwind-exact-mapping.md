# CSS to Tailwind Exact Mapping

Complete mapping of Brightstream design CSS to Tailwind classes. **Use exact values, not approximations.**

## Color Variables

| CSS Variable | Hex Value | Tailwind Class |
|-------------|-----------|----------------|
| `var(--midnight)` | `#0a1628` | `text-midnight`, `bg-midnight`, `border-midnight` |
| `var(--navy)` | `#1a2942` | `text-navy`, `bg-navy`, `border-navy` |
| `var(--sage)` | `#8b9d83` | `text-sage`, `bg-sage`, `border-sage` |
| `var(--cream)` | `#f8f6f1` | `text-cream`, `bg-cream`, `border-cream` |
| `var(--gold)` | `#d4af37` | `text-gold`, `bg-gold`, `border-gold` |
| `var(--warm-white)` | `#fefdfb` | `text-warm-white`, `bg-warm-white` |
| `var(--slate)` | `#64748b` | `text-slate`, `bg-slate` |
| `var(--deep-teal)` | `#0d4d56` | `text-deep-teal`, `bg-deep-teal` |

## Typography

### Font Families

| CSS | Tailwind |
|-----|----------|
| `font-family: 'Playfair Display', serif` | `font-heading` |
| `font-family: 'Jost', sans-serif` | `font-sans` (default) |

### Font Sizes (Exact)

| CSS | Tailwind | Usage |
|-----|----------|-------|
| `font-size: clamp(3rem, 7vw, 6rem)` | `text-display` or `text-[clamp(3rem,7vw,6rem)]` | Hero h1 |
| `font-size: clamp(2.5rem, 5vw, 4rem)` | `text-section-title` or `text-[clamp(2.5rem,5vw,4rem)]` | Section headings |
| `font-size: clamp(2.5rem, 4vw, 3.5rem)` | `text-[clamp(2.5rem,4vw,3.5rem)]` | Trust section h2 |
| `font-size: 1.8rem` | `text-card-title` or `text-[1.8rem]` | Card headings |
| `font-size: 2rem` | `text-[2rem]` | Product card h3 |
| `font-size: 1.4rem` | `text-[1.4rem]` | Mobile menu links |
| `font-size: 1.3rem` | `text-[1.3rem]` | Banner/CTA body |
| `font-size: 1.15rem` | `text-body-lg` or `text-[1.15rem]` | Section description |
| `font-size: 1.1rem` | `text-[1.1rem]` | Hero subtitle |
| `font-size: 1rem` | `text-base` | Buttons, nav links |
| `font-size: 0.95rem` | `text-[0.95rem]` | Nav links, stat labels |
| `font-size: 0.9rem` | `text-[0.9rem]` | Section labels, scroll indicator |

### Font Weights

| CSS | Tailwind |
|-----|----------|
| `font-weight: 700` | `font-bold` |
| `font-weight: 600` | `font-semibold` |
| `font-weight: 500` | `font-medium` |
| `font-weight: 400` | `font-normal` |
| `font-weight: 300` | `font-light` |

### Letter Spacing

| CSS | Tailwind |
|-----|----------|
| `letter-spacing: 3px` | `tracking-[3px]` |
| `letter-spacing: 1px` | `tracking-[1px]` |
| `letter-spacing: 0.5px` | `tracking-[0.5px]` |
| `letter-spacing: -2px` | `tracking-[-2px]` |
| `letter-spacing: -1px` | `tracking-[-1px]` |
| `letter-spacing: -0.5px` | `tracking-[-0.5px]` |

### Line Height

| CSS | Tailwind |
|-----|----------|
| `line-height: 1.1` | `leading-[1.1]` |
| `line-height: 1.2` | `leading-[1.2]` |
| `line-height: 1.6` | `leading-relaxed` |
| `line-height: 1.8` | `leading-[1.8]` |
| `line-height: 1.9` | `leading-[1.9]` |

## Spacing (Exact)

### Padding

| CSS | Tailwind |
|-----|----------|
| `padding: 8rem 5%` | `py-32 px-[5%]` | Section |
| `padding: 6rem 5%` | `py-24 px-[5%]` | Alternative section |
| `padding: 5rem 5%` | `py-20 px-[5%]` | Mobile section |
| `padding: 3rem 2.5rem` | `py-12 px-10` | Feature card |
| `padding: 3rem` | `p-12` | Modal container |
| `padding: 2.5rem` | `p-10` | Product content |
| `padding: 2rem` | `p-8` | Trust stats |
| `padding: 1.5rem 5%` | `py-6 px-[5%]` | Nav |
| `padding: 1rem 2.5rem` | `py-4 px-10` | Primary button |
| `padding: 0.7rem 1.8rem` | `py-[0.7rem] px-[1.8rem]` | Nav CTA |
| `padding: 0.5rem 0` | `py-2` | Product feature li |

### Margins

| CSS | Tailwind |
|-----|----------|
| `margin-bottom: 5rem` | `mb-20` |
| `margin-bottom: 3rem` | `mb-12` |
| `margin-bottom: 2rem` | `mb-8` |
| `margin-bottom: 1.5rem` | `mb-6` |
| `margin-bottom: 1rem` | `mb-4` |
| `margin: 0 auto` | `mx-auto` |

### Gaps

| CSS | Tailwind |
|-----|----------|
| `gap: 5rem` | `gap-20` |
| `gap: 4rem` | `gap-16` |
| `gap: 3rem` | `gap-12` |
| `gap: 2.5rem` | `gap-10` |
| `gap: 2rem` | `gap-8` |
| `gap: 1.5rem` | `gap-6` |
| `gap: 1rem` | `gap-4` |
| `gap: 0.5rem` | `gap-2` |

## Border Radius

| CSS | Tailwind |
|-----|----------|
| `border-radius: 50px` | `rounded-full` |
| `border-radius: 30px` | `rounded-[30px]` |
| `border-radius: 25px` | `rounded-[25px]` |
| `border-radius: 20px` | `rounded-[20px]` |
| `border-radius: 18px` | `rounded-[18px]` |
| `border-radius: 15px` | `rounded-[15px]` |
| `border-radius: 10px` | `rounded-[10px]` |
| `border-radius: 6px` | `rounded-md` |

## Dimensions

### Heights

| CSS | Tailwind | Usage |
|-----|----------|-------|
| `height: 100vh` | `h-screen` | Full hero |
| `height: 70vh` | `h-[70vh]` | Image banner |
| `height: 600px` | `h-[600px]` | Trust image |
| `height: 400px` | `h-[400px]` | Mobile trust image |
| `height: 300px` | `h-[300px]` | Product image |
| `height: 70px` | `h-[70px]` | Feature icon |
| `height: 4px` | `h-1` | Border accent |
| `height: 2px` | `h-0.5` | Nav link underline |

### Widths

| CSS | Tailwind |
|-----|----------|
| `max-width: 1400px` | `max-w-[1400px]` |
| `max-width: 900px` | `max-w-[900px]` |
| `max-width: 800px` | `max-w-[800px]` |
| `max-width: 700px` | `max-w-[700px]` |
| `max-width: 550px` | `max-w-[550px]` |
| `width: 70px` | `w-[70px]` |
| `width: 32px` | `w-8` |
| `width: 28px` | `w-7` |

## Grid Layouts

### Feature Grid

```css
/* Design */
grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
gap: 3rem;

/* Tailwind */
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12
/* OR for exact auto-fit behavior: */
grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-12
```

### Product Grid

```css
/* Design */
grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
gap: 2.5rem;

/* Tailwind */
grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10
```

### Trust Grid

```css
/* Design */
grid-template-columns: 1fr 1fr;
gap: 5rem;

/* Tailwind */
grid grid-cols-1 lg:grid-cols-2 gap-20
```

### Stats Grid

```css
/* Design */
grid-template-columns: repeat(2, 1fr);
gap: 2.5rem;

/* Tailwind */
grid grid-cols-2 gap-10
```

### Footer Grid

```css
/* Design */
grid-template-columns: 2fr 1fr 1fr 1fr;
gap: 4rem;

/* Tailwind */
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-16
```

## Shadows

| CSS | Tailwind |
|-----|----------|
| `box-shadow: 0 30px 60px rgba(10, 22, 40, 0.1)` | `shadow-dark` (custom) or `shadow-[0_30px_60px_rgba(10,22,40,0.1)]` |
| `box-shadow: 0 30px 80px rgba(10, 22, 40, 0.15)` | `shadow-[0_30px_80px_rgba(10,22,40,0.15)]` |
| `box-shadow: 0 10px 40px rgba(212, 175, 55, 0.3)` | `shadow-gold` (custom) or `shadow-[0_10px_40px_rgba(212,175,55,0.3)]` |
| `box-shadow: 0 15px 50px rgba(212, 175, 55, 0.4)` | `shadow-[0_15px_50px_rgba(212,175,55,0.4)]` |
| `box-shadow: 0 40px 100px rgba(0, 0, 0, 0.3)` | `shadow-[0_40px_100px_rgba(0,0,0,0.3)]` |

## Gradients

### Background Gradients

| CSS | Usage |
|-----|-------|
| `linear-gradient(135deg, rgba(10, 22, 40, 0.7), rgba(13, 77, 86, 0.6))` | Hero overlay |
| `linear-gradient(135deg, var(--midnight), var(--deep-teal))` | Icon container, CTA section |
| `linear-gradient(135deg, var(--navy), var(--deep-teal))` | Product card |
| `linear-gradient(90deg, var(--gold), var(--sage))` | Card top border accent |
| `linear-gradient(90deg, var(--gold), transparent)` | Nav link underline |
| `linear-gradient(to top, rgba(10, 22, 40, 0.9), transparent)` | Product image overlay |
| `radial-gradient(circle, rgba(212, 175, 55, 0.1), transparent)` | CTA decorative circles |

### Tailwind Gradient Classes

```html
<!-- Icon container gradient -->
<div class="bg-gradient-to-br from-midnight to-deep-teal">

<!-- CTA gradient -->
<section class="bg-gradient-to-br from-midnight to-deep-teal">

<!-- Card border gradient (use as background with mask) -->
<div class="bg-gradient-to-r from-gold to-sage">
```

## Transitions & Animations

### Transitions

| CSS | Tailwind |
|-----|----------|
| `transition: all 0.3s ease` | `transition-all duration-300 ease-out` |
| `transition: all 0.4s ease` | `transition-all duration-400` |
| `transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1)` | `transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]` |
| `transition: transform 0.5s ease` | `transition-transform duration-500` |
| `transition: width 0.3s ease` | `transition-[width] duration-300` |

### Transform

| CSS | Tailwind |
|-----|----------|
| `transform: translateY(-2px)` | `hover:-translate-y-0.5` |
| `transform: translateY(-3px)` | `hover:-translate-y-1` |
| `transform: translateY(-10px)` | `hover:-translate-y-2.5` |
| `transform: scale(1.1)` | `hover:scale-110` |
| `transform: scale(1.05)` | `hover:scale-105` |
| `transform: rotate(90deg)` | `hover:rotate-90` |
| `transform: scaleX(0)` | `scale-x-0` |
| `transform: scaleX(1)` | `scale-x-100` |

### Keyframe Animations

```css
/* Hero background zoom - keep as CSS or use motion library */
@keyframes zoomIn {
    0% { transform: scale(1); }
    100% { transform: scale(1.1); }
}
.hero-background { animation: zoomIn 20s ease infinite alternate; }

/* Scroll indicator bounce */
@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(10px); }
}

/* Nav slide down */
@keyframes slideDown {
    from { transform: translateY(-100%); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}
```

## Z-Index

| CSS | Tailwind | Usage |
|-----|----------|-------|
| `z-index: 10001` | `z-[10001]` | Mobile menu button (over menu) |
| `z-index: 10000` | `z-[10000]` | Modal, mobile menu overlay |
| `z-index: 1000` | `z-[1000]` | Navigation |
| `z-index: 1` | `z-[1]` | Hero content |

## Opacity

| CSS | Tailwind |
|-----|----------|
| `opacity: 0.95` | `opacity-95` |
| `opacity: 0` | `opacity-0` |

## Responsive Breakpoints

| Design Breakpoint | Tailwind |
|-------------------|----------|
| `@media (max-width: 1024px)` | `lg:` (above 1024px) |
| `@media (max-width: 768px)` | `md:` (above 768px) |

## Custom Classes for Global CSS

Add these to `src/styles/global.css`:

```css
@layer components {
  /* Feature card - exact design match */
  .card-feature {
    @apply relative overflow-hidden bg-warm-white;
    padding: 3rem 2.5rem;
    border-radius: 20px;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .card-feature::before {
    content: '';
    @apply absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold to-sage;
    transform: scaleX(0);
    transition: transform 0.5s ease;
    transform-origin: left;
  }

  .card-feature:hover {
    transform: translateY(-10px);
    box-shadow: 0 30px 60px rgba(10, 22, 40, 0.1);
  }

  .card-feature:hover::before {
    transform: scaleX(1);
  }

  /* Icon container - gradient background */
  .icon-container-gradient {
    @apply w-[70px] h-[70px] rounded-[18px] flex items-center justify-center;
    @apply bg-gradient-to-br from-midnight to-deep-teal;
    @apply mb-8;
  }

  .icon-container-gradient svg {
    @apply w-8 h-8 stroke-gold fill-none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* Typography classes */
  .text-display {
    font-size: clamp(3rem, 7vw, 6rem);
    @apply font-heading font-bold leading-[1.1] tracking-[-2px];
  }

  .text-section-title {
    font-size: clamp(2.5rem, 5vw, 4rem);
    @apply font-heading font-bold leading-[1.2] tracking-[-1px];
  }

  .text-card-title {
    font-size: 1.8rem;
    @apply font-heading font-semibold;
  }

  .text-section-label {
    font-size: 0.9rem;
    @apply uppercase tracking-[3px] font-medium;
  }

  .text-body-lg {
    font-size: 1.15rem;
    @apply font-light leading-[1.8];
  }

  /* Button styles */
  .btn-gold {
    @apply bg-gold text-midnight py-4 px-10 rounded-full font-medium;
    @apply transition-all duration-300;
    box-shadow: 0 10px 40px rgba(212, 175, 55, 0.3);
  }

  .btn-gold:hover {
    @apply -translate-y-1;
    box-shadow: 0 15px 50px rgba(212, 175, 55, 0.4);
  }

  .btn-outline-white {
    @apply bg-transparent text-warm-white border-2 border-warm-white;
    @apply py-4 px-10 rounded-full font-medium;
    @apply transition-all duration-300;
  }

  .btn-outline-white:hover {
    @apply bg-warm-white text-midnight -translate-y-1;
  }

  /* Gradient backgrounds */
  .gradient-cta {
    @apply bg-gradient-to-br from-midnight to-deep-teal;
  }

  /* Shadow utilities */
  .shadow-dark {
    box-shadow: 0 30px 60px rgba(10, 22, 40, 0.1);
  }

  .shadow-gold {
    box-shadow: 0 10px 40px rgba(212, 175, 55, 0.3);
  }
}
```
