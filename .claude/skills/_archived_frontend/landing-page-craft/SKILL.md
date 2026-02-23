---
name: landing-page-craft
description: Create high-converting landing pages and marketing websites with proven patterns for heroes, features, testimonials, pricing, and CTAs. Use when building product landing pages, SaaS marketing sites, launch pages, or any public-facing marketing content. Includes conversion psychology and layout patterns that drive action.
---

# Landing Page Craft

Build high-converting landing pages using proven design patterns and conversion psychology. Produces distinctive, non-generic designs.

## Page Structure

### Recommended Section Order
```
1. Navigation (sticky)
2. Hero Section
3. Social Proof Bar (logos, stats)
4. Problem/Pain Point
5. Solution/Features
6. How It Works
7. Testimonials
8. Pricing (if applicable)
9. FAQ
10. Final CTA
11. Footer
```

## Hero Patterns

### Pattern 1: Centered Hero (Best for simple products)
```tsx
<section className="py-20 sm:py-32">
  <div className="mx-auto max-w-3xl px-4 text-center">
    {/* Badge/Announcement */}
    <div className="mb-8">
      <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-primary-700 bg-primary-50 rounded-full">
        <span className="h-1.5 w-1.5 rounded-full bg-primary-600" />
        Now available for teams
      </span>
    </div>

    {/* Headline */}
    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900">
      Ship products faster with <span className="text-primary-600">better tools</span>
    </h1>

    {/* Subheadline */}
    <p className="mt-6 text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto">
      Everything your team needs to build, ship, and scale.
      No more juggling tools or losing context.
    </p>

    {/* CTAs */}
    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
      <button className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-white bg-primary-600 rounded-xl hover:bg-primary-700 shadow-lg shadow-primary-600/25">
        Start free trial
      </button>
      <button className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-neutral-700 bg-white border border-neutral-200 rounded-xl hover:bg-neutral-50">
        Watch demo
      </button>
    </div>

    {/* Trust indicator */}
    <p className="mt-6 text-sm text-neutral-500">
      Free 14-day trial · No credit card required
    </p>
  </div>
</section>
```

### Pattern 2: Split Hero (Best for visual products)
```tsx
<section className="py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      {/* Content */}
      <div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900">
          Design and ship your dream product
        </h1>
        <p className="mt-6 text-lg text-neutral-600">
          From prototype to production in days, not months.
          The complete toolkit for modern product teams.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button className="px-6 py-3 text-base font-semibold text-white bg-neutral-900 rounded-lg hover:bg-neutral-800">
            Get started
          </button>
          <button className="inline-flex items-center gap-2 text-base font-semibold text-neutral-700 hover:text-neutral-900">
            <PlayIcon className="h-5 w-5" /> Watch video
          </button>
        </div>
      </div>

      {/* Image/Visual */}
      <div className="relative lg:ml-8">
        <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 shadow-2xl">
          <img src="/product-hero.png" alt="Product" className="w-full h-full object-cover" />
        </div>
        {/* Floating accent */}
        <div className="absolute -bottom-6 -left-6 p-4 bg-white rounded-xl shadow-lg">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-success-100 flex items-center justify-center">
              <CheckIcon className="h-5 w-5 text-success-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-900">2,000+ teams</p>
              <p className="text-xs text-neutral-500">shipping faster</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

### Pattern 3: Video Hero
```tsx
<section className="relative py-24 overflow-hidden">
  {/* Background video */}
  <video
    autoPlay muted loop playsInline
    className="absolute inset-0 w-full h-full object-cover opacity-20"
  >
    <source src="/hero-bg.mp4" type="video/mp4" />
  </video>

  <div className="relative mx-auto max-w-4xl px-4 text-center">
    <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-neutral-900">
      The future of work
    </h1>
    <p className="mt-6 text-xl text-neutral-600">
      Transform how your team collaborates
    </p>
    <button className="mt-10 px-8 py-4 text-lg font-semibold text-white bg-primary-600 rounded-xl">
      Get early access
    </button>
  </div>
</section>
```

## Social Proof Patterns

### Logo Bar
```tsx
<section className="py-12 border-y border-neutral-200 bg-neutral-50">
  <div className="mx-auto max-w-7xl px-4">
    <p className="text-center text-sm font-medium text-neutral-500 mb-8">
      Trusted by industry leaders
    </p>
    <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
      {logos.map(logo => (
        <img
          key={logo.name}
          src={logo.src}
          alt={logo.name}
          className="h-8 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition"
        />
      ))}
    </div>
  </div>
