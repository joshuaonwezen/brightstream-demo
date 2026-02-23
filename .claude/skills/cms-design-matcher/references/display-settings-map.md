# Complete Display Settings to CSS Mapping

This reference maps all CMS display settings to their corresponding CSS/Tailwind classes.

## Section Settings

### gridWidth
Controls the maximum width and horizontal padding of the section content.

| CMS Value | CSS Classes | Visual Effect |
|-----------|-------------|---------------|
| `default` | `container mx-auto px-4 sm:px-6 lg:px-8` | Centered container with responsive padding |
| `full` | `w-full` | Full viewport width, no max-width |
| `wide` | `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` | Wide container (1280px max) |
| `narrow` | `max-w-4xl mx-auto px-4 sm:px-6 lg:px-8` | Narrow container (896px max) |

**Source:** `src/cms/compositions/Section/SectionHelper.ts` - `getSectionStyles()`

### vSpacing
Controls vertical padding (top and bottom) of the section.

| CMS Value | CSS Classes | Visual Effect |
|-----------|-------------|---------------|
| `default` | `py-16 lg:py-20` | 64px mobile, 80px desktop |
| `small` | `py-8 lg:py-12` | 32px mobile, 48px desktop |
| `large` | `py-24 lg:py-32` | 96px mobile, 128px desktop |
| `none` | `py-0` | No vertical padding |

**Source:** `src/cms/compositions/Section/SectionHelper.ts` - `getSectionStyles()`

### sectionColor / backgroundColor
Controls the section background color and text color.

| CMS Value | CSS Classes | Visual Effect |
|-----------|-------------|---------------|
| `base_100` | `bg-base-100` | Default light background |
| `base_200` | `bg-base-200` | Slightly darker background |
| `base_300` | `bg-base-300` | Even darker background |
| `primary` | `bg-primary text-primary-content` | Primary brand color + contrast text |
| `secondary` | `bg-secondary text-secondary-content` | Secondary brand color + contrast text |
| `accent` | `bg-accent text-accent-content` | Accent color + contrast text |
| `neutral` | `bg-neutral text-neutral-content` | Neutral dark + contrast text |
| `transparent` | (empty) | No background |
| `section-light` | `section-light` | Custom light theme section |
| `section-dark` | `section-dark` | Custom dark theme section |
| `section-gray` | `section-gray` | Custom gray theme section |

**Source:** `src/cms/compositions/Section/SectionHelper.ts` - `getSectionBackground()`

---

## Row Settings

### contentSpacing
Controls the gap between columns in the row.

| CMS Value | CSS Classes | Visual Effect |
|-----------|-------------|---------------|
| `none` | `gap-0` | No gap between columns |
| `small` | `gap-2 lg:gap-4` | 8px mobile, 16px desktop |
| `medium` | `gap-4 lg:gap-6` | 16px mobile, 24px desktop |
| `large` | `gap-6 lg:gap-8` | 24px mobile, 32px desktop |

**Default:** `medium`

**Source:** `src/cms/compositions/Row/RowHelper.ts` - `getRowStyles()`

### justifyContent
Controls horizontal alignment of columns within the row.

| CMS Value | CSS Classes | Visual Effect |
|-----------|-------------|---------------|
| `start` | `justify-start` | Align to start (left in LTR) |
| `center` | `justify-center` | Center horizontally |
| `end` | `justify-end` | Align to end (right in LTR) |
| `between` | `justify-between` | Space between columns |

**Source:** `src/cms/compositions/Row/RowHelper.ts` - `getRowStyles()`

### alignItems
Controls vertical alignment of columns within the row.

| CMS Value | CSS Classes | Visual Effect |
|-----------|-------------|---------------|
| `start` | `items-start` | Align to top |
| `center` | `items-center` | Center vertically |
| `end` | `items-end` | Align to bottom |
| `stretch` | `items-stretch` | Stretch to fill height |

**Source:** `src/cms/compositions/Row/RowHelper.ts` - `getRowStyles()`

### showAsRowFrom
Controls the breakpoint at which columns display side-by-side.

| CMS Value | CSS Classes | Visual Effect |
|-----------|-------------|---------------|
| `sm` | `sm:flex-row` | Side-by-side at 640px+ |
| `md` | `md:flex-row` | Side-by-side at 768px+ (default) |
| `lg` | `lg:flex-row` | Side-by-side at 1024px+ |
| `xl` | `xl:flex-row` | Side-by-side at 1280px+ |

**Default:** `md`

**Source:** `src/cms/compositions/Row/RowHelper.ts` - `getRowBreakpoint()`

### backgroundColor (Row)

| CMS Value | CSS Classes |
|-----------|-------------|
| `base_100` | `bg-base-100` |
| `base_200` | `bg-base-200` |
| `base_300` | `bg-base-300` |
| `primary` | `bg-primary text-primary-content` |
| `transparent` | (empty) |

