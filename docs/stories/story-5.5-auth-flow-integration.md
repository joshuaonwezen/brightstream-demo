---
id: story-5.5
epic: 5
title: Authentication Flow Integration
status: done
priority: high
points: 2
assignee: ''
tags: [integration, authentication, testing, demo-flow]
created: 2025-12-15
---

# Story 5.5: Authentication Flow Integration

## User Story

As a **demo presenter**,
I want **a seamless flow from homepage to authenticated dashboard**,
So that **I can demonstrate the complete customer journey in demos**.

## Requirements Covered

- Integration validation for FR24, FR25, FR26, FR27, FR30, FR31, FR32, FR33, FR34
- End-to-end demo flow verification

## Acceptance Criteria

### Complete Demo Flow

#### AC 5.5.1: Login Flow Sequence

**Given** a complete demo flow
**When** walking through the customer journey
**Then** the following sequence works smoothly:

1. **Homepage (logged out):** Header shows "Log In" and "Get Started"
2. **Click "Log In":** Modal opens with pre-populated credentials
3. **Click "Sign In":** Brief loading spinner (500ms-1s), then redirect to `/account`
4. **My Account:** Dashboard displays with user data, header shows avatar
5. **Click "Sign Out":** Returns to homepage, header reverts to logged-out state

#### AC 5.5.2: Sign Up Flow Sequence

**Given** a new user demo flow
**When** walking through sign-up
**Then** the following sequence works:

1. **Homepage:** Click "Get Started"
2. **Sign Up Modal:** Form displays with all fields
3. **Submit form:** Brief loading, redirect to `/account`
4. **Dashboard:** Shows newly generated user data

### Persistence Tests

#### AC 5.5.3: Page Refresh Persistence

**Given** the user is logged in
**When** they refresh the `/account` page
**Then** the auth state persists from localStorage
**And** the dashboard displays the same user data
**And** the header still shows logged-in state

#### AC 5.5.4: Navigation Persistence

**Given** the user is logged in on `/account`
**When** they navigate to homepage and back
**Then** the auth state persists
**And** no re-authentication is required

#### AC 5.5.5: Cross-Page Auth State

**Given** the user is logged in
**When** they navigate to any CMS page (e.g., `/personal-banking`)
**Then** the header shows logged-in state with avatar
**And** "My Account" is accessible from the dropdown

### New Tab Behavior

#### AC 5.5.6: New Tab Auth

**Given** the user is logged in on one tab
**When** they open the site in a new tab
**Then** the new tab shows logged-in state immediately
**And** navigating to `/account` works without re-login

### Fresh User Generation

#### AC 5.5.7: Sign Out Generates New User

**Given** a logged-in user
**When** they click "Sign Out" then "Log In" again
**Then** a completely new user is fetched from randomuser.me
**And** all account balances are regenerated
**And** all transactions are regenerated

#### AC 5.5.8: Different Demo Personas

**Given** multiple demo runs
**When** the presenter wants different users
**Then** each sign out + login cycle generates a unique persona
**And** the experience feels fresh each time

### Modal Behavior Integration

#### AC 5.5.9: Modal Switch Works

**Given** the Login modal is open
**When** user clicks "Don't have an account? Sign up"
**Then** the modal smoothly transitions to Sign Up form
**And** vice versa works correctly

#### AC 5.5.10: Modal Close on Background Click

**Given** either auth modal is open
**When** user clicks the backdrop
**Then** the modal closes without action
**And** no redirect occurs

#### AC 5.5.11: Modal Close on Escape

**Given** either auth modal is open
**When** user presses Escape key
**Then** the modal closes
**And** the page remains unchanged

### Error Handling

#### AC 5.5.12: API Failure Graceful Handling

**Given** the randomuser.me API is unavailable
**When** user attempts to log in
**Then** a fallback user is used
**And** the flow completes (degraded but functional)

#### AC 5.5.13: localStorage Unavailable

**Given** localStorage is disabled/unavailable
**When** the site loads
**Then** appropriate error handling occurs
**And** the site remains functional (logged-out state)

### Performance

#### AC 5.5.14: No Auth Flash

**Given** a logged-in user loads any page
**When** the page renders
**Then** there is no flash of logged-out → logged-in state
**And** the correct state renders immediately

#### AC 5.5.15: Modal Load Performance

**Given** the user clicks "Log In"
**When** the modal opens
**Then** user credentials are pre-populated within 1-2 seconds
**And** the UX feels responsive

## Technical Notes

### Integration Test Scenarios

