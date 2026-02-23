<script lang="ts">
  import { onMount } from 'svelte';
  import { isAuthenticated, getCurrentUser, clearMockUserData, type MockUserData } from '../../lib/mock/user';
  import { trackLogout } from '../../lib/demo/odp';

  interface NavItem {
    label: string;
    href: string;
  }

  let { navItems }: { navItems: NavItem[] } = $props();
  let isOpen = $state(false);
  let authChecked = $state(false);
  let isLoggedIn = $state(false);
  let userData = $state<MockUserData | null>(null);

  onMount(() => {
    isLoggedIn = isAuthenticated();
    if (isLoggedIn) {
      userData = getCurrentUser();
    }
    authChecked = true;

    // Listen for storage changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'prism-bank-user') {
        isLoggedIn = isAuthenticated();
        userData = isLoggedIn ? getCurrentUser() : null;
      }
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  });

  function toggle() {
    isOpen = !isOpen;
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function close() {
    isOpen = false;
    document.body.style.overflow = '';
  }

  function openLogin() {
    close();
    window.dispatchEvent(new CustomEvent('auth:open-login'));
  }

  function openSignup() {
    close();
    window.dispatchEvent(new CustomEvent('auth:open-signup'));
  }

  function handleSignOut() {
    trackLogout();
    clearMockUserData();
    window.location.href = '/';
  }
</script>

<!-- Hamburger Button - Brightstream style -->
<button
  onclick={toggle}
  class="mobile-menu-btn"
  class:active={isOpen}
  aria-label="Toggle menu"
  aria-expanded={isOpen}
>
  <span></span>
  <span></span>
  <span></span>
</button>

<!-- Full-screen Mobile Menu Overlay -->
<div class="mobile-menu" class:active={isOpen}>
  <button class="mobile-menu-close" onclick={close} aria-label="Close menu">×</button>

  <ul class="mobile-menu-links">
    {#each navItems as item, index}
      <li style="transition-delay: {0.1 + index * 0.05}s">
        <a href={item.href} onclick={close}>{item.label}</a>
      </li>
    {/each}

    {#if authChecked}
      {#if isLoggedIn && userData}
        <li style="transition-delay: {0.1 + navItems.length * 0.05}s">
          <a href="/account" onclick={close}>My Account</a>
        </li>
        <li style="transition-delay: {0.15 + navItems.length * 0.05}s">
          <button class="mobile-nav-cta logout" onclick={handleSignOut}>Sign Out</button>
        </li>
      {:else}
        <li style="transition-delay: {0.1 + navItems.length * 0.05}s">
          <button class="mobile-link-btn" onclick={openLogin}>Log in</button>
        </li>
        <li style="transition-delay: {0.15 + navItems.length * 0.05}s">
          <button class="mobile-nav-cta" onclick={openSignup}>Get Started</button>
        </li>
      {/if}
    {/if}
  </ul>
</div>

<style>
  /* Mobile Menu Button - Animated hamburger */
  .mobile-menu-btn {
    display: flex;
    flex-direction: column;
    gap: 6px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
    z-index: 10001;
    position: relative;
  }

  .mobile-menu-btn span {
    width: 28px;
    height: 2px;
    background: #fefdfb;
    border-radius: 2px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    transform-origin: center;
  }

  .mobile-menu-btn.active span:nth-child(1) {
    transform: translateY(8px) rotate(45deg);
  }

  .mobile-menu-btn.active span:nth-child(2) {
    opacity: 0;
    transform: scaleX(0);
  }

  .mobile-menu-btn.active span:nth-child(3) {
    transform: translateY(-8px) rotate(-45deg);
  }

  /* Full-screen Mobile Menu Overlay */
  .mobile-menu {
    position: fixed;
    top: 0;
    right: -100%;
    width: 100%;
    height: 100vh;
    background: rgba(10, 22, 40, 0.98);
    backdrop-filter: blur(20px);
    z-index: 10000;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    padding: 2rem;
  }

  .mobile-menu.active {
    right: 0;
  }

  /* Close button */
  .mobile-menu-close {
    position: absolute;
    top: 1.5rem;
    right: 1.5rem;
    width: 40px;
    height: 40px;
    border: none;
    background: #f8f6f1;
    border-radius: 50%;
    font-size: 1.8rem;
    color: #0a1628;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    line-height: 1;
    padding: 0;
    z-index: 10001;
  }

  .mobile-menu-close:hover {
    background: #fefdfb;
    color: #0a1628;
    transform: rotate(90deg);
  }

  /* Menu links */
  .mobile-menu-links {
    list-style: none;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 0;
    margin: 0;
  }

  .mobile-menu-links li {
    opacity: 0;
    transform: translateX(30px);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .mobile-menu.active .mobile-menu-links li {
    opacity: 1;
    transform: translateX(0);
  }

  .mobile-menu-links a,
  .mobile-link-btn {
    color: #fefdfb;
    text-decoration: none;
    font-size: 1.4rem;
    font-weight: 400;
    letter-spacing: 0.5px;
    transition: all 0.3s ease;
    display: inline-block;
    position: relative;
    background: none;
    border: none;
    cursor: pointer;
    font-family: inherit;
  }

  .mobile-menu-links a::after,
  .mobile-link-btn::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, #d4af37, transparent);
    transition: width 0.3s ease;
  }

  .mobile-menu-links a:active::after,
  .mobile-menu-links a:hover::after,
  .mobile-link-btn:hover::after {
    width: 100%;
  }

  /* CTA button in mobile menu */
  .mobile-nav-cta {
    background: #d4af37;
    color: #0a1628;
    padding: 1rem 2.5rem;
    border-radius: 50px;
    font-size: 1.2rem;
    margin-top: 1rem;
    border: none;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
    font-family: inherit;
  }

  .mobile-nav-cta:hover {
    background: #fefdfb;
    transform: translateY(-2px);
    box-shadow: 4px 2px 16px rgba(212, 175, 55, 0.3);
  }

  .mobile-nav-cta::after {
    display: none;
  }

  .mobile-nav-cta.logout {
    background: transparent;
    color: #f87171;
    border: 2px solid #f87171;
  }

  .mobile-nav-cta.logout:hover {
    background: #f87171;
    color: #fefdfb;
  }
</style>
