# CMS Section Templates

Ready-to-use section templates with complete prop interfaces for CMS integration.

## Hero Sections

### Centered Hero
```tsx
interface CenteredHeroProps {
  // Content
  badge?: string;
  headline: string;
  subheadline?: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  trustText?: string;

  // Config
  background?: 'white' | 'gray' | 'gradient';
}

export function CenteredHero({
  badge,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  trustText,
  background = 'white',
}: CenteredHeroProps) {
  const backgrounds = {
    white: 'bg-white',
    gray: 'bg-neutral-50',
    gradient: 'bg-gradient-to-b from-primary-50 to-white',
  };

  return (
    <section
      data-section="hero"
      data-variant="centered"
      className={cn('py-20 sm:py-32', backgrounds[background])}
    >
      <div className="mx-auto max-w-3xl px-4 text-center">
        {badge && (
          <span
            data-field="badge"
            className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-primary-700 bg-primary-100 rounded-full mb-6"
          >
            {badge}
          </span>
        )}

        <h1
          data-field="headline"
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900"
        >
          {headline}
        </h1>

        {subheadline && (
          <p
            data-field="subheadline"
            className="mt-6 text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto"
          >
            {subheadline}
          </p>
        )}

        <div data-field="ctas" className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            data-field="primary-cta"
            href={primaryCta.href}
            className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-white bg-primary-600 rounded-xl hover:bg-primary-700 shadow-lg shadow-primary-600/25"
          >
            {primaryCta.label}
          </a>
          {secondaryCta && (
            <a
              data-field="secondary-cta"
              href={secondaryCta.href}
              className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-neutral-700 bg-white border border-neutral-200 rounded-xl hover:bg-neutral-50"
            >
              {secondaryCta.label}
            </a>
          )}
        </div>

        {trustText && (
          <p data-field="trust-text" className="mt-6 text-sm text-neutral-500">
            {trustText}
          </p>
        )}
      </div>
    </section>
  );
}
```

### Split Hero
```tsx
interface SplitHeroProps {
  // Content
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image: { src: string; alt: string };
  features?: string[];

  // Config
  imagePosition?: 'left' | 'right';
  background?: 'white' | 'gray';
}

export function SplitHero({
  eyebrow,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  image,
  features,
  imagePosition = 'right',
  background = 'white',
}: SplitHeroProps) {
  return (
    <section
      data-section="hero"
      data-variant="split"
      className={cn('py-20', background === 'gray' ? 'bg-neutral-50' : 'bg-white')}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className={imagePosition === 'left' ? 'lg:order-2' : ''}>
            {eyebrow && (
              <span data-field="eyebrow" className="text-sm font-semibold text-primary-600">
                {eyebrow}
              </span>
            )}
            <h1
              data-field="headline"
              className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900"
            >
              {headline}
            </h1>
            {subheadline && (
              <p data-field="subheadline" className="mt-6 text-lg text-neutral-600">
                {subheadline}
              </p>
            )}

            {features && features.length > 0 && (
              <ul data-field="features" data-repeater="feature" className="mt-6 space-y-3">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-neutral-700">
                    <svg className="h-5 w-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            )}

            <div data-field="ctas" className="mt-8 flex flex-wrap gap-4">
              <a
                data-field="primary-cta"
                href={primaryCta.href}
                className="px-6 py-3 text-base font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700"
              >
                {primaryCta.label}
              </a>
              {secondaryCta && (
                <a
                  data-field="secondary-cta"
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 text-base font-semibold text-primary-600 hover:text-primary-700"
                >
                  {secondaryCta.label}
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Image */}
          <div className={imagePosition === 'left' ? 'lg:order-1' : ''}>
            <div className="relative">
              <img
                data-field="image"
                src={image.src}
                alt={image.alt}
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

## Features Sections

### Features Grid
```tsx
interface FeatureItem {
  icon?: string; // URL or emoji
  title: string;
  description: string;
  link?: { label: string; href: string };
}

interface FeaturesGridProps {
  // Header
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  headerAlign?: 'left' | 'center';

  // Content
  features: FeatureItem[]; // min: 2, max: 8

  // Config
  columns?: 2 | 3 | 4;
  background?: 'white' | 'gray';
}

