# Typography Pairings Guide

Professional font combinations that avoid generic AI aesthetics.

## Pairing Principles

1. **Contrast in style, harmony in character** - Pair serif display with sans body, or geometric with humanist
2. **Limit to 2-3 fonts max** - Display, body, and optionally mono
3. **Match x-heights** - Fonts look better together when x-heights are similar

## Recommended Pairings

### Modern Professional
```css
--font-display: 'Inter', system-ui, sans-serif;
--font-body: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```
**Use for:** SaaS, dashboards, technical products
**Character:** Clean, neutral, highly readable

### Premium Editorial
```css
--font-display: 'Playfair Display', Georgia, serif;
--font-body: 'Source Sans 3', system-ui, sans-serif;
--font-mono: 'IBM Plex Mono', monospace;
```
**Use for:** Luxury brands, editorial, premium products
**Character:** Sophisticated, editorial, high-end

### Friendly Approachable
```css
--font-display: 'Plus Jakarta Sans', system-ui, sans-serif;
--font-body: 'Plus Jakarta Sans', system-ui, sans-serif;
--font-mono: 'Fira Code', monospace;
```
**Use for:** Consumer apps, startups, friendly brands
**Character:** Warm, approachable, modern

### Bold Technical
```css
--font-display: 'Space Grotesk', system-ui, sans-serif;
--font-body: 'Inter', system-ui, sans-serif;
--font-mono: 'Space Mono', monospace;
```
**Use for:** Developer tools, fintech, data products
**Character:** Technical, precise, contemporary

### Elegant Minimal
```css
--font-display: 'DM Sans', system-ui, sans-serif;
--font-body: 'DM Sans', system-ui, sans-serif;
--font-mono: 'DM Mono', monospace;
```
**Use for:** Design tools, creative agencies, portfolios
**Character:** Refined, geometric, elegant

### Corporate Trustworthy
```css
--font-display: 'IBM Plex Sans', system-ui, sans-serif;
--font-body: 'IBM Plex Sans', system-ui, sans-serif;
--font-mono: 'IBM Plex Mono', monospace;
```
**Use for:** Enterprise, finance, healthcare
**Character:** Professional, trustworthy, established

### Distinctive Modern
```css
--font-display: 'Cal Sans', 'Inter', sans-serif;
--font-body: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```
**Use for:** Modern SaaS, productivity tools
**Character:** Distinctive headings, clean body

### Humanist Warm
```css
--font-display: 'Outfit', system-ui, sans-serif;
--font-body: 'Nunito Sans', system-ui, sans-serif;
--font-mono: 'Source Code Pro', monospace;
```
**Use for:** Education, healthcare, community platforms
**Character:** Friendly, readable, humanist

## Typography Scale

### Standard Scale (1.25 ratio)
```
text-xs:   12px / 16px
text-sm:   14px / 20px
text-base: 16px / 24px
text-lg:   18px / 28px
text-xl:   20px / 28px
text-2xl:  24px / 32px
text-3xl:  30px / 36px
text-4xl:  36px / 40px
text-5xl:  48px / 48px
text-6xl:  60px / 60px
```

### Tight Scale (1.2 ratio) - For dense UIs
```
text-xs:   11px / 16px
text-sm:   13px / 18px
text-base: 15px / 22px
text-lg:   18px / 26px
text-xl:   22px / 28px
text-2xl:  26px / 32px
text-3xl:  31px / 36px
text-4xl:  37px / 40px
```

## Font Loading Strategy

```html
<!-- Preload critical fonts -->
<link rel="preload" href="/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin>

<!-- Font-display: swap for performance -->
<style>
@font-face {
  font-family: 'Inter';
  src: url('/fonts/inter-var.woff2') format('woff2');
  font-weight: 100 900;
  font-display: swap;
}
</style>
```

## Avoiding Generic Typography

| Generic Pattern | Better Alternative |
|----------------|-------------------|
| Only using Inter | Pair Inter body with distinctive display font |
| System fonts only | Add one custom font for personality |
| Same weight everywhere | Use weight contrast (400 body, 600 headings) |
| No letter-spacing | Tighten headings (-0.02em), normal body |
| Generic line-heights | Optimize: tighter for headings, looser for body |
