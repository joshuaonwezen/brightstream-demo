# Complete Figma to Tailwind Mapping

## Layout Properties

### Auto-Layout Direction
| Figma | Tailwind |
|-------|----------|
| Horizontal | `flex flex-row` |
| Vertical | `flex flex-col` |
| Wrap | Add `flex-wrap` |

### Auto-Layout Alignment (Primary Axis)
| Figma | Tailwind (Row) | Tailwind (Column) |
|-------|---------------|-------------------|
| Left/Top | `justify-start` | `justify-start` |
| Center | `justify-center` | `justify-center` |
| Right/Bottom | `justify-end` | `justify-end` |
| Space between | `justify-between` | `justify-between` |

### Auto-Layout Alignment (Cross Axis)
| Figma | Tailwind |
|-------|----------|
| Top | `items-start` |
| Center | `items-center` |
| Bottom | `items-end` |
| Baseline | `items-baseline` |
| Stretch | `items-stretch` |

### Gap (Item Spacing)
| Figma (px) | Tailwind |
|------------|----------|
| 0 | `gap-0` |
| 2 | `gap-0.5` |
| 4 | `gap-1` |
| 6 | `gap-1.5` |
| 8 | `gap-2` |
| 10 | `gap-2.5` |
| 12 | `gap-3` |
| 16 | `gap-4` |
| 20 | `gap-5` |
| 24 | `gap-6` |
| 32 | `gap-8` |
| 40 | `gap-10` |
| 48 | `gap-12` |

### Padding
| Figma | Tailwind |
|-------|----------|
| All: 16 | `p-4` |
| Vertical: 16, Horizontal: 24 | `py-4 px-6` |
| Top: 8 | `pt-2` |
| Left: 16, Right: 16 | `px-4` |
| Individual: 8, 16, 12, 20 | `pt-2 pr-4 pb-3 pl-5` |

---

## Sizing

### Width
| Figma | Tailwind |
|-------|----------|
| Fixed: 16px | `w-4` |
| Fixed: 200px | `w-[200px]` or `w-52` (208px) |
| Fill container | `w-full` |
| Hug contents | `w-fit` |
| Fill (flex child) | `flex-1` |

### Height
| Figma | Tailwind |
|-------|----------|
| Fixed: 40px | `h-10` |
| Fixed: 100px | `h-[100px]` |
| Fill container | `h-full` |
| Hug contents | `h-fit` |

### Min/Max Dimensions
| Figma | Tailwind |
|-------|----------|
| Min W: 200px | `min-w-[200px]` |
| Max W: 400px | `max-w-sm` (384px) or `max-w-md` (448px) |
| Min H: 100px | `min-h-[100px]` |
| Max H: 300px | `max-h-[300px]` |

### Common Max-Width Values
| Tailwind | Pixels |
|----------|--------|
| `max-w-xs` | 320px |
| `max-w-sm` | 384px |
| `max-w-md` | 448px |
| `max-w-lg` | 512px |
| `max-w-xl` | 576px |
| `max-w-2xl` | 672px |
| `max-w-3xl` | 768px |
| `max-w-4xl` | 896px |
| `max-w-5xl` | 1024px |
| `max-w-6xl` | 1152px |
| `max-w-7xl` | 1280px |

---

## Typography

### Font Size
| Figma (px) | Tailwind |
|------------|----------|
| 12 | `text-xs` |
| 14 | `text-sm` |
| 16 | `text-base` |
| 18 | `text-lg` |
| 20 | `text-xl` |
| 24 | `text-2xl` |
| 30 | `text-3xl` |
| 36 | `text-4xl` |
| 48 | `text-5xl` |
| 60 | `text-6xl` |

### Font Weight
| Figma | Tailwind |
|-------|----------|
| Thin (100) | `font-thin` |
| Light (300) | `font-light` |
| Regular (400) | `font-normal` |
| Medium (500) | `font-medium` |
| Semibold (600) | `font-semibold` |
| Bold (700) | `font-bold` |
| Extrabold (800) | `font-extrabold` |

