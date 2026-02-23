---
name: dashboard-studio
description: Build data-dense internal applications, admin panels, and analytics dashboards with professional UX patterns. Use when creating dashboards, data tables, admin interfaces, analytics views, settings pages, or any internal tooling UI. Specializes in information hierarchy, data visualization patterns, and complex form layouts.
---

# Dashboard Studio

Create professional, data-dense internal applications with excellent information hierarchy and user experience.

## Dashboard Layout Patterns

### Pattern 1: Sidebar + Main Content
```tsx
<div className="flex h-screen bg-neutral-50">
  {/* Sidebar */}
  <aside className="w-64 bg-white border-r border-neutral-200 flex flex-col">
    {/* Logo */}
    <div className="h-16 flex items-center px-6 border-b border-neutral-200">
      <Logo className="h-8" />
    </div>

    {/* Navigation */}
    <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
      <NavSection title="Overview">
        <NavItem icon={HomeIcon} label="Dashboard" active />
        <NavItem icon={ChartIcon} label="Analytics" />
      </NavSection>
      <NavSection title="Management">
        <NavItem icon={UsersIcon} label="Users" />
        <NavItem icon={PackageIcon} label="Products" />
        <NavItem icon={ShoppingCartIcon} label="Orders" />
      </NavSection>
    </nav>

    {/* User menu */}
    <div className="p-4 border-t border-neutral-200">
      <UserMenu />
    </div>
  </aside>

  {/* Main content */}
  <main className="flex-1 flex flex-col overflow-hidden">
    {/* Header */}
    <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold text-neutral-900">Dashboard</h1>
      <div className="flex items-center gap-4">
        <SearchCommand />
        <NotificationBell />
      </div>
    </header>

    {/* Content */}
    <div className="flex-1 overflow-y-auto p-6">
      {/* Page content */}
    </div>
  </main>
</div>
```

### Pattern 2: Top Nav + Sidebar (Collapsible)
```tsx
<div className="flex flex-col h-screen">
  {/* Top nav */}
  <header className="h-14 bg-neutral-900 text-white flex items-center px-4">
    <button onClick={toggleSidebar} className="p-2 hover:bg-neutral-800 rounded-lg mr-4">
      <MenuIcon className="h-5 w-5" />
    </button>
    <Logo className="h-6" />
    <div className="flex-1" />
    <GlobalSearch />
    <UserAvatar />
  </header>

  <div className="flex flex-1 overflow-hidden">
    {/* Collapsible sidebar */}
    <aside className={cn(
      'bg-white border-r border-neutral-200 transition-all duration-200',
      sidebarOpen ? 'w-64' : 'w-16'
    )}>
      {/* Nav items with collapsible labels */}
    </aside>

    <main className="flex-1 overflow-y-auto bg-neutral-50 p-6">
      {/* Content */}
    </main>
  </div>
</div>
```

## Data Table Patterns

### Full-Featured Data Table
```tsx
<div className="bg-white rounded-xl border border-neutral-200">
  {/* Table header */}
  <div className="px-6 py-4 border-b border-neutral-200">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-neutral-900">Users</h2>
        <p className="text-sm text-neutral-500">Manage your team members</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="px-4 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50">
          Export
        </button>
        <button className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
          Add user
        </button>
      </div>
    </div>

    {/* Filters */}
    <div className="flex items-center gap-3 mt-4">
      <SearchInput placeholder="Search users..." className="w-64" />
      <Select placeholder="Role" options={roleOptions} />
      <Select placeholder="Status" options={statusOptions} />
      {hasFilters && (
        <button className="text-sm text-neutral-500 hover:text-neutral-700">
          Clear filters
        </button>
      )}
    </div>
  </div>

  {/* Table */}
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead>
        <tr className="border-b border-neutral-200 bg-neutral-50">
          <th className="w-12 px-6 py-3">
            <Checkbox />
          </th>
          <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">
            User
          </th>
          <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">
            Role
          </th>
          <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">
            Status
          </th>
          <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">
            Last active
          </th>
          <th className="w-12 px-6 py-3" />
        </tr>
      </thead>
      <tbody className="divide-y divide-neutral-200">
        {users.map(user => (
          <tr key={user.id} className="hover:bg-neutral-50">
            <td className="px-6 py-4">
              <Checkbox />
            </td>
            <td className="px-6 py-4">
              <div className="flex items-center gap-3">
                <Avatar src={user.avatar} alt={user.name} size="sm" />
                <div>
                  <p className="text-sm font-medium text-neutral-900">{user.name}</p>
                  <p className="text-sm text-neutral-500">{user.email}</p>
                </div>
              </div>
            </td>
            <td className="px-6 py-4">
              <span className="text-sm text-neutral-700">{user.role}</span>
            </td>
            <td className="px-6 py-4">
              <Badge variant={user.status === 'active' ? 'success' : 'neutral'}>
                {user.status}
              </Badge>
            </td>
            <td className="px-6 py-4">
              <span className="text-sm text-neutral-500">{user.lastActive}</span>
            </td>
            <td className="px-6 py-4">
              <DropdownMenu>
                <DropdownItem>Edit</DropdownItem>
                <DropdownItem>View details</DropdownItem>
                <DropdownItem variant="destructive">Delete</DropdownItem>
              </DropdownMenu>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* Pagination */}
  <div className="px-6 py-4 border-t border-neutral-200 flex items-center justify-between">
    <p className="text-sm text-neutral-500">
      Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
      <span className="font-medium">97</span> results
    </p>
    <Pagination currentPage={1} totalPages={10} />
  </div>
</div>
```

