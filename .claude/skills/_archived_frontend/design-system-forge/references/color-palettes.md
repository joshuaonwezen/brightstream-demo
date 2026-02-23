# Non-Generic Color Palettes

Curated color systems that avoid the typical AI-generated blue/purple defaults.

## Palette Selection Guide

### By Industry

| Industry | Recommended Palette | Reasoning |
|----------|-------------------|-----------|
| Finance/Banking | Forest, Slate, Navy | Trust, stability, security |
| Healthcare | Sage, Ocean, Warm Neutral | Calm, clean, approachable |
| E-commerce | Coral, Amber, Terracotta | Energy, warmth, action |
| SaaS/Tech | Indigo, Emerald, Slate | Modern, professional, distinctive |
| Creative/Design | Rose, Violet, Zinc | Expressive, sophisticated |
| Education | Teal, Sky, Warm Gray | Friendly, accessible, focused |

### By Mood

| Mood | Primary Colors | Neutral Base |
|------|---------------|--------------|
| Professional | Deep blues, forest greens | Cool grays (slate, zinc) |
| Friendly | Warm oranges, teals | Warm grays (stone, neutral) |
| Luxurious | Deep purples, golds | Near-blacks, warm whites |
| Energetic | Bright corals, yellows | Clean whites, light grays |
| Minimal | Single accent color | Heavy neutral usage |
| Bold | Saturated primaries | High contrast neutrals |

---

## Complete Palette Definitions

### Forest (Professional, Trustworthy)
```javascript
primary: {
  50: '#f0fdf4',
  100: '#dcfce7',
  200: '#bbf7d0',
  300: '#86efac',
  400: '#4ade80',
  500: '#22c55e',
  600: '#16a34a',
  700: '#15803d',
  800: '#166534',
  900: '#14532d',
  950: '#052e16',
},
```
**Pairs with:** Slate neutrals, amber accents

### Coral (Energetic, Warm)
```javascript
primary: {
  50: '#fff7ed',
  100: '#ffedd5',
  200: '#fed7aa',
  300: '#fdba74',
  400: '#fb923c',
  500: '#f97316',
  600: '#ea580c',
  700: '#c2410c',
  800: '#9a3412',
  900: '#7c2d12',
  950: '#431407',
},
```
**Pairs with:** Stone neutrals, teal accents

### Indigo (Modern Tech)
```javascript
primary: {
  50: '#eef2ff',
  100: '#e0e7ff',
  200: '#c7d2fe',
  300: '#a5b4fc',
  400: '#818cf8',
  500: '#6366f1',
  600: '#4f46e5',
  700: '#4338ca',
  800: '#3730a3',
  900: '#312e81',
  950: '#1e1b4b',
},
```
**Pairs with:** Zinc neutrals, emerald accents

### Teal (Balanced, Versatile)
```javascript
primary: {
  50: '#f0fdfa',
  100: '#ccfbf1',
  200: '#99f6e4',
  300: '#5eead4',
  400: '#2dd4bf',
  500: '#14b8a6',
  600: '#0d9488',
  700: '#0f766e',
  800: '#115e59',
  900: '#134e4a',
  950: '#042f2e',
},
```
**Pairs with:** Warm gray neutrals, rose accents

### Rose (Sophisticated, Creative)
```javascript
primary: {
  50: '#fff1f2',
  100: '#ffe4e6',
  200: '#fecdd3',
  300: '#fda4af',
  400: '#fb7185',
  500: '#f43f5e',
  600: '#e11d48',
  700: '#be123c',
  800: '#9f1239',
  900: '#881337',
  950: '#4c0519',
},
```
**Pairs with:** Zinc neutrals, amber accents

### Amber (Warm, Optimistic)
```javascript
primary: {
  50: '#fffbeb',
  100: '#fef3c7',
  200: '#fde68a',
  300: '#fcd34d',
  400: '#fbbf24',
  500: '#f59e0b',
  600: '#d97706',
  700: '#b45309',
  800: '#92400e',
  900: '#78350f',
  950: '#451a03',
},
```
**Pairs with:** Stone neutrals, indigo accents

### Emerald (Fresh, Growth)
```javascript
primary: {
  50: '#ecfdf5',
  100: '#d1fae5',
  200: '#a7f3d0',
  300: '#6ee7b7',
  400: '#34d399',
  500: '#10b981',
  600: '#059669',
  700: '#047857',
  800: '#065f46',
  900: '#064e3b',
  950: '#022c22',
},
```
**Pairs with:** Gray neutrals, violet accents

### Violet (Creative, Premium)
```javascript
primary: {
  50: '#f5f3ff',
  100: '#ede9fe',
  200: '#ddd6fe',
  300: '#c4b5fd',
  400: '#a78bfa',
  500: '#8b5cf6',
  600: '#7c3aed',
  700: '#6d28d9',
  800: '#5b21b6',
  900: '#4c1d95',
  950: '#2e1065',
},
```
**Pairs with:** Zinc neutrals, amber accents

---

## Neutral Palettes

### Slate (Cool, Professional)
```javascript
neutral: {
  50: '#f8fafc',
  100: '#f1f5f9',
  200: '#e2e8f0',
  300: '#cbd5e1',
  400: '#94a3b8',
  500: '#64748b',
  600: '#475569',
  700: '#334155',
  800: '#1e293b',
  900: '#0f172a',
  950: '#020617',
},
```

### Stone (Warm, Approachable)
```javascript
neutral: {
  50: '#fafaf9',
  100: '#f5f5f4',
  200: '#e7e5e4',
  300: '#d6d3d1',
  400: '#a8a29e',
  500: '#78716c',
  600: '#57534e',
  700: '#44403c',
  800: '#292524',
  900: '#1c1917',
  950: '#0c0a09',
},
```

### Zinc (Neutral, Modern)
```javascript
neutral: {
  50: '#fafafa',
  100: '#f4f4f5',
  200: '#e4e4e7',
  300: '#d4d4d8',
  400: '#a1a1aa',
  500: '#71717a',
  600: '#52525b',
  700: '#3f3f46',
  800: '#27272a',
  900: '#18181b',
  950: '#09090b',
},
```

---

## Semantic Colors (Universal)

Always include these regardless of primary palette:

```javascript
semantic: {
  success: {
    light: '#dcfce7',
    DEFAULT: '#22c55e',
    dark: '#15803d',
  },
  warning: {
    light: '#fef3c7',
    DEFAULT: '#f59e0b',
    dark: '#b45309',
  },
  error: {
    light: '#fee2e2',
    DEFAULT: '#ef4444',
    dark: '#b91c1c',
  },
  info: {
    light: '#dbeafe',
    DEFAULT: '#3b82f6',
    dark: '#1d4ed8',
  },
}
```

---

## Color Accessibility

### Contrast Requirements
- **Large text (18px+ or 14px bold):** 3:1 minimum
- **Normal text:** 4.5:1 minimum
- **UI components:** 3:1 minimum

### Safe Combinations
| Background | Text Color | Ratio |
|------------|-----------|-------|
| white | neutral-900 | 21:1 |
| neutral-50 | neutral-800 | 15:1 |
| neutral-100 | neutral-700 | 10:1 |
| primary-500 | white | varies |

### Testing Tools
- Check contrast: WebAIM Contrast Checker
- Simulate color blindness: Stark plugin for Figma