### Line Height
| Figma | Tailwind |
|-------|----------|
| Auto | `leading-normal` (1.5) |
| 16px | `leading-4` |
| 20px | `leading-5` |
| 24px | `leading-6` |
| 28px | `leading-7` |
| 32px | `leading-8` |
| Tight (1.25) | `leading-tight` |
| Loose (2) | `leading-loose` |

### Letter Spacing
| Figma | Tailwind |
|-------|----------|
| -0.05em | `tracking-tighter` |
| -0.025em | `tracking-tight` |
| 0 | `tracking-normal` |
| 0.025em | `tracking-wide` |
| 0.05em | `tracking-wider` |
| 0.1em | `tracking-widest` |

### Text Align
| Figma | Tailwind |
|-------|----------|
| Left | `text-left` |
| Center | `text-center` |
| Right | `text-right` |
| Justify | `text-justify` |

---

## Colors & Effects

### Opacity
| Figma (%) | Tailwind |
|-----------|----------|
| 0% | `/0` or `opacity-0` |
| 5% | `/5` |
| 10% | `/10` |
| 20% | `/20` |
| 25% | `/25` |
| 50% | `/50` |
| 75% | `/75` |
| 100% | (default) |

### Border Radius
| Figma (px) | Tailwind |
|------------|----------|
| 0 | `rounded-none` |
| 2 | `rounded-sm` |
| 4 | `rounded` |
| 6 | `rounded-md` |
| 8 | `rounded-lg` |
| 12 | `rounded-xl` |
| 16 | `rounded-2xl` |
| 24 | `rounded-3xl` |
| Full | `rounded-full` |

### Border Width
| Figma | Tailwind |
|-------|----------|
| 0 | `border-0` |
| 1px | `border` |
| 2px | `border-2` |
| 4px | `border-4` |
| 8px | `border-8` |

### Shadows
| Figma Effect | Tailwind |
|--------------|----------|
| Small subtle shadow | `shadow-sm` |
| Default shadow | `shadow` |
| Medium shadow | `shadow-md` |
| Large shadow | `shadow-lg` |
| Extra large shadow | `shadow-xl` |
| Huge shadow | `shadow-2xl` |
| Inner shadow | `shadow-inner` |

### Blur
| Figma (px) | Tailwind |
|------------|----------|
| 4 | `blur-sm` |
| 8 | `blur` |
| 12 | `blur-md` |
| 16 | `blur-lg` |
| 24 | `blur-xl` |
| 40 | `blur-2xl` |

---

## Constraints (Absolute Positioning)

### Position Type
| Figma | Tailwind |
|-------|----------|
| Absolute | `absolute` |
| Fixed | `fixed` |
| Relative (parent) | `relative` |

### Constraints
| Figma Constraint | Tailwind |
|------------------|----------|
| Top | `top-0` |
| Right | `right-0` |
| Bottom | `bottom-0` |
| Left | `left-0` |
| Top + Bottom | `top-0 bottom-0` or `inset-y-0` |
| Left + Right | `left-0 right-0` or `inset-x-0` |
| All edges | `inset-0` |
| Center | `left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2` |

---

## Aspect Ratio

| Figma | Tailwind |
|-------|----------|
| 1:1 (Square) | `aspect-square` |
| 16:9 (Video) | `aspect-video` |
| 4:3 | `aspect-[4/3]` |
| 3:2 | `aspect-[3/2]` |
| Custom | `aspect-[width/height]` |

---

## Overflow

| Figma | Tailwind |
|-------|----------|
| Visible | `overflow-visible` |
| Hidden | `overflow-hidden` |
| Scroll | `overflow-scroll` |
| Auto | `overflow-auto` |
| Clip text | `truncate` or `line-clamp-N` |