## Stat Cards

### Stat Card Grid
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  <StatCard
    label="Total Revenue"
    value="$45,231.89"
    change="+20.1%"
    trend="up"
    icon={DollarIcon}
  />
  <StatCard
    label="Subscriptions"
    value="+2,350"
    change="+180.1%"
    trend="up"
    icon={UsersIcon}
  />
  <StatCard
    label="Sales"
    value="+12,234"
    change="+19%"
    trend="up"
    icon={CreditCardIcon}
  />
  <StatCard
    label="Active Now"
    value="+573"
    change="+201"
    trend="up"
    icon={ActivityIcon}
  />
</div>
```

### Stat Card Component
```tsx
function StatCard({ label, value, change, trend, icon: Icon }: StatCardProps) {
  return (
    <div className="p-6 bg-white rounded-xl border border-neutral-200">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-neutral-500">{label}</span>
        <Icon className="h-5 w-5 text-neutral-400" />
      </div>
      <div className="mt-2">
        <span className="text-2xl font-semibold text-neutral-900">{value}</span>
      </div>
      <div className="mt-2 flex items-center gap-1">
        {trend === 'up' ? (
          <ArrowUpIcon className="h-4 w-4 text-success-500" />
        ) : (
          <ArrowDownIcon className="h-4 w-4 text-error-500" />
        )}
        <span className={cn(
          'text-sm font-medium',
          trend === 'up' ? 'text-success-600' : 'text-error-600'
        )}>
          {change}
        </span>
        <span className="text-sm text-neutral-500">from last month</span>
      </div>
    </div>
  );
}
```

## Chart Containers

### Chart Card
```tsx
<div className="bg-white rounded-xl border border-neutral-200">
  <div className="px-6 py-4 border-b border-neutral-200">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-base font-semibold text-neutral-900">Revenue Over Time</h3>
        <p className="text-sm text-neutral-500">Monthly revenue for the last 12 months</p>
      </div>
      <Select
        value={timeRange}
        onChange={setTimeRange}
        options={[
          { value: '7d', label: 'Last 7 days' },
          { value: '30d', label: 'Last 30 days' },
          { value: '90d', label: 'Last 90 days' },
          { value: '12m', label: 'Last 12 months' },
        ]}
      />
    </div>
  </div>
  <div className="p-6">
    <div className="h-80">
      {/* Chart component (Recharts, Chart.js, etc.) */}
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="month" stroke="#9CA3AF" fontSize={12} />
          <YAxis stroke="#9CA3AF" fontSize={12} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#4F46E5"
            fill="#4F46E5"
            fillOpacity={0.1}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
