---
name: figma-to-react
description: Convert Figma designs to production-ready React components with Tailwind CSS. Use when translating Figma exports, mockups, or design specifications into code. Handles auto-layout to flexbox/grid conversion, variant mapping to props, and maintains design fidelity. Supports Figma Dev Mode exports, copy-pasted layers, and design descriptions.
---

# Figma to React

Transform Figma designs into production-ready React components with Tailwind CSS, maintaining design fidelity while producing clean, maintainable code.

## Input Formats Supported

1. **Figma Dev Mode CSS** - Copy CSS from Figma Dev Mode
2. **Layer descriptions** - Describe the component structure
3. **Screenshots** - Visual reference with descriptions
4. **Design tokens** - Figma variables/tokens export

## Conversion Workflow

### Step 1: Analyze the Design

Before writing code, identify:
- Component structure (parent/child relationships)
- Layout type (flex row, flex column, grid, absolute)
- Interactive states (hover, active, focus, disabled)
- Responsive behavior (breakpoints, scaling)
- Dynamic content (text length, image ratios)

### Step 2: Map Figma to Tailwind

#### Auto-Layout → Flexbox/Grid

| Figma Property | Tailwind Class |
|---------------|----------------|
| Auto-layout horizontal | `flex flex-row` |
| Auto-layout vertical | `flex flex-col` |
| Gap: 16 | `gap-4` |
| Padding: 16 | `p-4` |
| Padding: 16, 24 (v, h) | `py-4 px-6` |
| Align: center | `items-center` |
| Justify: space-between | `justify-between` |
| Wrap | `flex-wrap` |

#### Sizing → Tailwind

| Figma Property | Tailwind Class |
|---------------|----------------|
| Width: Fixed 200px | `w-[200px]` or closest (`w-52`) |
| Width: Fill | `w-full` or `flex-1` |
| Width: Hug | `w-fit` |
| Height: Fixed 48px | `h-12` |
| Min width: 100px | `min-w-[100px]` |
| Max width: 400px | `max-w-md` |

#### Typography → Tailwind

| Figma Property | Tailwind Class |
|---------------|----------------|
| Font size: 16px | `text-base` |
| Font weight: 600 | `font-semibold` |
| Line height: 24px | `leading-6` |
| Letter spacing: -0.02em | `tracking-tight` |
| Text align: center | `text-center` |

#### Colors → Tailwind

| Figma Property | Tailwind Approach |
|---------------|-------------------|
| Fill: #3B82F6 | Map to semantic: `bg-primary-500` |
| Fill: rgba(0,0,0,0.5) | `bg-black/50` |
| Stroke: #E5E7EB | `border-neutral-200` |

#### Effects → Tailwind

| Figma Property | Tailwind Class |
|---------------|----------------|
| Drop shadow (sm) | `shadow-sm` |
| Drop shadow (md) | `shadow-md` |
| Inner shadow | `shadow-inner` |
| Blur: 8px | `blur-sm` |
| Border radius: 8px | `rounded-lg` |

### Step 3: Generate Component

#### Component Structure Template

```tsx
interface ComponentNameProps {
  // Props derived from Figma variants
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  // Content props
  children?: React.ReactNode;
  // Event handlers
  onClick?: () => void;
}

export function ComponentName({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
}: ComponentNameProps) {
  return (
    <div className={cn(
      // Base styles (always applied)
      'flex items-center rounded-lg transition-colors',
      // Variant styles
      variants[variant],
      // Size styles
      sizes[size],
    )}>
      {children}
    </div>
  );
}
```

#### Handling Variants

Map Figma component variants to React props:

```tsx
// Figma variants: Type=Primary, Type=Secondary, Type=Ghost
const variants = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700',
  secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200',
  ghost: 'bg-transparent text-neutral-600 hover:bg-neutral-100',
};

// Figma variants: Size=Small, Size=Medium, Size=Large
const sizes = {
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
};
```

### Step 4: Handle Complex Patterns

#### Absolute Positioning
```tsx
// Figma: Constraints - Top, Right
<div className="absolute top-0 right-0">
  {/* Badge or close button */}
</div>
```

#### Responsive from Figma Breakpoints
```tsx
// Mobile frame (375px) vs Desktop frame (1440px)
<div className="flex flex-col md:flex-row gap-4 md:gap-8">
  <div className="w-full md:w-1/2">{/* Content */}</div>
  <div className="w-full md:w-1/2">{/* Content */}</div>
</div>
```

#### Image Handling
```tsx
// Figma: Image with fill mode
<div className="relative aspect-video overflow-hidden rounded-lg">
  <img
    src={src}
    alt={alt}
    className="absolute inset-0 h-full w-full object-cover"
  />
</div>
```

## Common Figma Patterns

### Card Component
```tsx
// Figma: Auto-layout vertical, padding 24, gap 16, corner radius 12, shadow
export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 p-6 bg-white rounded-xl shadow-sm">
      {children}
    </div>
  );
}
```

### List Item
```tsx
// Figma: Auto-layout horizontal, space-between, center aligned, padding 12 16
export function ListItem({ icon, label, value }: ListItemProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm text-neutral-900">{label}</span>
      </div>
      <span className="text-sm text-neutral-500">{value}</span>
    </div>
  );
}
```

### Button with Icon
```tsx
// Figma: Auto-layout horizontal, gap 8, padding 12 16
export function Button({ icon, children }: ButtonProps) {
  return (
    <button className="inline-flex items-center gap-2 px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
      {icon}
      {children}
    </button>
  );
}
```

## Quality Checklist

Before delivering converted components:

- [ ] Semantic HTML (button for actions, nav for navigation, etc.)
- [ ] Proper TypeScript types for all props
- [ ] Hover/focus/active states implemented
- [ ] Responsive behavior defined or noted
- [ ] Colors mapped to design system tokens (not hardcoded hex)
- [ ] Spacing uses Tailwind scale (not arbitrary values when possible)
- [ ] Component is composable (accepts children, className prop)
- [ ] Accessibility attributes (aria-label, role, etc.)

## References

- [references/figma-tailwind-mapping.md](references/figma-tailwind-mapping.md) - Complete property mapping
- [references/common-patterns.md](references/common-patterns.md) - Frequently converted patterns
