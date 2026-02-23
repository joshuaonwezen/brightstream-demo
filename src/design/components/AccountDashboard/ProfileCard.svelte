<script lang="ts">
  import type { MockUser } from '../../../lib/mock/user';

  interface Props {
    user: MockUser;
  }

  let { user }: Props = $props();
</script>

<div class="profile-card">
  <div class="p-6 flex flex-col items-center text-center">
    <!-- Avatar -->
    <div class="mb-4">
      <div class="avatar-wrapper">
        <img
          src={user.picture.large}
          alt={`${user.name.first} ${user.name.last}`}
          class="w-full h-full object-cover"
        />
      </div>
    </div>

    <!-- Name -->
    <h2 class="profile-name">
      {user.name.first} {user.name.last}
    </h2>

    <!-- Email -->
    <p class="profile-email">
      {user.email}
    </p>

    <!-- Location -->
    <p class="profile-location">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
      {user.location.city}, {user.location.state}
    </p>

    <!-- Member Badge -->
    <div class="member-badge">
      Member since 2024
    </div>
  </div>
</div>

<style>
  .profile-card {
    background: var(--bg-card);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-card);
    height: 100%;
    border: 1px solid var(--border);
    position: relative;
    overflow: hidden;
    transition: box-shadow var(--transition-slow), transform var(--transition-slow);
  }

  .profile-card:hover {
    box-shadow: var(--shadow-card-hover);
  }

  .profile-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 80px;
    background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--accent-light) 100%);
    pointer-events: none;
  }

  .avatar-wrapper {
    width: 5.5rem;
    height: 5.5rem;
    border-radius: 9999px;
    border: 3px solid var(--accent);
    box-shadow: 0 0 0 4px var(--bg-card), 0 4px 12px rgba(10, 22, 40, 0.1);
    overflow: hidden;
    position: relative;
    z-index: 1;
  }

  .profile-name {
    font-size: 1.375rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.5rem;
    letter-spacing: -0.015em;
  }

  .profile-email {
    font-size: 0.875rem;
    color: var(--text-secondary);
    margin-bottom: 0.5rem;
    word-break: break-all;
  }

  .profile-location {
    font-size: 0.875rem;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    gap: 0.375rem;
    justify-content: center;
  }

  .member-badge {
    margin-top: 1.25rem;
    padding: 0.5rem 1rem;
    border-radius: var(--radius-full);
    background: var(--accent-light);
    border: 1px solid var(--border-accent);
    color: var(--accent);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.025em;
    text-transform: uppercase;
  }
</style>