These scenarios should be manually tested to ensure the complete flow works:

```markdown
## Manual Test Checklist

### Scenario 1: Fresh Visit → Login → Dashboard
- [ ] Clear localStorage
- [ ] Visit homepage
- [ ] Verify "Log In" and "Get Started" buttons visible
- [ ] Click "Log In"
- [ ] Verify modal opens with pre-populated username
- [ ] Click "Sign In"
- [ ] Verify brief loading spinner
- [ ] Verify redirect to /account
- [ ] Verify dashboard shows user data
- [ ] Verify header shows avatar

### Scenario 2: Sign Up Flow
- [ ] Clear localStorage
- [ ] Click "Get Started"
- [ ] Verify sign-up form displays
- [ ] Fill in any values
- [ ] Click "Create Account"
- [ ] Verify redirect to /account
- [ ] Verify dashboard shows (different) user data

### Scenario 3: Persistence
- [ ] While logged in, refresh page
- [ ] Verify still logged in
- [ ] Navigate to homepage
- [ ] Verify header still shows avatar
- [ ] Click "My Account" in dropdown
- [ ] Verify dashboard loads

### Scenario 4: Sign Out
- [ ] While logged in, click avatar
- [ ] Click "Sign Out"
- [ ] Verify redirect to homepage
- [ ] Verify header shows "Log In" and "Get Started"
- [ ] Navigate to /account
- [ ] Verify redirect or "Please log in" message

### Scenario 5: New User Each Time
- [ ] Log in, note the username
- [ ] Sign out
- [ ] Log in again
- [ ] Verify different username
- [ ] Verify different account balances
- [ ] Verify different transactions

### Scenario 6: Mobile
- [ ] Test on mobile viewport
- [ ] Verify mobile menu has auth options
- [ ] Verify modals work on mobile
- [ ] Verify dashboard is responsive

### Scenario 7: Cross-Tab
- [ ] Log in on Tab 1
- [ ] Open Tab 2
- [ ] Verify Tab 2 shows logged-in state
- [ ] Sign out on Tab 1
- [ ] Refresh Tab 2
- [ ] Verify Tab 2 now logged out
```

### Event Communication

Ensure these custom events are properly wired:

```typescript
// Header → Modal communication
window.dispatchEvent(new CustomEvent('auth:open-login'));
window.dispatchEvent(new CustomEvent('auth:open-signup'));

// Modal listens for these events
window.addEventListener('auth:open-login', () => modal.openLogin());
window.addEventListener('auth:open-signup', () => modal.openSignup());
```

### localStorage Key Consistency

Verify all components use the same key:

```typescript
const STORAGE_KEY = 'prism-bank-user';

// Used in:
// - src/lib/mock/user.ts (getMockUserData, clearMockUserData, isAuthenticated, getCurrentUser)
// - src/components/ui/HeaderAuth.svelte (auth check)
// - src/design/components/AccountDashboard/AccountDashboard.svelte (data loading)
```

### Client Directive Verification

Ensure correct hydration directives:

| Component | Directive | Reason |
|-----------|-----------|--------|
| AuthModal | `client:load` | Needs immediate availability for header buttons |
| HeaderAuth | `client:load` | Needs immediate auth state check |
| AccountDashboard | `client:load` | Needs localStorage access |
| UserMenu | (part of HeaderAuth) | Hydrates with parent |

### Timing Verification

| Action | Expected Timing |
|--------|-----------------|
| Modal open animation | 200ms |
| Login loading spinner | 500ms - 1000ms |
| Sign up loading spinner | 500ms - 1000ms |
| Auth state check on load | < 100ms |
| Credential pre-population | < 2000ms |

## Dependencies

- **Blocked by**: Story 5.1, 5.2, 5.3, 5.4 (all must be complete)
- **Blocks**: None (final story in epic)
- **Can parallel with**: None

## Definition of Done

- [x] Complete login flow works: Header → Modal → Loading → Redirect → Dashboard
- [x] Complete signup flow works: Header → Modal → Loading → Redirect → Dashboard
- [x] Auth state persists across page refresh
- [x] Auth state persists across navigation
- [x] New tab shows correct auth state
- [x] Sign out clears localStorage and redirects
- [x] New login generates completely new user
- [x] Modal transitions smoothly between login/signup
- [x] Modal closes on backdrop click and Escape
- [x] No flash of wrong auth state on page load
- [x] Mobile flows work correctly
- [x] Error handling for API failure is graceful
- [x] All manual test scenarios pass
