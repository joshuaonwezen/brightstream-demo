---
id: story-1.5
epic: 1
title: Base Layout Component
status: completed
priority: high
points: 5
assignee: ''
tags: [foundation, layout, header, footer, navigation]
created: 2025-12-11
---

# Story 1.5: Base Layout Component

## User Story

As a **developer**,
I want **a base Layout component with the Mosaic Bank header and footer**,
So that **all pages have consistent site chrome**.

## Requirements Covered

- **UX**: Section 8.1 (Navigation Pattern) - header/footer structure
- **NFR1**: Visual Impact - professional site chrome
- **NFR4**: Responsiveness - mobile navigation

## Acceptance Criteria

### AC 1.5.1: Header Displays Correctly

**Given** a page using the Layout component
**When** the page renders
**Then** the Header component displays at the top with:
  - Mosaic Bank logo (text "Mosaic Bank" initially)
  - Navigation items: Home, Personal, Business, About
  - Gold CTA button "Open Account"

### AC 1.5.2: Header Sticky Behavior

**Given** the header
**When** the user scrolls down the page
**Then** the header remains fixed at the top
**And** a subtle shadow appears on scroll

### AC 1.5.3: Footer Displays Correctly

**Given** a page using the Layout component
**When** the page renders
**Then** the Footer component displays at the bottom with:
  - Logo and copyright text ("© 2024 Mosaic Bank")
  - Footer link columns (Products, Company, Legal)
  - Placeholder social media icons

### AC 1.5.4: SEO Meta Tags

**Given** a page using the Layout component with title and description props
**When** the page renders
**Then** the `<title>` tag contains the provided title
**And** the `<meta name="description">` contains the provided description

### AC 1.5.5: Theme Applied

**Given** the Layout component
**When** it renders
**Then** `data-theme="mosaic"` is set on the `<html>` element
**And** the global CSS stylesheet is included

### AC 1.5.6: Mobile Navigation

**Given** a mobile viewport (< 768px)
**When** the header renders
**Then** a hamburger menu icon replaces the nav items
**And** clicking the hamburger opens a slide-in drawer
**And** the drawer contains all navigation links

### AC 1.5.7: Mobile Nav is Svelte Island

**Given** the mobile navigation drawer
**When** it's implemented
**Then** it's a Svelte component with `client:media="(max-width: 768px)"` directive
**And** desktop users don't load the mobile nav JavaScript

## Technical Notes

### Layout Component (src/layouts/Layout.astro)

```astro
---
import Header from '../components/ui/Header.astro';
import Footer from '../components/ui/Footer.astro';
import PreviewBanner from '../components/ui/PreviewBanner.astro';
import '../styles/global.css';

interface Props {
  title?: string;
  description?: string;
}

const { title = 'Mosaic Bank', description = 'Building Your Financial Future, Piece by Piece' } = Astro.props;
const isPreview = Astro.cookies.get('opti-preview')?.value === 'true';
---

<!DOCTYPE html>
<html lang="en" data-theme="mosaic">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content={description} />
  <title>{title} | Mosaic Bank</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
</head>
<body class="min-h-screen flex flex-col bg-base-100">
  {isPreview && <PreviewBanner />}
  <Header />
  <main class="flex-1">
    <slot />
  </main>
  <Footer />
</body>
</html>
```

### Header Component (src/components/ui/Header.astro)

```astro
---
import Navigation from './Navigation.svelte';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Personal', href: '/personal-banking' },
  { label: 'Business', href: '/business-banking' },
  { label: 'About', href: '/about' },
];
---

<header class="sticky top-0 z-50 bg-base-100 transition-shadow" id="main-header">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16 md:h-20">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2">
        <span class="text-2xl font-heading font-bold text-primary">
          Mosaic Bank
        </span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8">
        {navItems.map(item => (
          <a
            href={item.href}
            class="text-neutral-700 hover:text-primary font-medium transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <!-- CTA Button (Desktop) -->
      <div class="hidden md:block">
        <a
          href="/account"
          class="btn btn-secondary"
        >
          Open Account
        </a>
      </div>

      <!-- Mobile Navigation -->
      <div class="md:hidden">
        <Navigation client:media="(max-width: 768px)" navItems={navItems} />
      </div>
    </div>
  </div>
</header>

<script>
  // Add shadow on scroll
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header?.classList.add('shadow-md');
    } else {
      header?.classList.remove('shadow-md');
    }
  });
</script>
```

