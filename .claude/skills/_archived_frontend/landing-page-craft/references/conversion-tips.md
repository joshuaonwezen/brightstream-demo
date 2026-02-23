# Landing Page Conversion Tips

Psychological principles and best practices for high-converting landing pages.

## Above the Fold Essentials

The hero section must answer within 5 seconds:
1. **What is it?** - Clear value proposition
2. **Who is it for?** - Target audience
3. **What do I do next?** - Clear CTA

## Headline Formulas

### Formula 1: Benefit + Timeframe
```
"Get [benefit] in [timeframe]"
Examples:
- "Get more customers in 30 days"
- "Launch your MVP in a weekend"
```

### Formula 2: Problem Elimination
```
"[Do something] without [pain point]"
Examples:
- "Build apps without writing code"
- "Scale your team without the chaos"
```

### Formula 3: Specific Transformation
```
"From [current state] to [desired state]"
Examples:
- "From idea to launch in weeks, not months"
- "From scattered notes to organized insights"
```

### Formula 4: Social Proof Lead
```
"Join [number] [audience] who [benefit]"
Examples:
- "Join 10,000+ teams shipping faster"
- "Used by the world's best designers"
```

## CTA Best Practices

### Primary CTA
- Use action verbs: "Start", "Get", "Try", "Create"
- Be specific: "Start free trial" > "Get started"
- Reduce risk: "No credit card required"
- Create urgency sparingly: "Limited spots"

### CTA Button Design
```tsx
// High-converting CTA button
<button className="
  px-8 py-4
  text-base font-semibold
  text-white bg-primary-600
  rounded-xl
  shadow-lg shadow-primary-600/25
  hover:bg-primary-700
  hover:shadow-xl hover:shadow-primary-600/30
  transition-all
">
  Start free trial
</button>
```

### CTA Placement
- Primary CTA in hero (above fold)
- Secondary CTA after key sections
- Sticky CTA on scroll (mobile)
- Final CTA before footer

## Social Proof Types

### Quantitative Proof
- User counts: "50,000+ users"
- Revenue generated: "$2M+ processed"
- Time saved: "10 hours/week saved on average"
- Rating: "4.9/5 from 2,000+ reviews"

### Qualitative Proof
- Testimonials with photos and titles
- Case studies with specific results
- Video testimonials
- Twitter/social mentions

### Authority Proof
- Customer logos (recognizable brands)
- Press mentions ("As seen in...")
- Certifications/awards
- Expert endorsements

## Reducing Friction

### Trust Signals
- Money-back guarantee
- No credit card required
- Free trial period
- Security badges (SSL, SOC2)
- Privacy policy link

### Risk Reversal
```tsx
<div className="flex items-center gap-2 text-sm text-neutral-500">
  <ShieldIcon className="h-5 w-5 text-success-500" />
  <span>30-day money-back guarantee</span>
</div>
```

## Visual Hierarchy

### Z-Pattern for Scanning
```
[Logo]────────────────[Nav]
   ↘
      [Headline]
         ↘
            [Subhead + CTA]
```

### F-Pattern for Reading
- Important info on left
- Headlines scannable
- Break up long text

## Mobile Considerations

1. **Thumb-friendly CTAs**: Large tap targets (min 44px)
2. **Sticky CTA bar**: Always accessible
3. **Collapse navigation**: Hamburger menu
4. **Stack layouts**: Single column
5. **Reduce content**: Shorter copy
6. **Optimize images**: Smaller, compressed

## Speed Optimization

Slow pages kill conversions:
- Target < 3s load time
- Lazy load below-fold images
- Optimize hero image
- Use WebP format
- Minimize JavaScript

## A/B Testing Priorities

Test these elements in order of impact:
1. Headline/value proposition
2. CTA text and color
3. Hero image/video
4. Social proof placement
5. Form length
6. Pricing display

## Common Mistakes to Avoid

1. **Too many CTAs**: Pick one primary action
2. **Vague headlines**: Be specific about benefits
3. **No social proof**: Include testimonials/logos
4. **Walls of text**: Break up content
5. **Slow loading**: Optimize images
6. **No mobile design**: Mobile-first approach
7. **Generic stock photos**: Use product screenshots
8. **Missing trust signals**: Add guarantees/security
9. **Complex forms**: Minimize required fields
10. **No clear next step**: Always have a CTA visible
