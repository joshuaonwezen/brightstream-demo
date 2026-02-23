# Component Specifications

Detailed specifications for core UI components. Use as reference when building component libraries.

## Table of Contents
- [Button](#button)
- [Input](#input)
- [Card](#card)
- [Badge](#badge)
- [Avatar](#avatar)
- [Modal](#modal)
- [Dropdown](#dropdown)
- [Tabs](#tabs)
- [Table](#table)
- [Alert](#alert)

---

## Button

### Variants
| Variant | Use Case | Background | Text |
|---------|----------|------------|------|
| Primary | Main actions | primary-600 | white |
| Secondary | Alternative actions | transparent | primary-600 |
| Outline | Tertiary actions | transparent + border | neutral-700 |
| Ghost | Subtle actions | transparent | neutral-600 |
| Destructive | Dangerous actions | error-600 | white |

### Sizes
```jsx
// Size tokens
const sizes = {
  xs: 'h-7 px-2 text-xs gap-1',
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-11 px-6 text-base gap-2',
  xl: 'h-12 px-8 text-base gap-2.5',
};
```

### States
```jsx
// State classes
const states = {
  default: '',
  hover: 'hover:bg-primary-700',
  active: 'active:bg-primary-800',
  focus: 'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
  disabled: 'disabled:opacity-50 disabled:cursor-not-allowed',
  loading: 'cursor-wait',
};
```

### Full Implementation
```jsx
const Button = ({ variant = 'primary', size = 'md', children, ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-150';

  return (
    <button className={cn(baseStyles, variants[variant], sizes[size])} {...props}>
      {children}
    </button>
  );
};
```

---

## Input

### Variants
| Variant | Use Case |
|---------|----------|
| Default | Standard text input |
| With Icon | Search, email, etc. |
| With Addon | URL prefix, currency |
| Textarea | Multi-line text |

### Sizes
```jsx
const sizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-3 text-sm',
  lg: 'h-12 px-4 text-base',
};
```

### States
```jsx
const states = {
  default: 'border-neutral-300 bg-white',
  hover: 'hover:border-neutral-400',
  focus: 'focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20',
  error: 'border-error-500 focus:border-error-500 focus:ring-error-500/20',
  disabled: 'bg-neutral-100 cursor-not-allowed opacity-60',
};
```

### Full Implementation
```jsx
const Input = ({ size = 'md', error, className, ...props }) => {
  return (
    <input
      className={cn(
        'w-full rounded-lg border outline-none transition-colors',
        sizes[size],
        error ? states.error : states.default,
        states.hover,
        states.focus,
        props.disabled && states.disabled,
        className
      )}
      {...props}
    />
  );
};
```

---

## Card

### Variants
| Variant | Styling |
|---------|---------|
| Default | White bg, subtle shadow |
| Bordered | White bg, border, no shadow |
| Elevated | White bg, prominent shadow |
| Interactive | Hover state, cursor pointer |

### Structure
```jsx
// Card anatomy
<Card>
  <CardHeader>
    <CardTitle />
    <CardDescription />
  </CardHeader>
  <CardContent />
  <CardFooter />
</Card>
```

### Specifications
```jsx
const cardStyles = {
  base: 'rounded-xl bg-white',
  default: 'shadow-sm',
  bordered: 'border border-neutral-200',
  elevated: 'shadow-lg',
  interactive: 'hover:shadow-md transition-shadow cursor-pointer',
};

const cardPadding = {
  header: 'px-6 pt-6 pb-0',
  content: 'px-6 py-4',
  footer: 'px-6 pb-6 pt-0',
};
```

---

## Badge

### Variants
```jsx
const variants = {
  default: 'bg-neutral-100 text-neutral-700',
  primary: 'bg-primary-100 text-primary-700',
  success: 'bg-success-100 text-success-700',
  warning: 'bg-warning-100 text-warning-700',
  error: 'bg-error-100 text-error-700',
  outline: 'border border-neutral-300 text-neutral-700 bg-transparent',
};
```

### Sizes
```jsx
const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-0.5 text-sm',
  lg: 'px-3 py-1 text-sm',
};
```

### Specifications
```jsx
const Badge = ({ variant = 'default', size = 'md', children }) => (
  <span className={cn(
    'inline-flex items-center font-medium rounded-full',
    variants[variant],
    sizes[size]
  )}>
    {children}
  </span>
);
```

---

## Avatar

### Sizes
```jsx
const sizes = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
  '2xl': 'h-20 w-20 text-xl',
};
```

### Variants
| Variant | Use Case |
|---------|----------|
| Image | User has profile photo |
| Initials | Fallback with user initials |
| Icon | Generic user representation |

### Specifications
```jsx
const Avatar = ({ src, alt, fallback, size = 'md' }) => (
  <div className={cn(
    'relative rounded-full overflow-hidden bg-neutral-200',
    sizes[size]
  )}>
    {src ? (
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    ) : (
      <span className="flex h-full w-full items-center justify-center font-medium text-neutral-600">
        {fallback}
      </span>
    )}
  </div>
);
```

---

## Modal

### Sizes
```jsx
const sizes = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  full: 'max-w-[calc(100vw-2rem)]',
};
```

### Structure
```jsx
// Modal anatomy
<Modal>
  <ModalOverlay />  {/* Backdrop */}
  <ModalContent>
    <ModalHeader>
      <ModalTitle />
      <ModalClose />
    </ModalHeader>
    <ModalBody />
    <ModalFooter />
  </ModalContent>
</Modal>
```

### Specifications
```jsx
const modalStyles = {
  overlay: 'fixed inset-0 bg-black/50 backdrop-blur-sm',
  content: 'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-xl',
  header: 'flex items-center justify-between px-6 py-4 border-b border-neutral-200',
  body: 'px-6 py-4',
  footer: 'flex items-center justify-end gap-3 px-6 py-4 border-t border-neutral-200',
};
```

---

## Dropdown

### Specifications
```jsx
const dropdownStyles = {
  trigger: 'inline-flex items-center justify-between',
  content: 'absolute z-50 min-w-[8rem] overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-lg',
  item: 'relative flex cursor-pointer select-none items-center px-3 py-2 text-sm hover:bg-neutral-100 focus:bg-neutral-100 outline-none',
  separator: 'h-px bg-neutral-200 my-1',
  label: 'px-3 py-2 text-xs font-semibold text-neutral-500',
};
```

### Animation
```jsx
const animation = {
  enter: 'animate-in fade-in-0 zoom-in-95',
  exit: 'animate-out fade-out-0 zoom-out-95',
  duration: 'duration-150',
};
```

---

## Tabs

### Variants
| Variant | Style |
|---------|-------|
| Default | Underline indicator |
| Pills | Filled background |
| Bordered | Box with border |

### Specifications
```jsx
const tabStyles = {
  list: 'flex border-b border-neutral-200',
  trigger: {
    base: 'px-4 py-2 text-sm font-medium transition-colors',
    inactive: 'text-neutral-600 hover:text-neutral-900',
    active: 'text-primary-600 border-b-2 border-primary-600 -mb-px',
  },
  content: 'py-4',
};

const pillTabStyles = {
  list: 'flex gap-1 p-1 bg-neutral-100 rounded-lg',
  trigger: {
    base: 'px-4 py-2 text-sm font-medium rounded-md transition-colors',
    inactive: 'text-neutral-600 hover:text-neutral-900',
    active: 'bg-white text-neutral-900 shadow-sm',
  },
};
```

---

## Table

### Specifications
```jsx
const tableStyles = {
  wrapper: 'w-full overflow-auto',
  table: 'w-full caption-bottom text-sm',
  header: 'border-b border-neutral-200',
  headerCell: 'h-12 px-4 text-left align-middle font-medium text-neutral-500',
  body: '[&_tr:last-child]:border-0',
  row: 'border-b border-neutral-200 transition-colors hover:bg-neutral-50',
  cell: 'p-4 align-middle',
};
```

### Row States
```jsx
const rowStates = {
  default: 'hover:bg-neutral-50',
  selected: 'bg-primary-50',
  disabled: 'opacity-50 pointer-events-none',
};
```

---

## Alert

### Variants
```jsx
const variants = {
  default: {
    container: 'bg-neutral-50 border-neutral-200 text-neutral-800',
    icon: 'text-neutral-600',
  },
  success: {
    container: 'bg-success-50 border-success-200 text-success-800',
    icon: 'text-success-600',
  },
  warning: {
    container: 'bg-warning-50 border-warning-200 text-warning-800',
    icon: 'text-warning-600',
  },
  error: {
    container: 'bg-error-50 border-error-200 text-error-800',
    icon: 'text-error-600',
  },
  info: {
    container: 'bg-info-50 border-info-200 text-info-800',
    icon: 'text-info-600',
  },
};
```

### Specifications
```jsx
const Alert = ({ variant = 'default', title, children }) => (
  <div className={cn(
    'relative w-full rounded-lg border p-4',
    variants[variant].container
  )}>
    {title && <h5 className="mb-1 font-medium">{title}</h5>}
    <div className="text-sm">{children}</div>
  </div>
);
```
