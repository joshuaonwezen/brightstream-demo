---
name: responsive-architect
description: Master responsive web design with advanced breakpoint strategies, fluid typography, container queries, and adaptive layouts. Use when building responsive components, implementing mobile-first designs, handling complex responsive behavior, or optimizing layouts for different screen sizes. Automatically applied alongside figma-to-react conversions.
---

# Responsive Architect

Build truly responsive interfaces that adapt elegantly across all screen sizes using modern CSS techniques and Tailwind's responsive utilities.

## Core Philosophy

1. **Mobile-first**: Start with mobile, enhance for larger screens
2. **Content-driven breakpoints**: Break when content breaks, not at device widths
3. **Fluid over fixed**: Use fluid sizing where appropriate
4. **Component-level responsibility**: Each component owns its responsive behavior

## Tailwind Breakpoints

### Default Breakpoints
```javascript
// tailwind.config.js
screens: {
  'sm': '640px',   // Landscape phones
  'md': '768px',   // Tablets
  'lg': '1024px',  // Laptops
  'xl': '1280px',  // Desktops
  '2xl': '1536px', // Large screens
}
```

### Custom Breakpoints (Recommended)
```javascript
screens: {
  'xs': '475px',   // Large phones
  'sm': '640px',   // Landscape phones
  'md': '768px',   // Tablets
  'lg': '1024px',  // Laptops
  'xl': '1280px',  // Desktops
  '2xl': '1440px', // Large desktops
  '3xl': '1920px', // Full HD+
}
```

### Using Breakpoints
```tsx
// Mobile-first: base styles, then override at breakpoints
<div className="
  px-4          // Mobile: 16px padding
  sm:px-6       // 640px+: 24px padding
  lg:px-8       // 1024px+: 32px padding
">

// Stack on mobile, row on tablet+
<div className="flex flex-col md:flex-row">

// Different grid columns per breakpoint
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
```

## Layout Patterns

### Container Strategy
```tsx
// Centered container with responsive padding
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
  {/* Content */}
</div>

// Full-bleed with inner container
<section className="bg-neutral-100">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
    {/* Content */}
  </div>
</section>
```

### Responsive Grid
```tsx
// Product grid: 1 → 2 → 3 → 4 columns
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
  {products.map(product => <ProductCard key={product.id} {...product} />)}
</div>

// Dashboard grid: sidebar + main
<div className="flex flex-col lg:flex-row">
  <aside className="w-full lg:w-64 lg:shrink-0">
    {/* Sidebar: full width on mobile, fixed width on desktop */}
  </aside>
  <main className="flex-1 min-w-0">
    {/* Main content: fills remaining space */}
  </main>
</div>
```

### Responsive Stack
```tsx
// Vertical on mobile, horizontal on tablet+
<div className="flex flex-col sm:flex-row gap-4 sm:gap-6 sm:items-center">
  <div className="flex-1">{/* Content A */}</div>
  <div className="flex-1">{/* Content B */}</div>
</div>

// Reverse order on mobile
<div className="flex flex-col-reverse sm:flex-row">
  <div>{/* Appears second on mobile, first on desktop */}</div>
  <div>{/* Appears first on mobile, second on desktop */}</div>
</div>
```

## Fluid Typography

### Clamp-based Fluid Sizes
```javascript
// tailwind.config.js
fontSize: {
  // Fluid display sizes
  'display-lg': ['clamp(2.5rem, 5vw + 1rem, 4.5rem)', { lineHeight: '1.1' }],
  'display-md': ['clamp(2rem, 4vw + 1rem, 3.5rem)', { lineHeight: '1.15' }],
  'display-sm': ['clamp(1.5rem, 3vw + 0.5rem, 2.5rem)', { lineHeight: '1.2' }],

  // Fluid body sizes
  'body-lg': ['clamp(1.125rem, 1vw + 0.5rem, 1.25rem)', { lineHeight: '1.6' }],
  'body-md': ['clamp(1rem, 0.5vw + 0.75rem, 1.125rem)', { lineHeight: '1.6' }],
}
```

