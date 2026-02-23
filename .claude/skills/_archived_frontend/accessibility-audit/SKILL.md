---
name: accessibility-audit
description: Audit and fix accessibility issues to achieve WCAG 2.1 AA compliance. Use when checking designs for accessibility, fixing a11y issues, implementing keyboard navigation, adding ARIA attributes, or ensuring inclusive design. Includes checklists, automated testing patterns, and common fixes for React/Tailwind applications.
---

# Accessibility Audit

Ensure your interfaces are usable by everyone through systematic accessibility checking and remediation.

## Quick Audit Checklist

### Perceivable
- [ ] All images have alt text (or alt="" for decorative)
- [ ] Color contrast meets 4.5:1 for text, 3:1 for large text
- [ ] Information not conveyed by color alone
- [ ] Text can be resized to 200% without loss
- [ ] Captions for video content
- [ ] Audio descriptions where needed

### Operable
- [ ] All functionality available via keyboard
- [ ] No keyboard traps
- [ ] Skip links for navigation
- [ ] Focus indicators visible
- [ ] No flashing content (3 flashes/sec max)
- [ ] Adequate time limits (or extendable)
- [ ] Descriptive page titles
- [ ] Focus order is logical

### Understandable
- [ ] Language declared in HTML
- [ ] Labels on all form inputs
- [ ] Error messages are helpful
- [ ] Consistent navigation
- [ ] No unexpected context changes

### Robust
- [ ] Valid HTML
- [ ] ARIA used correctly
- [ ] Compatible with assistive technology

## Color Contrast

### Minimum Requirements
| Element | Ratio | Example |
|---------|-------|---------|
| Normal text (<18px) | 4.5:1 | `text-neutral-700` on white |
| Large text (≥18px or ≥14px bold) | 3:1 | `text-neutral-600` on white |
| UI components | 3:1 | Button borders, form inputs |
| Graphical objects | 3:1 | Icons, charts |

### Tailwind Safe Combinations
```tsx
// On white background
<p className="text-neutral-900">Highest contrast - 21:1</p>
<p className="text-neutral-700">Safe for body - 8:1</p>
<p className="text-neutral-600">Safe for large text - 5:1</p>
<p className="text-neutral-500">Risky for small text - 4:1</p>

// On neutral-50 background
<p className="text-neutral-800">Safe for body</p>
<p className="text-neutral-600">Safe for large text</p>

// Primary colors on white
<p className="text-primary-700">Usually safe</p>
<p className="text-primary-600">Check contrast</p>
<p className="text-primary-500">Often fails</p>
```

### Fixing Low Contrast
```tsx
// Before: Fails contrast
<p className="text-neutral-400">Low contrast text</p>

// After: Passes
<p className="text-neutral-600">Sufficient contrast text</p>

// For placeholder text (reduced requirement)
<input placeholder="Search..." className="placeholder:text-neutral-500" />
```

## Keyboard Navigation

### Focus Indicators
```tsx
// Global focus styles (in CSS)
@layer base {
  *:focus-visible {
    @apply outline-none ring-2 ring-primary-500 ring-offset-2;
  }
}

// Component-specific focus
<button className="
  focus:outline-none
  focus-visible:ring-2
  focus-visible:ring-primary-500
  focus-visible:ring-offset-2
">

// For dark backgrounds
<button className="
  focus-visible:ring-2
  focus-visible:ring-white
  focus-visible:ring-offset-2
  focus-visible:ring-offset-neutral-900
">
```

### Skip Links
```tsx
// Add at the very start of body
<a
  href="#main-content"
  className="
    sr-only focus:not-sr-only
    focus:absolute focus:top-4 focus:left-4
    focus:z-50 focus:px-4 focus:py-2
    focus:bg-primary-600 focus:text-white
    focus:rounded-lg
  "
>
  Skip to main content
</a>

// Target element
<main id="main-content" tabIndex={-1}>
  {/* Page content */}
</main>
```

