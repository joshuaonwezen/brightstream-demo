---
name: design-inspiration
description: Transform reference websites into original designs with your own brand identity. Use when you have a reference site you like and want to create something inspired by its layout/structure but with different colors, typography, and styling. Analyzes what makes designs work and recreates the essence without copying. Triggers on phrases like "inspired by", "like this site", "similar to", "reference website", or when given a URL for inspiration.
---

# Design Inspiration

Transform reference websites into original designs that capture the essence of what works while establishing your own distinct visual identity.

## Workflow

### Step 1: Analyze the Reference

When given a reference URL or description, extract:

```markdown
## Reference Analysis: [Site Name]

### Layout Structure
- [ ] Overall page structure (sections, flow)
- [ ] Grid system (columns, gutters)
- [ ] Section patterns (hero, features, etc.)
- [ ] Navigation approach
- [ ] Content hierarchy

### What Makes It Work
- [ ] Visual rhythm and spacing
- [ ] How hierarchy is established
- [ ] Interaction patterns
- [ ] Content pacing
- [ ] Unique structural elements

### Elements to Adapt (Not Copy)
- Layout patterns worth borrowing
- Spacing relationships
- Section flow and pacing
- Interaction concepts

### Elements to Make Original
- Color palette → Apply your brand
- Typography → Use your font pairing
- Imagery style → Your visual direction
- Micro-details → Your signature touches
- Copy/content → Your voice
```

### Step 2: Establish Your Identity

Before building, define what makes YOUR version distinct:

```markdown
## Your Design Direction

### Brand Personality
- [ ] Mood: [Professional / Playful / Bold / Minimal / etc.]
- [ ] Industry context: [What sector?]
- [ ] Target audience: [Who?]

### Color Strategy
Reference uses: [their colors]
Your approach: [your palette - see design-system-forge]

### Typography Strategy
Reference uses: [their fonts]
Your approach: [your font pairing - see typography-pairings.md]

### Visual Differentiation
- [ ] Border radius style: [Sharp / Subtle / Rounded / Pill]
- [ ] Shadow approach: [None / Subtle / Elevated / Dramatic]
- [ ] Spacing density: [Compact / Balanced / Spacious]
- [ ] Accent elements: [What makes yours unique?]
```

### Step 3: Structural Adaptation

Extract the **layout DNA** without copying styling:

```tsx
// Reference has: Full-width hero with centered text, image right
// Your adaptation: Same structure, your styling

// REFERENCE STRUCTURE (what to keep)
<section> // Full-width hero
  <div>   // Centered container
    <div> // Two-column layout
      <div> // Text content left
      <div> // Visual content right

// YOUR IMPLEMENTATION (make it yours)
<section className="py-24 bg-gradient-to-b from-primary-50 to-white"> // Your colors
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <h1 className="text-5xl font-bold tracking-tight text-neutral-900">
          // Your headline, your typography
        </h1>
```

### Step 4: Section-by-Section Transformation

For each section in the reference:

| Reference Element | Extract (Structure) | Transform (Style) |
|------------------|---------------------|-------------------|
| Hero layout | Grid, alignment, spacing ratio | Colors, fonts, imagery |
| Feature cards | Card grid, icon placement | Border radius, shadows, colors |
| Testimonials | Quote structure, avatar position | Typography, background treatment |
| CTA sections | Button placement, spacing | Button style, colors, copy |
| Footer | Column layout, link grouping | Colors, typography, spacing |

## Example Transformation

### Reference Site Analysis
```
Site: Linear.app
What works:
- Clean, spacious layout with lots of breathing room
- Dark theme with accent color pops
- Subtle gradients and glows
- Feature sections with alternating layouts
- Smooth scroll animations
```

### Your Transformation
```
Keep (Structure):
- Spacious padding (py-24 on sections)
- Alternating feature layouts
- Card-based feature grid
- Centered hero with max-width

Change (Identity):
- Light theme instead of dark
- Coral/warm palette instead of purple
- Plus Jakarta Sans instead of their font
- Warmer, friendlier tone
- Different border-radius system (more rounded)
- Subtle shadows instead of glows
```

### Resulting Code
```tsx
// Inspired by Linear's hero structure, but completely restyled
<section className="py-32 bg-gradient-to-b from-stone-50 to-white">
  <div className="max-w-4xl mx-auto px-6 text-center">
    <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-coral-700 bg-coral-100 rounded-full mb-8">
      Now available
    </span>
    <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-stone-900">
      Your unique headline here
    </h1>
    <p className="mt-6 text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
      Your unique value proposition
    </p>
    <div className="mt-10 flex items-center justify-center gap-4">
      <button className="px-8 py-4 text-base font-semibold text-white bg-coral-500 rounded-2xl shadow-lg shadow-coral-500/25 hover:bg-coral-600">
        Get started
      </button>
    </div>
  </div>
</section>
```

## Inspiration Sources by Type

### For Landing Pages
- Linear.app - Clean, spacious, dark theme
- Stripe.com - Gradients, animations, polish
- Vercel.com - Minimal, developer-focused
- Notion.so - Friendly, illustrated
- Raycast.com - Dark, keyboard-focused

### For Dashboards
- Linear.app - Clean data density
- Notion.so - Flexible layouts
- Figma.com - Tool-focused UI
- GitHub.com - Information hierarchy

### For E-commerce
- Apple.com - Premium, minimal
- Nike.com - Bold, image-focused
- Everlane.com - Clean, ethical
- Glossier.com - Soft, approachable

## Anti-Copying Guidelines

### DO Extract
- Layout patterns and section flow
- Spacing relationships and rhythm
- Content hierarchy approach
- Navigation structure
- Responsive breakpoint strategy

### DON'T Copy
- Exact colors or gradients
- Specific font choices
- Unique illustrations or imagery
- Exact copy or microcopy
- Distinctive brand elements
- Proprietary icons or graphics

## Integration with Other Skills

This skill works best in sequence:

```
1. design-inspiration  → Analyze reference, plan adaptation
2. design-system-forge → Create YOUR color/type/spacing system
3. figma-to-react OR   → Build the adapted layouts
   landing-page-craft
4. visual-polish       → Refine with your signature details
```

## Quick Prompt Template

When starting an inspiration-based project:

```
"I want to build a [landing page / dashboard / etc.] inspired by [reference site].

What I like about it:
- [specific element 1]
- [specific element 2]

My brand direction:
- Colors: [warm / cool / specific palette]
- Feel: [professional / playful / minimal / bold]
- Industry: [context]

Help me create an original design that captures the [specific quality]
but with my own identity."
```