### Mobile Navigation (src/components/ui/Navigation.svelte)

```svelte
<script lang="ts">
  interface NavItem {
    label: string;
    href: string;
  }

  let { navItems }: { navItems: NavItem[] } = $props();
  let isOpen = $state(false);

  function toggle() {
    isOpen = !isOpen;
  }

  function close() {
    isOpen = false;
  }
</script>

<!-- Hamburger Button -->
<button
  onclick={toggle}
  class="p-2 text-neutral-700 hover:text-primary"
  aria-label="Toggle menu"
  aria-expanded={isOpen}
>
  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    {#if isOpen}
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
    {:else}
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
    {/if}
  </svg>
</button>

<!-- Backdrop -->
{#if isOpen}
  <div
    class="fixed inset-0 bg-black/50 z-40"
    onclick={close}
    aria-hidden="true"
  ></div>
{/if}

<!-- Slide-in Drawer -->
<div
  class="fixed top-0 right-0 h-full w-72 bg-base-100 z-50 transform transition-transform duration-300 {isOpen ? 'translate-x-0' : 'translate-x-full'}"
>
  <div class="p-6">
    <div class="flex justify-between items-center mb-8">
      <span class="text-xl font-heading font-bold text-primary">Menu</span>
      <button onclick={close} class="p-2" aria-label="Close menu">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <nav class="space-y-4">
      {#each navItems as item}
        <a
          href={item.href}
          class="block py-3 text-lg font-medium text-neutral-700 hover:text-primary border-b border-base-200"
          onclick={close}
        >
          {item.label}
        </a>
      {/each}
    </nav>

    <div class="mt-8">
      <a href="/account" class="btn btn-secondary w-full">
        Open Account
      </a>
    </div>
  </div>
</div>
```

### Footer Component (src/components/ui/Footer.astro)

```astro
---
const footerLinks = {
  products: [
    { label: 'Personal Banking', href: '/personal-banking' },
    { label: 'Business Banking', href: '/business-banking' },
    { label: 'Investments', href: '#' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Security', href: '#' },
  ],
};
---

<footer class="bg-primary text-primary-content">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
      <!-- Logo & Description -->
      <div class="md:col-span-1">
        <span class="text-2xl font-heading font-bold">Mosaic Bank</span>
        <p class="mt-4 text-sm opacity-80">
          Building your financial future, piece by piece.
        </p>
      </div>

      <!-- Products -->
      <div>
        <h4 class="font-semibold mb-4">Products</h4>
        <ul class="space-y-2">
          {footerLinks.products.map(link => (
            <li>
              <a href={link.href} class="text-sm opacity-80 hover:opacity-100 transition-opacity">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <!-- Company -->
      <div>
        <h4 class="font-semibold mb-4">Company</h4>
        <ul class="space-y-2">
          {footerLinks.company.map(link => (
            <li>
              <a href={link.href} class="text-sm opacity-80 hover:opacity-100 transition-opacity">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <!-- Legal -->
      <div>
        <h4 class="font-semibold mb-4">Legal</h4>
        <ul class="space-y-2">
          {footerLinks.legal.map(link => (
            <li>
              <a href={link.href} class="text-sm opacity-80 hover:opacity-100 transition-opacity">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="mt-12 pt-8 border-t border-primary-content/20">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-sm opacity-60">
          &copy; {new Date().getFullYear()} Mosaic Bank. All rights reserved.
        </p>
        <div class="flex gap-4">
          <!-- Social Icons (placeholders) -->
          <a href="#" class="opacity-60 hover:opacity-100" aria-label="Twitter">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
          <a href="#" class="opacity-60 hover:opacity-100" aria-label="LinkedIn">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</footer>
```