### Focus Management
```tsx
// Modal: trap focus and return on close
function Modal({ open, onClose, children }) {
  const closeButtonRef = useRef(null);
  const previousActiveElement = useRef(null);

  useEffect(() => {
    if (open) {
      previousActiveElement.current = document.activeElement;
      closeButtonRef.current?.focus();
    } else {
      previousActiveElement.current?.focus();
    }
  }, [open]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <button ref={closeButtonRef} onClick={onClose}>Close</button>
      {children}
    </div>
  );
}

// After dynamic content: announce to screen readers
<div aria-live="polite" aria-atomic="true">
  {statusMessage}
</div>
```

## ARIA Patterns

### Buttons
```tsx
// Icon-only button
<button aria-label="Close menu">
  <XIcon className="h-5 w-5" aria-hidden="true" />
</button>

// Toggle button
<button
  aria-pressed={isPressed}
  onClick={() => setIsPressed(!isPressed)}
>
  {isPressed ? 'On' : 'Off'}
</button>

// Loading button
<button disabled={isLoading} aria-busy={isLoading}>
  {isLoading ? (
    <>
      <Spinner className="h-4 w-4 mr-2" aria-hidden="true" />
      <span>Loading...</span>
    </>
  ) : (
    'Submit'
  )}
</button>
```

### Forms
```tsx
// Input with label
<div>
  <label htmlFor="email" className="block text-sm font-medium">
    Email address
  </label>
  <input
    id="email"
    type="email"
    aria-describedby="email-hint email-error"
    aria-invalid={hasError}
    className={hasError ? 'border-error-500' : ''}
  />
  <p id="email-hint" className="text-sm text-neutral-500">
    We'll never share your email
  </p>
  {hasError && (
    <p id="email-error" className="text-sm text-error-600" role="alert">
      Please enter a valid email
    </p>
  )}
</div>

// Required field
<label htmlFor="name">
  Name <span aria-hidden="true">*</span>
  <span className="sr-only">(required)</span>
</label>
<input id="name" required aria-required="true" />

// Form with fieldset
<fieldset>
  <legend className="text-lg font-semibold">Shipping Address</legend>
  {/* Form fields */}
</fieldset>
```

### Navigation
```tsx
// Main navigation
<nav aria-label="Main navigation">
  <ul role="list">
    <li><a href="/" aria-current={isHome ? 'page' : undefined}>Home</a></li>
    <li><a href="/products">Products</a></li>
  </ul>
</nav>

// Breadcrumb
<nav aria-label="Breadcrumb">
  <ol role="list" className="flex items-center gap-2">
    <li>
      <a href="/">Home</a>
    </li>
    <li aria-hidden="true">/</li>
    <li>
      <a href="/products">Products</a>
    </li>
    <li aria-hidden="true">/</li>
    <li>
      <a href="/products/shoes" aria-current="page">Shoes</a>
    </li>
  </ol>
</nav>

// Mobile menu
<button
  aria-expanded={menuOpen}
  aria-controls="mobile-menu"
  aria-label={menuOpen ? 'Close menu' : 'Open menu'}
>
  <MenuIcon aria-hidden="true" />
</button>
<nav id="mobile-menu" aria-label="Mobile navigation" hidden={!menuOpen}>
  {/* Menu content */}
</nav>
```

### Modals & Dialogs
```tsx
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
  aria-describedby="modal-description"
>
  <h2 id="modal-title">Confirm Delete</h2>
  <p id="modal-description">
    Are you sure you want to delete this item? This action cannot be undone.
  </p>
  <button>Cancel</button>
  <button>Delete</button>
</div>
```

### Tabs
```tsx
<div>
  <div role="tablist" aria-label="Account settings">
    <button
      role="tab"
      id="tab-profile"
      aria-selected={activeTab === 'profile'}
      aria-controls="panel-profile"
      tabIndex={activeTab === 'profile' ? 0 : -1}
    >
      Profile
    </button>
    <button
      role="tab"
      id="tab-security"
      aria-selected={activeTab === 'security'}
      aria-controls="panel-security"
      tabIndex={activeTab === 'security' ? 0 : -1}
    >
      Security
    </button>
  </div>
  <div
    role="tabpanel"
    id="panel-profile"
    aria-labelledby="tab-profile"
    hidden={activeTab !== 'profile'}
  >
    {/* Profile content */}
  </div>
  <div
    role="tabpanel"
    id="panel-security"
    aria-labelledby="tab-security"
    hidden={activeTab !== 'security'}
  >
    {/* Security content */}
  </div>
</div>
```

