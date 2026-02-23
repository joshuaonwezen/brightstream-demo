# Brightstream Animation & Effects

## CSS animations, transitions, and effects from the Brightstream design templates.

---

## Hero Background Zoom

Slow zoom effect on hero background image.

```css
@keyframes slowZoom {
    from { transform: scale(1); }
    to { transform: scale(1.1); }
}

.hero-background {
    animation: slowZoom 20s ease-out forwards;
}
```

**Tailwind Implementation:**
```css
/* Add to global.css */
@keyframes slowZoom {
    from { transform: scale(1); }
    to { transform: scale(1.1); }
}

.animate-slow-zoom {
    animation: slowZoom 20s ease-out forwards;
}
```

---

## Scroll Indicator Bounce

Bouncing arrow indicator at bottom of hero.

```css
@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(10px); }
}

.scroll-indicator {
    animation: bounce 2s infinite ease-in-out;
}
```

**Tailwind Implementation:**
```css
.animate-bounce-slow {
    animation: bounce 2s infinite ease-in-out;
}
```

---

## Card Hover Effects

### Lift with Border
Card lifts up and shows gold top border.

```css
.feature-card {
    background: var(--cream);
    padding: 3rem;
    border-radius: 25px;
    border-top: 3px solid transparent;
    transition: all 0.4s ease;
}

.feature-card:hover {
    transform: translateY(-10px);
    border-top-color: var(--gold);
    box-shadow: 0 30px 60px rgba(10, 22, 40, 0.1);
}
```

**Tailwind Classes:**
```html
<div class="bg-cream p-12 rounded-3xl border-t-[3px] border-transparent
            transition-all duration-400 ease-out
            hover:-translate-y-2.5 hover:border-gold hover:shadow-2xl">
```

### Product Card Hover
Image zooms, content slides.

```css
.product-card:hover .product-image {
    transform: scale(1.05);
}
```

---

## Button Hover Effects

### Primary Button (Gold)
```css
.btn-primary {
    background: var(--gold);
    color: var(--midnight);
    padding: 1rem 2.5rem;
    border-radius: 50px;
    font-weight: 500;
    transition: all 0.4s ease;
    box-shadow: 0 10px 40px rgba(212, 175, 55, 0.3);
}

.btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 50px rgba(212, 175, 55, 0.4);
}
```

**Tailwind Classes:**
```html
<a class="bg-gold text-midnight px-10 py-4 rounded-full font-medium
          transition-all duration-400 ease-out
          shadow-[0_10px_40px_rgba(212,175,55,0.3)]
          hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(212,175,55,0.4)]">
```

### Secondary Button (Outline)
```css
.btn-secondary {
    background: transparent;
    color: white;
    padding: 1rem 2.5rem;
    border-radius: 50px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    transition: all 0.4s ease;
}

.btn-secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-3px);
}
```

---

## Navigation Link Underline

Gold gradient underline that expands on hover.

```css
.nav-links a {
    position: relative;
}

.nav-links a:after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 1px;
    background: linear-gradient(90deg, var(--gold), transparent);
    transition: width 0.3s ease;
}

.nav-links a:hover:after,
.nav-links a.active:after {
    width: 114%;
}
```

---

## Mobile Menu Slide

Full-screen menu slides in from right.

```css
.mobile-menu {
    position: fixed;
    top: 0;
    right: -100%;
    width: 100%;
    height: 100vh;
    background: rgba(10, 22, 40, 0.98);
    backdrop-filter: blur(10px);
    transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.mobile-menu.active {
    right: 0;
}
```

### Menu Item Staggered Reveal
```css
.mobile-menu-links li {
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease;
}

.mobile-menu.active .mobile-menu-links li {
    opacity: 1;
    transform: translateY(0);
}

.mobile-menu.active .mobile-menu-links li:nth-child(1) { transition-delay: 0.1s; }
.mobile-menu.active .mobile-menu-links li:nth-child(2) { transition-delay: 0.15s; }
.mobile-menu.active .mobile-menu-links li:nth-child(3) { transition-delay: 0.2s; }
/* etc. */
```