</div>
```

## Form Patterns

### Settings Form
```tsx
<div className="max-w-2xl">
  <div className="bg-white rounded-xl border border-neutral-200">
    <div className="px-6 py-4 border-b border-neutral-200">
      <h2 className="text-lg font-semibold text-neutral-900">Profile Settings</h2>
      <p className="text-sm text-neutral-500">Update your personal information</p>
    </div>

    <form className="p-6 space-y-6">
      {/* Avatar upload */}
      <div className="flex items-center gap-6">
        <Avatar src={user.avatar} size="lg" />
        <div>
          <button type="button" className="text-sm font-medium text-primary-600 hover:text-primary-700">
            Change photo
          </button>
          <p className="text-xs text-neutral-500 mt-1">JPG, PNG. Max 2MB</p>
        </div>
      </div>

      {/* Two-column grid for form fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <InputGroup label="First name">
          <Input value={firstName} onChange={setFirstName} />
        </InputGroup>
        <InputGroup label="Last name">
          <Input value={lastName} onChange={setLastName} />
        </InputGroup>
      </div>

      <InputGroup label="Email">
        <Input type="email" value={email} onChange={setEmail} />
      </InputGroup>

      <InputGroup label="Bio">
        <Textarea value={bio} onChange={setBio} rows={4} />
        <p className="text-xs text-neutral-500 mt-1">Max 200 characters</p>
      </InputGroup>

      {/* Form actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-200">
        <button type="button" className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-900">
          Cancel
        </button>
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
          Save changes
        </button>
      </div>
    </form>
  </div>
</div>
```

## Navigation Components

### Nav Item
```tsx
function NavItem({ icon: Icon, label, active, href }: NavItemProps) {
  return (
    <a
      href={href}
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
        active
          ? 'bg-primary-50 text-primary-700'
          : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
      )}
    >
      <Icon className={cn('h-5 w-5', active ? 'text-primary-600' : 'text-neutral-400')} />
      {label}
    </a>
  );
}
```

### Breadcrumb
```tsx
function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="flex items-center gap-2 text-sm">
      {items.map((item, i) => (
        <Fragment key={item.href}>
          {i > 0 && <ChevronRightIcon className="h-4 w-4 text-neutral-400" />}
          <a
            href={item.href}
            className={cn(
              i === items.length - 1
                ? 'text-neutral-900 font-medium'
                : 'text-neutral-500 hover:text-neutral-700'
            )}
          >
            {item.label}
          </a>
        </Fragment>
      ))}
    </nav>
  );
}
```

## Empty States

```tsx
function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="h-12 w-12 rounded-full bg-neutral-100 flex items-center justify-center mb-4">
        <Icon className="h-6 w-6 text-neutral-400" />
      </div>
      <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
      <p className="text-sm text-neutral-500 mt-1 max-w-sm">{description}</p>
      {action && (
        <button className="mt-4 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
          {action.label}
        </button>
      )}
    </div>
  );
}
```

## Loading States

```tsx
// Skeleton for table row
function TableRowSkeleton() {
  return (
    <tr className="animate-pulse">
      <td className="px-6 py-4">
        <div className="h-4 w-4 bg-neutral-200 rounded" />
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-neutral-200 rounded-full" />
          <div className="space-y-2">
            <div className="h-4 w-32 bg-neutral-200 rounded" />
            <div className="h-3 w-48 bg-neutral-200 rounded" />
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-20 bg-neutral-200 rounded" />
      </td>
      <td className="px-6 py-4">
        <div className="h-6 w-16 bg-neutral-200 rounded-full" />
      </td>
    </tr>
  );
}

// Skeleton for stat card
function StatCardSkeleton() {
  return (
    <div className="p-6 bg-white rounded-xl border border-neutral-200 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-4 w-24 bg-neutral-200 rounded" />
        <div className="h-5 w-5 bg-neutral-200 rounded" />
      </div>
      <div className="h-8 w-32 bg-neutral-200 rounded mt-2" />
      <div className="h-4 w-40 bg-neutral-200 rounded mt-2" />
    </div>
  );
}
```

## Dashboard Best Practices

1. **Information hierarchy**: Most important data first/largest
2. **Consistent spacing**: Use design system spacing scale
3. **Clear visual groups**: Cards, borders, background colors
4. **Actionable metrics**: Link stats to detailed views
5. **Responsive tables**: Horizontal scroll or card view on mobile
6. **Loading states**: Skeletons match content layout
7. **Empty states**: Guide users on what to do next
8. **Keyboard navigation**: Tab order, shortcuts