</section>
```

### Stats Bar
```tsx
<section className="py-16 bg-primary-600">
  <div className="mx-auto max-w-7xl px-4">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {[
        { value: '10K+', label: 'Active users' },
        { value: '99.9%', label: 'Uptime' },
        { value: '4.9/5', label: 'User rating' },
        { value: '24/7', label: 'Support' },
      ].map(stat => (
        <div key={stat.label} className="text-center">
          <p className="text-4xl font-bold text-white">{stat.value}</p>
          <p className="mt-2 text-sm text-primary-200">{stat.label}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

## Feature Patterns

### Feature Grid
```tsx
<section className="py-20">
  <div className="mx-auto max-w-7xl px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
        Everything you need
      </h2>
      <p className="mt-4 text-lg text-neutral-600 max-w-2xl mx-auto">
        Powerful features to help you manage your entire workflow
      </p>
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map(feature => (
        <div key={feature.title} className="p-6 rounded-2xl bg-neutral-50 hover:bg-neutral-100 transition">
          <div className="h-12 w-12 rounded-xl bg-primary-100 flex items-center justify-center mb-4">
            <feature.icon className="h-6 w-6 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-neutral-900">{feature.title}</h3>
          <p className="mt-2 text-neutral-600">{feature.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

### Alternating Features
```tsx
<section className="py-20">
  <div className="mx-auto max-w-7xl px-4 space-y-24">
    {features.map((feature, i) => (
      <div
        key={feature.title}
        className={cn(
          'grid lg:grid-cols-2 gap-12 items-center',
          i % 2 === 1 && 'lg:flex-row-reverse'
        )}
      >
        <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
          <span className="text-sm font-semibold text-primary-600">{feature.label}</span>
          <h3 className="mt-2 text-3xl font-bold text-neutral-900">{feature.title}</h3>
          <p className="mt-4 text-lg text-neutral-600">{feature.description}</p>
          <ul className="mt-6 space-y-3">
            {feature.bullets.map(bullet => (
              <li key={bullet} className="flex items-center gap-3 text-neutral-700">
                <CheckIcon className="h-5 w-5 text-primary-600 shrink-0" />
                {bullet}
              </li>
            ))}
          </ul>
        </div>
        <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
          <img src={feature.image} alt={feature.title} className="rounded-2xl shadow-xl" />
        </div>
      </div>
    ))}
  </div>
</section>
```

## Testimonial Patterns

### Testimonial Cards
```tsx
<section className="py-20 bg-neutral-50">
  <div className="mx-auto max-w-7xl px-4">
    <h2 className="text-3xl font-bold text-center text-neutral-900 mb-12">
      Loved by thousands
    </h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {testimonials.map(t => (
        <div key={t.name} className="p-6 bg-white rounded-2xl shadow-sm">
          <div className="flex gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} className="h-5 w-5 text-amber-400 fill-current" />
            ))}
          </div>
          <p className="text-neutral-700 mb-6">"{t.quote}"</p>
          <div className="flex items-center gap-3">
            <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full" />
            <div>
              <p className="font-semibold text-neutral-900">{t.name}</p>
              <p className="text-sm text-neutral-500">{t.role}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
```

## Pricing Section

See [references/pricing-patterns.md](references/pricing-patterns.md) for complete pricing section patterns.

## CTA Patterns

### Final CTA Section
```tsx
<section className="py-20">
  <div className="mx-auto max-w-4xl px-4">
    <div className="relative p-8 sm:p-12 rounded-3xl bg-primary-600 text-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" /* pattern SVG */ />
      </div>

      <div className="relative">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Ready to get started?
        </h2>
        <p className="mt-4 text-lg text-primary-100 max-w-xl mx-auto">
          Join thousands of teams already shipping faster.
          Start your free trial today.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-primary-600 bg-white rounded-xl hover:bg-primary-50">
            Start free trial
          </button>
          <button className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-white border-2 border-white/30 rounded-xl hover:bg-white/10">
            Talk to sales
          </button>
        </div>
      </div>
    </div>
  </div>
</section>
```

## Anti-Generic Checklist

- [ ] Hero headline is specific, not generic ("Ship faster" vs "Build better")
- [ ] Avoid stock photo aesthetic - use product screenshots or custom illustrations
- [ ] CTAs have distinct visual hierarchy (primary vs secondary)
- [ ] Social proof is specific (numbers, names) not vague
- [ ] Color palette is intentional, not default blue/purple
- [ ] Whitespace is generous but purposeful
- [ ] Typography has personality (custom display font)
- [ ] Micro-interactions on buttons and cards
- [ ] No floating decorative blobs or generic gradients

## References

- [references/pricing-patterns.md](references/pricing-patterns.md) - Pricing section layouts
- [references/conversion-tips.md](references/conversion-tips.md) - Conversion optimization