---

## Modal Animation

Scale up with fade.

```css
.modal-overlay {
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.4s ease, visibility 0.4s ease;
}

.modal-overlay.active {
    opacity: 1;
    visibility: visible;
}

.modal-container {
    transform: scale(0.9);
    transition: transform 0.4s ease;
}

.modal-overlay.active .modal-container {
    transform: scale(1);
}
```

---

## Form Step Animation

Slide in from right on step change.

```css
@keyframes fadeInStep {
    from {
        opacity: 0;
        transform: translateX(20px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.modal-step {
    display: none;
    animation: fadeInStep 0.4s ease;
}

.modal-step.active {
    display: block;
}
```

---

## Success Checkmark Animation

SVG path drawing animation.

```css
.success-circle {
    stroke: #4ade80;
    stroke-width: 2;
    stroke-dasharray: 166;
    stroke-dashoffset: 166;
    animation: strokeCircle 0.6s ease forwards;
}

.success-check {
    stroke: #4ade80;
    stroke-width: 3;
    stroke-dasharray: 48;
    stroke-dashoffset: 48;
    animation: strokeCheck 0.4s ease forwards 0.4s;
}

@keyframes strokeCircle {
    to { stroke-dashoffset: 0; }
}

@keyframes strokeCheck {
    to { stroke-dashoffset: 0; }
}
```

---

## Progress Bar Fill

Animated width transition.

```css
.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--gold), var(--sage));
    border-radius: 10px;
    transition: width 0.4s ease;
    width: 33.33%; /* Step 1 of 3 */
}
```

---

## Parallax Background

Fixed background attachment for scrolling effect.

```css
.image-banner {
    height: 400px;
    background: linear-gradient(rgba(10, 22, 40, 0.7), rgba(10, 22, 40, 0.7)),
                url('image.jpg') center/cover fixed;
}
```

**Note:** `background-attachment: fixed` creates the parallax effect.

---

## CTA Decorative Circles

Floating decorative elements.

```css
.cta-circle {
    position: absolute;
    border-radius: 50%;
}

.cta-circle-1 {
    width: 300px;
    height: 300px;
    top: -100px;
    right: 10%;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%);
}

.cta-circle-2 {
    width: 200px;
    height: 200px;
    bottom: -50px;
    left: 15%;
    background: radial-gradient(circle, rgba(139, 157, 131, 0.15) 0%, transparent 70%);
}
```

---

## Transition Utility Classes

Add to `global.css`:

```css
/* Transition utilities */
.transition-all-400 {
    transition: all 0.4s ease;
}

.transition-all-300 {
    transition: all 0.3s ease;
}

.transition-transform-400 {
    transition: transform 0.4s ease;
}

/* Hover transforms */
.hover-lift:hover {
    transform: translateY(-3px);
}

.hover-lift-lg:hover {
    transform: translateY(-10px);
}

/* Shadow utilities */
.shadow-gold {
    box-shadow: 0 10px 40px rgba(212, 175, 55, 0.3);
}

.shadow-gold-lg {
    box-shadow: 0 15px 50px rgba(212, 175, 55, 0.4);
}

.shadow-dark {
    box-shadow: 0 30px 60px rgba(10, 22, 40, 0.1);
}

.shadow-dark-lg {
    box-shadow: 0 30px 60px rgba(10, 22, 40, 0.15);
}
```

---

## Easing Functions

```css
/* Standard easing */
transition: all 0.4s ease;

/* For menu/modal - more pronounced */
transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

/* For subtle hovers */
transition: all 0.3s ease;
```

---

## Duration Reference

| Element | Duration | Easing |
|---------|----------|--------|
| Button hover | 0.4s | ease |
| Card hover | 0.4s | ease |
| Nav underline | 0.3s | ease |
| Modal open/close | 0.4s | ease |
| Mobile menu | 0.4s | cubic-bezier |
| Form step | 0.4s | ease |
| Hero zoom | 20s | ease-out |
| Scroll indicator | 2s | ease-in-out (infinite) |
