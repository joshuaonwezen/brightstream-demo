# Common Figma Component Patterns

Pre-built conversions for frequently encountered Figma patterns.

## Navigation

### Navbar
```tsx
// Figma: Full width, space-between, center aligned, padding 16 24
export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white border-b border-neutral-200">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Logo className="h-8 w-8" />
        <span className="font-semibold text-lg">Brand</span>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-6">
        <a href="#" className="text-sm font-medium text-neutral-600 hover:text-neutral-900">Features</a>
        <a href="#" className="text-sm font-medium text-neutral-600 hover:text-neutral-900">Pricing</a>
        <a href="#" className="text-sm font-medium text-neutral-600 hover:text-neutral-900">About</a>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button className="text-sm font-medium text-neutral-600 hover:text-neutral-900">Log in</button>
        <button className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
          Sign up
        </button>
      </div>
    </nav>
  );
}
```

### Sidebar
```tsx
// Figma: Fixed width 240, vertical auto-layout, fill height
export function Sidebar() {
  return (
    <aside className="flex flex-col w-60 h-screen bg-neutral-50 border-r border-neutral-200">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-4 border-b border-neutral-200">
        <Logo className="h-8 w-8" />
        <span className="font-semibold">Dashboard</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <NavItem icon={<HomeIcon />} label="Home" active />
        <NavItem icon={<ChartIcon />} label="Analytics" />
        <NavItem icon={<UsersIcon />} label="Customers" />
        <NavItem icon={<SettingsIcon />} label="Settings" />
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-neutral-200">
        <UserMenu />
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active }: NavItemProps) {
  return (
    <a
      href="#"
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
        active
          ? 'bg-primary-50 text-primary-700'
          : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
      )}
    >
      {icon}
      {label}
    </a>
  );
}
```

---

## Cards

### Feature Card
```tsx
// Figma: Vertical stack, padding 24, gap 16, rounded 12, shadow
export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-4 p-6 bg-white rounded-xl shadow-sm">
      <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg">
        {icon}
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
        <p className="text-sm text-neutral-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
```

### Pricing Card
```tsx
// Figma: Vertical stack with highlighted variant
export function PricingCard({ plan, price, features, highlighted }: PricingCardProps) {
  return (
    <div className={cn(
      'flex flex-col p-6 rounded-2xl',
      highlighted
        ? 'bg-primary-600 text-white ring-4 ring-primary-600/20'
        : 'bg-white border border-neutral-200'
    )}>
      <div className="mb-6">
        <h3 className={cn(
          'text-lg font-semibold',
          highlighted ? 'text-white' : 'text-neutral-900'
        )}>{plan}</h3>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-4xl font-bold">${price}</span>
          <span className={cn(
            'text-sm',
            highlighted ? 'text-primary-200' : 'text-neutral-500'
          )}>/month</span>
        </div>
      </div>

      <ul className="flex-1 space-y-3 mb-6">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm">
            <CheckIcon className={cn(
              'h-5 w-5',
              highlighted ? 'text-primary-200' : 'text-primary-600'
            )} />
            {feature}
          </li>
        ))}
      </ul>

      <button className={cn(
        'w-full py-3 rounded-lg font-medium transition-colors',
        highlighted
          ? 'bg-white text-primary-600 hover:bg-primary-50'
          : 'bg-primary-600 text-white hover:bg-primary-700'
      )}>
        Get started
      </button>
    </div>
  );
}
```

### Stat Card
```tsx
// Figma: Horizontal layout, space-between
export function StatCard({ label, value, change, trend }: StatCardProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-neutral-200">
      <div>
        <p className="text-sm text-neutral-500">{label}</p>
        <p className="text-2xl font-semibold text-neutral-900 mt-1">{value}</p>
      </div>
      <div className={cn(
        'flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium',
        trend === 'up' ? 'bg-success-100 text-success-700' : 'bg-error-100 text-error-700'
      )}>
        {trend === 'up' ? <ArrowUpIcon className="h-4 w-4" /> : <ArrowDownIcon className="h-4 w-4" />}
        {change}%
      </div>
    </div>
  );
}
```

---

## Lists

### User List Item
```tsx
// Figma: Horizontal, gap 12, padding 12 16
export function UserListItem({ avatar, name, email, role }: UserListItemProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 hover:bg-neutral-50 transition-colors">
      <img
        src={avatar}
        alt={name}
        className="h-10 w-10 rounded-full object-cover"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-neutral-900 truncate">{name}</p>
        <p className="text-sm text-neutral-500 truncate">{email}</p>
      </div>
      <span className="px-2 py-1 text-xs font-medium bg-neutral-100 text-neutral-700 rounded-full">
        {role}
      </span>
    </div>
  );
}
```

### Setting Item
```tsx
// Figma: Space-between, with toggle
export function SettingItem({ label, description, enabled, onChange }: SettingItemProps) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex-1 pr-4">
        <p className="text-sm font-medium text-neutral-900">{label}</p>
        <p className="text-sm text-neutral-500 mt-0.5">{description}</p>
      </div>
      <Switch checked={enabled} onChange={onChange} />
    </div>
  );
}
```

---

## Forms

### Input Group
```tsx
// Figma: Vertical stack, gap 6
export function InputGroup({ label, error, children }: InputGroupProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-neutral-700">{label}</label>
      {children}
      {error && <p className="text-sm text-error-600">{error}</p>}
    </div>
  );
}
```

### Search Input
```tsx
// Figma: Input with left icon
export function SearchInput({ value, onChange, placeholder }: SearchInputProps) {
  return (
    <div className="relative">
      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg text-sm placeholder:text-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
      />
    </div>
  );
}
```

---

## Hero Sections

### Centered Hero
```tsx
// Figma: Centered content, max-width constrained
export function CenteredHero() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-primary-700 bg-primary-100 rounded-full mb-6">
          <SparklesIcon className="h-4 w-4" />
          New feature available
        </span>
        <h1 className="text-5xl font-bold text-neutral-900 tracking-tight">
          Build beautiful products faster
        </h1>
        <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
          Everything you need to create stunning user experiences.
          Design systems, components, and best practices built in.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <button className="px-6 py-3 text-base font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
            Get started free
          </button>
          <button className="px-6 py-3 text-base font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50">
            View demo
          </button>
        </div>
      </div>
    </section>
  );
}
```

### Split Hero
```tsx
// Figma: Two column layout, image right
export function SplitHero() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h1 className="text-5xl font-bold text-neutral-900 tracking-tight">
              The modern way to build software
            </h1>
            <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
              Streamline your workflow with our powerful platform.
              Ship faster, collaborate better, and build with confidence.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <button className="px-6 py-3 text-base font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                Start building
              </button>
              <button className="inline-flex items-center gap-2 text-base font-medium text-primary-600 hover:text-primary-700">
                Learn more <ArrowRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100">
              <img
                src="/hero-image.png"
                alt="Product screenshot"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```