## Tasks/Subtasks

### Task 1: Create Layout Component [AC 1.5.4, AC 1.5.5]
- [x] Create `src/layouts/Layout.astro`
- [x] Add HTML boilerplate with `data-theme="mosaic"`
- [x] Import global.css styles
- [x] Add SEO meta tags (title, description props)
- [x] Add slot for page content

### Task 2: Create Header Component [AC 1.5.1]
- [x] Create `src/components/ui/Header.astro`
- [x] Add Mosaic Bank logo (text initially)
- [x] Add desktop navigation links (Home, Personal, Business, About)
- [x] Add gold CTA button "Open Account"

### Task 3: Implement Sticky Header [AC 1.5.2]
- [x] Add `sticky top-0` classes to header
- [x] Add scroll event listener for shadow
- [x] Implement shadow toggle on scroll > 10px

### Task 4: Create Footer Component [AC 1.5.3]
- [x] Create `src/components/ui/Footer.astro`
- [x] Add logo and copyright text
- [x] Add Products, Company, Legal link columns
- [x] Add social media icon placeholders

### Task 5: Create Mobile Navigation [AC 1.5.6, AC 1.5.7]
- [x] Create `src/components/ui/Navigation.svelte`
- [x] Implement hamburger button toggle
- [x] Implement slide-in drawer with nav links
- [x] Add backdrop overlay
- [x] Use `client:media="(max-width: 768px)"` directive

### Task 6: Integration
- [x] Import Header and Footer in Layout
- [x] Add PreviewBanner conditional (for Story 2.5)
- [x] Test layout renders correctly

### Task 7: Validation
- [x] Verify header displays on all pages
- [x] Verify footer displays on all pages
- [x] Test sticky header shadow on scroll
- [x] Test mobile menu open/close
- [x] Verify SEO meta tags in page source

## Dev Notes

### Architecture Context
- Layout component provides consistent site chrome for all pages
- Mobile navigation is a Svelte island - JS only loads on mobile
- PreviewBanner placeholder for CMS preview mode (Story 2.5)

### Svelte 5 Patterns
- Using `$props()` for component props
- Using `$state()` for reactive state
- Using native DOM events (onclick, not on:click)

### Testing Approach
- Manual testing of header/footer display
- Mobile navigation testing via browser dev tools
- No unit tests for layout components

## Dependencies

- **Blocked by**: Story 1.2 (Theme), Story 1.3 (Folder Structure)
- **Blocks**: Epic 2 (pages need layout), Epic 4 (demo pages)
- **Can parallel with**: Story 1.4

## Definition of Done

- [x] Layout.astro created with header and footer slots
- [x] Header displays logo, nav items, and CTA button
- [x] Header sticky on scroll with shadow
- [x] Footer displays logo, link columns, copyright
- [x] SEO meta tags populated from props
- [x] `data-theme="mosaic"` applied
- [x] Mobile hamburger menu shows on small screens
- [x] Mobile drawer opens/closes correctly
- [x] Navigation uses Svelte island with `client:media`
- [x] All links navigate correctly

---

## Dev Agent Record

### Implementation Plan
Create Layout.astro, Header.astro, Footer.astro, Navigation.svelte, and PreviewBanner.astro.

### Debug Log
No issues.

### Completion Notes
- Layout.astro with header/footer slot pattern
- Header with sticky behavior and scroll shadow
- Footer with link columns and social icons
- Navigation.svelte as Svelte 5 island with $state/$props
- PreviewBanner.astro for CMS preview mode
- Uses client:media directive for mobile-only JS loading

---

## File List
- src/layouts/Layout.astro (created)
- src/components/ui/Header.astro (created)
- src/components/ui/Footer.astro (created)
- src/components/ui/Navigation.svelte (created)
- src/components/ui/PreviewBanner.astro (created)
- src/pages/index.astro (updated to use Layout)

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Story completed - base layout with header/footer | Dev Agent (Amelia) |