### Live Regions
```tsx
// Polite announcement (waits for pause)
<div aria-live="polite" aria-atomic="true">
  {notification}
</div>

// Assertive announcement (interrupts)
<div aria-live="assertive" role="alert">
  {errorMessage}
</div>

// Status updates
<div role="status" aria-live="polite">
  {`${results.length} results found`}
</div>

// Loading indicator
<div aria-live="polite" aria-busy={isLoading}>
  {isLoading ? 'Loading...' : 'Content loaded'}
</div>
```

## Images & Icons

### Alt Text Guidelines
```tsx
// Informative image
<img src="chart.png" alt="Sales increased 25% from Q1 to Q2" />

// Decorative image
<img src="decoration.png" alt="" />

// Linked image
<a href="/products">
  <img src="product.jpg" alt="View all products" />
</a>

// Image with adjacent text
<figure>
  <img src="photo.jpg" alt="" /> {/* Empty alt, caption provides context */}
  <figcaption>Team photo at annual retreat 2024</figcaption>
</figure>
```

### Icon Accessibility
```tsx
// Decorative icon (with text)
<button>
  <PlusIcon className="h-5 w-5" aria-hidden="true" />
  Add item
</button>

// Meaningful icon (no text)
<button aria-label="Add to favorites">
  <HeartIcon className="h-5 w-5" aria-hidden="true" />
</button>

// Icon conveying status
<span className="flex items-center gap-2">
  <CheckCircleIcon className="h-5 w-5 text-success-500" aria-hidden="true" />
  <span>Complete</span>
</span>
```

## Screen Reader Utilities

### Tailwind SR-Only Classes
```tsx
// Visually hidden but accessible
<span className="sr-only">Opens in new tab</span>

// Show only on focus (skip links)
<a className="sr-only focus:not-sr-only">Skip to content</a>
```

### Custom SR Utilities
```tsx
// Add to your CSS
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.not-sr-only {
  position: static;
  width: auto;
  height: auto;
  padding: 0;
  margin: 0;
  overflow: visible;
  clip: auto;
  white-space: normal;
}
```

## Testing Tools

### Automated Testing
```bash
# axe-core for React
npm install @axe-core/react

# In development entry point
if (process.env.NODE_ENV === 'development') {
  import('@axe-core/react').then(axe => {
    axe.default(React, ReactDOM, 1000);
  });
}

# ESLint plugin
npm install eslint-plugin-jsx-a11y
```

### Manual Testing Checklist
1. **Keyboard-only navigation**: Unplug mouse, use Tab/Shift+Tab/Enter/Space/Arrows
2. **Screen reader testing**: VoiceOver (Mac), NVDA (Windows), or browser extensions
3. **Zoom to 200%**: Check layout doesn't break
4. **High contrast mode**: Windows high contrast, browser extensions
5. **Reduced motion**: `prefers-reduced-motion` media query

### Browser DevTools
```tsx
// Chrome: Lighthouse accessibility audit
// Firefox: Accessibility Inspector
// Edge: Accessibility tree viewer

// Check color contrast in DevTools
// Inspect element → Styles → color → contrast ratio tooltip
```

## Common Fixes

### Missing Form Labels
```tsx
// Before
<input type="email" placeholder="Email" />

// After
<label>
  <span className="sr-only">Email address</span>
  <input type="email" placeholder="Email" />
</label>
// Or
<label htmlFor="email" className="sr-only">Email</label>
<input id="email" type="email" placeholder="Email" />
```

### Non-Interactive Elements as Buttons
```tsx
// Before
<div onClick={handleClick}>Click me</div>

// After
<button type="button" onClick={handleClick}>Click me</button>

// If must use div
<div
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => e.key === 'Enter' && handleClick()}
>
  Click me
</div>
```

### Missing Heading Hierarchy
```tsx
// Before (skips h2)
<h1>Page Title</h1>
<h3>Section</h3>

// After
<h1>Page Title</h1>
<h2>Section</h2>
```

## Motion & Animation

### Respecting User Preferences
```tsx
// In Tailwind
<div className="motion-safe:animate-bounce motion-reduce:animate-none">

// In CSS
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

// In JavaScript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```