### Usage
```tsx
// Hero heading: scales from 40px to 72px
<h1 className="text-display-lg font-bold tracking-tight">
  Build something amazing
</h1>

// Alternative: Tailwind responsive classes
<h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
  Build something amazing
</h1>
```

## Component Patterns

### Responsive Card
```tsx
export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="
      p-4 sm:p-6          // Responsive padding
      rounded-lg sm:rounded-xl  // Responsive radius
      bg-white
      shadow-sm hover:shadow-md
      transition-shadow
    ">
      {children}
    </div>
  );
}
```

### Responsive Navigation
```tsx
export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="relative">
      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-6">
        <NavLink href="/">Home</NavLink>
        <NavLink href="/features">Features</NavLink>
        <NavLink href="/pricing">Pricing</NavLink>
      </div>

      {/* Mobile menu button */}
      <button
        className="md:hidden p-2"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <MenuIcon className="h-6 w-6" />
      </button>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 md:hidden bg-white border-t shadow-lg">
          <div className="flex flex-col py-4">
            <MobileNavLink href="/">Home</MobileNavLink>
            <MobileNavLink href="/features">Features</MobileNavLink>
            <MobileNavLink href="/pricing">Pricing</MobileNavLink>
          </div>
        </div>
      )}
    </nav>
  );
}
```

### Responsive Table
```tsx
// Option 1: Horizontal scroll on mobile
<div className="overflow-x-auto -mx-4 sm:mx-0">
  <div className="inline-block min-w-full align-middle">
    <table className="min-w-full">
      {/* Standard table markup */}
    </table>
  </div>
</div>

// Option 2: Card layout on mobile
<div className="hidden sm:block">
  <Table>{/* Desktop table */}</Table>
</div>
<div className="sm:hidden space-y-4">
  {data.map(item => (
    <MobileCard key={item.id} item={item} />
  ))}
</div>
```

### Responsive Modal
```tsx
export function Modal({ children, onClose }: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Content */}
      <div className="
        relative
        w-full sm:max-w-lg
        max-h-[90vh]
        bg-white
        rounded-t-2xl sm:rounded-2xl  // Bottom sheet on mobile
        overflow-hidden
      ">
        {children}
      </div>
    </div>
  );
}
```

## Container Queries

### Setup
```javascript
// tailwind.config.js
plugins: [
  require('@tailwindcss/container-queries'),
],
```

### Usage
```tsx
// Card that responds to its container, not viewport
<div className="@container">
  <div className="flex flex-col @md:flex-row gap-4">
    <img className="w-full @md:w-48 aspect-video object-cover rounded-lg" />
    <div className="flex-1">
      <h3 className="text-lg @lg:text-xl font-semibold">{title}</h3>
      <p className="text-sm @lg:text-base text-neutral-600">{description}</p>
    </div>
  </div>
</div>
```

## Spacing Scale by Breakpoint

### Recommended Spacing
| Element | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| Page padding | 16px (`px-4`) | 24px (`px-6`) | 32px (`px-8`) |
| Section gap | 48px (`py-12`) | 64px (`py-16`) | 96px (`py-24`) |
| Card padding | 16px (`p-4`) | 24px (`p-6`) | 24px (`p-6`) |
| Grid gap | 16px (`gap-4`) | 24px (`gap-6`) | 32px (`gap-8`) |
| Component gap | 12px (`gap-3`) | 16px (`gap-4`) | 16px (`gap-4`) |

## Hide/Show Utilities

```tsx
// Hide on mobile, show on tablet+
<div className="hidden md:block">Desktop only</div>

// Show on mobile, hide on tablet+
<div className="md:hidden">Mobile only</div>

// Hide on mobile and large screens
<div className="hidden sm:block xl:hidden">Tablet/laptop only</div>
```

## Testing Checklist

- [ ] Test at 320px (small phones)
- [ ] Test at 375px (iPhone standard)
- [ ] Test at 414px (iPhone Plus/Max)
- [ ] Test at 768px (iPad portrait)
- [ ] Test at 1024px (iPad landscape / small laptop)
- [ ] Test at 1280px (laptop)
- [ ] Test at 1440px+ (desktop)
- [ ] Test with zoom (125%, 150%)
- [ ] Test with large text (accessibility)
