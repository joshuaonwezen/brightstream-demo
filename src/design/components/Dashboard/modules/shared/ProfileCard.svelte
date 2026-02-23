<script lang="ts">
  /**
   * ProfileCard Module
   * User identity card showing avatar, name, email, location, and membership
   * Supports business variant with company name and role badge
   */
  import SectionCard from '../../SectionCard.svelte';
  import type { UserProfile, AccountType } from '../../types';

  interface Props {
    profile: UserProfile;
    accountType: AccountType;
  }

  let { profile, accountType }: Props = $props();

  const isBusiness = $derived(accountType === 'business');

  // Format member since date
  function formatMemberSince(dateStr?: string): string {
    if (!dateStr) return 'Member';
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = date.toLocaleDateString('en-US', { month: 'long' });
    return `Member since ${month} ${year}`;
  }

  // Generate initials for fallback avatar
  const initials = $derived(
    `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`.toUpperCase()
  );
</script>

<div class="profile-card-wrapper">
  <div class="profile-card">
    <!-- Gradient banner -->
    <div class="profile-banner"></div>

    <div class="profile-content">
      <!-- Avatar -->
      <div class="avatar-container">
        {#if profile.avatar}
          <img
            src={profile.avatar}
            alt={`${profile.firstName} ${profile.lastName}`}
            class="avatar-image"
          />
        {:else}
          <div class="avatar-fallback">
            {initials}
          </div>
        {/if}
      </div>

      <!-- Name and role -->
      <div class="profile-identity">
        <h3 class="profile-name">
          {profile.firstName} {profile.lastName}
        </h3>
        {#if isBusiness && profile.role}
          <span class="role-badge">{profile.role}</span>
        {/if}
      </div>

      <!-- Company (business only) -->
      {#if isBusiness && profile.companyName}
        <p class="profile-company">{profile.companyName}</p>
      {/if}

      <!-- Email -->
      <p class="profile-email">{profile.email}</p>

      <!-- Location -->
      {#if profile.location}
        <p class="profile-location">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          {profile.location.city}, {profile.location.state}
        </p>
      {/if}

      <!-- Member badge -->
      <div class="member-badge">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
        </svg>
        {formatMemberSince(profile.memberSince)}
      </div>
    </div>
  </div>
</div>

<style>
  .profile-card-wrapper {
    /* Wrapper for potential future enhancements */
  }

  .profile-card {
    background: var(--bg-card, #ffffff);
    border-radius: var(--radius-xl, 24px);
    box-shadow: var(--shadow-card, 0 2px 8px rgba(10, 22, 40, 0.04));
    border: 1px solid var(--border, rgba(10, 22, 40, 0.08));
    overflow: hidden;
    transition: box-shadow var(--transition-slow, 300ms ease);
  }

  .profile-card:hover {
    box-shadow: var(--shadow-card-hover, 0 10px 30px rgba(10, 22, 40, 0.08));
  }

  .profile-banner {
    height: 80px;
    background: linear-gradient(
      135deg,
      var(--bg-secondary, #f8f6f1) 0%,
      var(--accent-light, rgba(212, 175, 55, 0.15)) 100%
    );
  }

  .profile-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 0 1.5rem 1.5rem;
    margin-top: -44px;
  }

  .avatar-container {
    width: 88px;
    height: 88px;
    border-radius: 50%;
    border: 4px solid var(--bg-card, #ffffff);
    box-shadow: 0 4px 12px rgba(10, 22, 40, 0.1);
    overflow: hidden;
    background: var(--bg-card, #ffffff);
  }

  .avatar-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .avatar-fallback {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, var(--accent, #d4af37), var(--accent-secondary, #0d4d56));
    color: white;
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 1.75rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .profile-identity {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    margin-top: 0.875rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .profile-name {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 1.375rem;
    font-weight: 700;
    color: var(--text-primary, #0a1628);
    letter-spacing: -0.015em;
    margin: 0;
  }

  .role-badge {
    display: inline-flex;
    padding: 0.25rem 0.625rem;
    background: var(--accent-secondary-light, rgba(13, 77, 86, 0.1));
    color: var(--accent-secondary, #0d4d56);
    font-size: 0.6875rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    border-radius: var(--radius-full, 9999px);
  }

  .profile-company {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.9375rem;
    font-weight: 500;
    color: var(--text-secondary, #4b5563);
    margin: 0.25rem 0 0;
  }

  .profile-email {
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.875rem;
    color: var(--text-secondary, #4b5563);
    margin: 0.5rem 0 0;
    word-break: break-all;
  }

  .profile-location {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.875rem;
    color: var(--text-muted, #6b7280);
    margin: 0.375rem 0 0;
  }

  .profile-location :global(svg) {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  .member-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    margin-top: 1rem;
    padding: 0.5rem 1rem;
    background: var(--accent-light, rgba(212, 175, 55, 0.1));
    border: 1px solid var(--border-accent, rgba(212, 175, 55, 0.2));
    border-radius: var(--radius-full, 9999px);
    color: var(--accent, #d4af37);
    font-family: var(--font-body, 'Jost', system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  .member-badge :global(svg) {
    width: 16px;
    height: 16px;
  }
</style>
