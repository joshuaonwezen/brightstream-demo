# Pricing Section Patterns

High-converting pricing layouts for landing pages.

## Three-Tier Pricing (Most Common)

```tsx
<section className="py-20">
  <div className="mx-auto max-w-7xl px-4">
    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
        Simple, transparent pricing
      </h2>
      <p className="mt-4 text-lg text-neutral-600">
        Choose the plan that fits your needs
      </p>

      {/* Billing toggle */}
      <div className="mt-8 inline-flex items-center gap-3 p-1 bg-neutral-100 rounded-lg">
        <button className="px-4 py-2 text-sm font-medium text-neutral-900 bg-white rounded-md shadow-sm">
          Monthly
        </button>
        <button className="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900">
          Yearly
          <span className="ml-1.5 text-xs text-primary-600 font-semibold">Save 20%</span>
        </button>
      </div>
    </div>

    {/* Pricing cards */}
    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {/* Starter */}
      <div className="p-8 rounded-2xl border border-neutral-200 bg-white">
        <h3 className="text-lg font-semibold text-neutral-900">Starter</h3>
        <p className="mt-2 text-sm text-neutral-500">For individuals and small projects</p>
        <div className="mt-6">
          <span className="text-4xl font-bold text-neutral-900">$9</span>
          <span className="text-neutral-500">/month</span>
        </div>
        <ul className="mt-8 space-y-4">
          {['5 projects', '10GB storage', 'Basic analytics', 'Email support'].map(f => (
            <li key={f} className="flex items-center gap-3 text-sm text-neutral-700">
              <CheckIcon className="h-5 w-5 text-primary-600" />
              {f}
            </li>
          ))}
        </ul>
        <button className="mt-8 w-full py-3 text-sm font-semibold text-neutral-700 border border-neutral-300 rounded-lg hover:bg-neutral-50">
          Get started
        </button>
      </div>

      {/* Pro (Highlighted) */}
      <div className="p-8 rounded-2xl bg-primary-600 text-white relative">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="px-3 py-1 text-xs font-semibold text-primary-600 bg-white rounded-full shadow">
            Most popular
          </span>
        </div>
        <h3 className="text-lg font-semibold">Pro</h3>
        <p className="mt-2 text-sm text-primary-200">For growing teams</p>
        <div className="mt-6">
          <span className="text-4xl font-bold">$29</span>
          <span className="text-primary-200">/month</span>
        </div>
        <ul className="mt-8 space-y-4">
          {['Unlimited projects', '100GB storage', 'Advanced analytics', 'Priority support', 'Team collaboration'].map(f => (
            <li key={f} className="flex items-center gap-3 text-sm">
              <CheckIcon className="h-5 w-5 text-primary-300" />
              {f}
            </li>
          ))}
        </ul>
        <button className="mt-8 w-full py-3 text-sm font-semibold text-primary-600 bg-white rounded-lg hover:bg-primary-50">
          Get started
        </button>
      </div>

      {/* Enterprise */}
      <div className="p-8 rounded-2xl border border-neutral-200 bg-white">
        <h3 className="text-lg font-semibold text-neutral-900">Enterprise</h3>
        <p className="mt-2 text-sm text-neutral-500">For large organizations</p>
        <div className="mt-6">
          <span className="text-4xl font-bold text-neutral-900">Custom</span>
        </div>
        <ul className="mt-8 space-y-4">
          {['Everything in Pro', 'Unlimited storage', 'Custom integrations', 'Dedicated support', 'SLA guarantee', 'SSO & SAML'].map(f => (
            <li key={f} className="flex items-center gap-3 text-sm text-neutral-700">
              <CheckIcon className="h-5 w-5 text-primary-600" />
              {f}
            </li>
          ))}
        </ul>
        <button className="mt-8 w-full py-3 text-sm font-semibold text-neutral-700 border border-neutral-300 rounded-lg hover:bg-neutral-50">
          Contact sales
        </button>
      </div>
    </div>
  </div>
</section>
```

## Two-Tier Pricing (Simple Products)

```tsx
<section className="py-20 bg-neutral-50">
  <div className="mx-auto max-w-3xl px-4">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-neutral-900">Start building today</h2>
    </div>

    <div className="grid sm:grid-cols-2 gap-6">
      {/* Free */}
      <div className="p-8 rounded-2xl bg-white border border-neutral-200">
        <h3 className="text-xl font-semibold text-neutral-900">Free</h3>
        <div className="mt-4">
          <span className="text-5xl font-bold text-neutral-900">$0</span>
        </div>
        <p className="mt-4 text-neutral-600">Perfect for trying things out</p>
        <button className="mt-8 w-full py-3 font-semibold text-neutral-700 border border-neutral-300 rounded-lg hover:bg-neutral-50">
          Get started free
        </button>
        <ul className="mt-8 space-y-3">
          {features.free.map(f => (
            <li key={f} className="flex items-center gap-2 text-sm text-neutral-600">
              <CheckIcon className="h-4 w-4 text-neutral-400" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Pro */}
      <div className="p-8 rounded-2xl bg-neutral-900 text-white">
        <h3 className="text-xl font-semibold">Pro</h3>
        <div className="mt-4">
          <span className="text-5xl font-bold">$19</span>
          <span className="text-neutral-400">/mo</span>
        </div>
        <p className="mt-4 text-neutral-300">Everything you need to grow</p>
        <button className="mt-8 w-full py-3 font-semibold text-neutral-900 bg-white rounded-lg hover:bg-neutral-100">
          Start free trial
        </button>
        <ul className="mt-8 space-y-3">
          {features.pro.map(f => (
            <li key={f} className="flex items-center gap-2 text-sm text-neutral-300">
              <CheckIcon className="h-4 w-4 text-primary-400" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
</section>
```

## Feature Comparison Table

```tsx
<section className="py-20">
  <div className="mx-auto max-w-5xl px-4">
    <h2 className="text-2xl font-bold text-neutral-900 text-center mb-12">
      Compare plans
    </h2>

    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-neutral-200">
            <th className="py-4 text-left text-sm font-semibold text-neutral-900">Features</th>
            <th className="py-4 text-center text-sm font-semibold text-neutral-900">Free</th>
            <th className="py-4 text-center text-sm font-semibold text-neutral-900">Pro</th>
            <th className="py-4 text-center text-sm font-semibold text-neutral-900">Enterprise</th>
          </tr>
        </thead>
        <tbody>
          {features.map(feature => (
            <tr key={feature.name} className="border-b border-neutral-100">
              <td className="py-4 text-sm text-neutral-700">{feature.name}</td>
              <td className="py-4 text-center">
                {feature.free === true ? (
                  <CheckIcon className="h-5 w-5 text-primary-600 mx-auto" />
                ) : feature.free === false ? (
                  <XIcon className="h-5 w-5 text-neutral-300 mx-auto" />
                ) : (
                  <span className="text-sm text-neutral-600">{feature.free}</span>
                )}
              </td>
              <td className="py-4 text-center">
                {/* Same pattern for pro */}
              </td>
              <td className="py-4 text-center">
                {/* Same pattern for enterprise */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</section>
```

## Pricing Psychology Tips

1. **Anchor high**: Show enterprise/highest tier first or prominently
2. **Highlight recommended**: Use color, badges, or scale to draw attention
3. **Reduce friction**: "No credit card required", "Cancel anytime"
4. **Show savings**: Display yearly discount clearly
5. **Use specific numbers**: $29 feels more deliberate than $30
6. **Social proof**: "10,000+ teams" or "Most popular" badges
7. **Feature framing**: List what's included, not what's missing