export function FeaturesGrid({
  eyebrow,
  headline,
  subheadline,
  headerAlign = 'center',
  features,
  columns = 3,
  background = 'white',
}: FeaturesGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <section
      data-section="features"
      data-variant="grid"
      className={cn('py-20', background === 'gray' ? 'bg-neutral-50' : 'bg-white')}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        {(eyebrow || headline || subheadline) && (
          <div
            data-field="header"
            className={cn('mb-16', headerAlign === 'center' ? 'text-center' : '')}
          >
            {eyebrow && (
              <span data-field="eyebrow" className="text-sm font-semibold text-primary-600">
                {eyebrow}
              </span>
            )}
            {headline && (
              <h2
                data-field="headline"
                className="mt-2 text-3xl sm:text-4xl font-bold text-neutral-900"
              >
                {headline}
              </h2>
            )}
            {subheadline && (
              <p
                data-field="subheadline"
                className={cn(
                  'mt-4 text-lg text-neutral-600',
                  headerAlign === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'
                )}
              >
                {subheadline}
              </p>
            )}
          </div>
        )}

        {/* Features Grid */}
        <div
          data-field="features"
          data-repeater="feature-card"
          className={cn('grid gap-8', gridCols[columns])}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              data-component="feature-card"
              className="p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-300 transition-colors"
            >
              {feature.icon && (
                <div
                  data-field="icon"
                  className="h-12 w-12 rounded-xl bg-primary-100 flex items-center justify-center mb-4"
                >
                  {feature.icon.startsWith('http') ? (
                    <img src={feature.icon} alt="" className="h-6 w-6" />
                  ) : (
                    <span className="text-2xl">{feature.icon}</span>
                  )}
                </div>
              )}
              <h3 data-field="title" className="text-lg font-semibold text-neutral-900">
                {feature.title}
              </h3>
              <p data-field="description" className="mt-2 text-neutral-600">
                {feature.description}
              </p>
              {feature.link && (
                <a
                  data-field="link"
                  href={feature.link.href}
                  className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-primary-600 hover:text-primary-700"
                >
                  {feature.link.label}
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## Testimonials Section

```tsx
interface Testimonial {
  quote: string;
  author: {
    name: string;
    role?: string;
    company?: string;
    avatar?: string;
  };
  rating?: number; // 1-5
}

interface TestimonialsSectionProps {
  // Header
  eyebrow?: string;
  headline?: string;

  // Content
  testimonials: Testimonial[]; // min: 1, max: 6

  // Config
  layout?: 'grid' | 'carousel';
  background?: 'white' | 'gray' | 'dark';
}

export function TestimonialsSection({
  eyebrow,
  headline,
  testimonials,
  layout = 'grid',
  background = 'gray',
}: TestimonialsSectionProps) {
  const backgrounds = {
    white: 'bg-white',
    gray: 'bg-neutral-50',
    dark: 'bg-neutral-900',
  };

  const textColors = background === 'dark'
    ? { heading: 'text-white', body: 'text-neutral-300' }
    : { heading: 'text-neutral-900', body: 'text-neutral-600' };

  return (
    <section
      data-section="testimonials"
      data-variant={layout}
      className={cn('py-20', backgrounds[background])}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {(eyebrow || headline) && (
          <div data-field="header" className="text-center mb-12">
            {eyebrow && (
              <span data-field="eyebrow" className="text-sm font-semibold text-primary-600">
                {eyebrow}
              </span>
            )}
            {headline && (
              <h2 data-field="headline" className={cn('mt-2 text-3xl font-bold', textColors.heading)}>
                {headline}
              </h2>
            )}
          </div>
        )}

        {/* Testimonials Grid */}
        <div
          data-field="testimonials"
          data-repeater="testimonial-card"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              data-component="testimonial-card"
              className={cn(
                'p-6 rounded-2xl',
                background === 'dark' ? 'bg-neutral-800' : 'bg-white shadow-sm'
              )}
            >
              {/* Rating */}
              {testimonial.rating && (
                <div data-field="rating" className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={cn(
                        'h-5 w-5',
                        i < testimonial.rating! ? 'text-amber-400' : 'text-neutral-300'
                      )}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              )}

              {/* Quote */}
              <p data-field="quote" className={cn('text-base', textColors.body)}>
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div data-field="author" className="flex items-center gap-3 mt-6">
                {testimonial.author.avatar && (
                  <img
                    data-field="avatar"
                    src={testimonial.author.avatar}
                    alt={testimonial.author.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                )}
                <div>
                  <p data-field="name" className={cn('font-semibold', textColors.heading)}>
                    {testimonial.author.name}
                  </p>
                  {(testimonial.author.role || testimonial.author.company) && (
                    <p data-field="role" className={cn('text-sm', textColors.body)}>
                      {[testimonial.author.role, testimonial.author.company]
                        .filter(Boolean)
                        .join(', ')}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## CTA Section

```tsx
interface CtaSectionProps {
  // Content
  headline: string;
  subheadline?: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };

  // Config
  variant?: 'simple' | 'card' | 'split';
  background?: 'primary' | 'dark' | 'gradient';
}

export function CtaSection({
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  variant = 'card',
  background = 'primary',
}: CtaSectionProps) {
  const backgrounds = {
    primary: 'bg-primary-600',
    dark: 'bg-neutral-900',
    gradient: 'bg-gradient-to-r from-primary-600 to-primary-500',
  };

  return (
    <section data-section="cta" data-variant={variant} className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            'px-8 py-12 sm:px-12 sm:py-16 rounded-3xl text-center',
            backgrounds[background]
          )}
        >
          <h2
            data-field="headline"
            className="text-3xl sm:text-4xl font-bold text-white"
          >
            {headline}
          </h2>

          {subheadline && (
            <p
              data-field="subheadline"
              className="mt-4 text-lg text-white/80 max-w-xl mx-auto"
            >
              {subheadline}
            </p>
          )}

          <div data-field="ctas" className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              data-field="primary-cta"
              href={primaryCta.href}
              className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-primary-600 bg-white rounded-xl hover:bg-neutral-50"
            >
              {primaryCta.label}
            </a>
            {secondaryCta && (
              <a
                data-field="secondary-cta"
                href={secondaryCta.href}
                className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-white border-2 border-white/30 rounded-xl hover:bg-white/10"
              >
                {secondaryCta.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

## Logo Bar

```tsx
interface LogoBarProps {
  // Content
  headline?: string;
  logos: Array<{
    src: string;
    alt: string;
    href?: string;
  }>; // min: 3, max: 8

  // Config
  grayscale?: boolean;
  background?: 'white' | 'gray';
}

export function LogoBar({
  headline,
  logos,
  grayscale = true,
  background = 'gray',
}: LogoBarProps) {
  return (
    <section
      data-section="logo-bar"
      className={cn(
        'py-12 border-y border-neutral-200',
        background === 'gray' ? 'bg-neutral-50' : 'bg-white'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {headline && (
          <p
            data-field="headline"
            className="text-center text-sm font-medium text-neutral-500 mb-8"
          >
            {headline}
          </p>
        )}

        <div
          data-field="logos"
          data-repeater="logo"
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8"
        >
          {logos.map((logo, index) => {
            const img = (
              <img
                data-field="logo"
                src={logo.src}
                alt={logo.alt}
                className={cn(
                  'h-8 object-contain',
                  grayscale && 'opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition'
                )}
              />
            );

            return logo.href ? (
              <a key={index} href={logo.href} target="_blank" rel="noopener noreferrer">
                {img}
              </a>
            ) : (
              <div key={index}>{img}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

---

## FAQ Section

```tsx
interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  // Header
  eyebrow?: string;
  headline?: string;
  subheadline?: string;

  // Content
  faqs: FaqItem[]; // min: 3, max: 12

  // Config
  columns?: 1 | 2;
  background?: 'white' | 'gray';
}

export function FaqSection({
  eyebrow,
  headline,
  subheadline,
  faqs,
  columns = 1,
  background = 'white',
}: FaqSectionProps) {
  return (
    <section
      data-section="faq"
      className={cn('py-20', background === 'gray' ? 'bg-neutral-50' : 'bg-white')}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {(eyebrow || headline || subheadline) && (
          <div data-field="header" className="text-center mb-12">
            {eyebrow && (
              <span data-field="eyebrow" className="text-sm font-semibold text-primary-600">
                {eyebrow}
              </span>
            )}
            {headline && (
              <h2 data-field="headline" className="mt-2 text-3xl font-bold text-neutral-900">
                {headline}
              </h2>
            )}
            {subheadline && (
              <p data-field="subheadline" className="mt-4 text-lg text-neutral-600">
                {subheadline}
              </p>
            )}
          </div>
        )}

        {/* FAQ List */}
        <div
          data-field="faqs"
          data-repeater="faq-item"
          className={cn(
            'divide-y divide-neutral-200',
            columns === 2 && 'md:grid md:grid-cols-2 md:gap-8 md:divide-y-0'
          )}
        >
          {faqs.map((faq, index) => (
            <details
              key={index}
              data-component="faq-item"
              className="group py-4"
            >
              <summary
                data-field="question"
                className="flex items-center justify-between cursor-pointer list-none text-lg font-medium text-neutral-900"
              >
                {faq.question}
                <svg
                  className="h-5 w-5 text-neutral-500 group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p
                data-field="answer"
                className="mt-4 text-neutral-600 leading-relaxed"
              >
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
```