**Source:** `src/cms/compositions/Row/RowHelper.ts` - `getRowBackground()`

---

## Column Settings

### gridSpan
Controls the width of the column (12-column grid system).

| CMS Value | CSS Classes | Width |
|-----------|-------------|-------|
| `auto` | (empty, uses flex-1) | Flexible |
| `span1` | `md:w-1/12` | 8.33% |
| `span2` | `md:w-2/12` | 16.67% |
| `span3` | `md:w-3/12` | 25% |
| `span4` | `md:w-4/12` | 33.33% |
| `span5` | `md:w-5/12` | 41.67% |
| `span6` | `md:w-6/12` | 50% |
| `span7` | `md:w-7/12` | 58.33% |
| `span8` | `md:w-8/12` | 66.67% |
| `span9` | `md:w-9/12` | 75% |
| `span10` | `md:w-10/12` | 83.33% |
| `span11` | `md:w-11/12` | 91.67% |
| `span12` | `w-full md:w-full` | 100% |

**Source:** `src/cms/compositions/Column/ColumnHelper.ts` - `getColumnStyles()`

### contentSpacing (Column)
Controls the gap between components within the column.

| CMS Value | CSS Classes | Visual Effect |
|-----------|-------------|---------------|
| `none` | `gap-0` | No gap |
| `small` | `gap-2` | 8px |
| `medium` | `gap-4` | 16px |
| `large` | `gap-6` | 24px |

**Source:** `src/cms/compositions/Column/ColumnHelper.ts` - `getColumnStyles()`

### justifyContent (Column)
Controls horizontal alignment of components within the column (when using flex-col).

| CMS Value | CSS Classes | Visual Effect |
|-----------|-------------|---------------|
| `start` | `items-start` | Align left |
| `center` | `items-center` | Center |
| `end` | `items-end` | Align right |

**Source:** `src/cms/compositions/Column/ColumnHelper.ts` - `getColumnStyles()`

### flexDirection
Controls how components stack within the column.

| CMS Value | CSS Classes | Visual Effect |
|-----------|-------------|---------------|
| `column` | `flex-col` | Stack vertically (default) |
| `row` | `flex-row flex-wrap` | Display side-by-side with wrap |

**Default:** `column`

**Source:** `src/cms/compositions/Column/ColumnHelper.ts` - `getColumnFlexDirection()`

### backgroundColor (Column)

| CMS Value | CSS Classes |
|-----------|-------------|
| `base_100` | `bg-base-100` |
| `base_200` | `bg-base-200` |
| `base_300` | `bg-base-300` |
| `primary` | `bg-primary text-primary-content` |
| `transparent` | (empty) |

**Source:** `src/cms/compositions/Column/ColumnHelper.ts` - `getColumnBackground()`

---

## Component Display Template Settings

### Hero Component (`DefaultHero` template)

| Setting | Values | Effect |
|---------|--------|--------|
| `height` | `small`, `medium`, `large` | `50vh`, `70vh`, `90vh` hero height |
| `textPlacement` | `left`, `center`, `right` | Text content alignment |
| `overlayTint` | `tint_0`, `tint_25`, `tint_50`, `tint_75` | Background overlay opacity |

**Source:** `src/cms/components/HeroComponent/Hero.types.ts`

### Card Component (`DefaultCard` template)

| Setting | Values | Effect |
|---------|--------|--------|
| `layout` | `textBelow`, `textAbove`, `textLeft`, `textRight`, `overlay` | Image/text arrangement |
| `hoverEffect` | `subtle`, `zoom`, `none` | Hover animation |

**Source:** `src/cms/components/CardComponent/Card.types.ts`

### Button Component

| Setting | Values | Effect |
|---------|--------|--------|
| `variant` | Check `.types.ts` | Button style (primary, secondary, etc.) |

### Text Component

| Setting | Values | Effect |
|---------|--------|--------|
| `variant` | Check `.types.ts` | Text style (heading, body, etc.) |

---

## How to Find Component Settings

1. **Locate the component folder:** `src/cms/components/{ComponentName}Component/`
2. **Read the `.types.ts` file:** Contains `displayTemplate` with `settings`
3. **Check the `.astro` file:** Shows how settings are applied as CSS classes

---

## Verification Checklist

When analyzing a design mismatch:

- [ ] Is the setting key spelled correctly in CMS?
- [ ] Is the value a valid choice for that setting?
- [ ] Does the helper function have a mapping for this value?
- [ ] Is the CSS class being applied to the correct element?
- [ ] Is there a CSS specificity issue overriding the class?
- [ ] Is the component's `.astro` file reading the setting correctly?
