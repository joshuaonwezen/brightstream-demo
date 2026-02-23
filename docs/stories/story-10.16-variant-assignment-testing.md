---
id: story-10.16
epic: 10
title: Variant Assignment Testing
status: ready
priority: high
points: 3
assignee: unassigned
tags: [testing, qa, fx, variant, cookies]
created: 2026-01-16
dependencies: [story-10.15]
blocks: []
---

# Story 10.16: Variant Assignment Testing

## User Story

As a **QA engineer**,
I want **to verify variant assignment works correctly**,
So that **the experiment runs properly**.

## Requirements Covered

- **FR-1.4**: Variation assignment shall be consistent per user (sticky sessions)
- **FR-2.1**: Variant resolution shall occur server-side before page render
- **NFR-4**: User variant assignment shall persist for 1 year (cookie duration)
- Testing: Variant assignment, user identification, sticky sessions

## Acceptance Criteria

### AC 10.16.1: New User Gets Assigned

**Given** a new user visits `/my-account/personal` (no cookie)
**When** checking the debug panel or console logs
**Then** a user ID is generated using UUID format
**And** the user ID is stored in cookie `optimizely_user_id`
**And** a variant is assigned (`control` or `variant_v2`)
**And** the variant assignment is logged in dev mode

### AC 10.16.2: Cookie Persistence

**Given** a new user is assigned a variant
**When** checking the cookie
**Then** the cookie has the following attributes:
  - **Name**: `optimizely_user_id`
  - **Value**: UUID (e.g., `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)
  - **Max-Age**: 31536000 (1 year in seconds)
  - **Path**: `/`
  - **HttpOnly**: `true`
  - **Secure**: `true` (on HTTPS)
  - **SameSite**: `Lax`

### AC 10.16.3: Sticky Session (Same User)

**Given** the same user visits again (cookie exists)
**When** checking the variant assignment
**Then** the same variant is shown (same as first visit)
**And** the same user ID is in the cookie
**And** the cookie expiration is NOT reset (or is reset to extend)
**And** this consistency holds across multiple visits

### AC 10.16.4: Cross-Page Consistency

**Given** a user is assigned `variant_v2` on `/my-account/personal`
**When** they navigate to `/my-account/business`
**Then** they see the same variant (`variant_v2`)
**And** the same user ID is used
**And** the single flag ensures consistency across account types

### AC 10.16.5: Different Users Get Different Variants

**Given** multiple different users visit (incognito/new browsers)
**When** checking variant assignments across users
**Then** approximately 50% see `control`
**And** approximately 50% see `variant_v2`
**And** each user's assignment is sticky to them
**And** the distribution matches the 50/50 traffic allocation

### AC 10.16.6: Cookie Cleared (New Assignment)

**Given** a user clears their cookies or uses incognito mode
**When** they visit the site again
**Then** a new user ID is generated
**And** they may get a different variant than before
**And** the new assignment becomes sticky

### AC 10.16.7: Debug Panel Verification

**Given** `OPTIMIZELY_DEV_MODE=true` is set
**When** viewing the debug panel
**Then** the panel shows:
  - User ID (truncated with copy button)
  - Current variant (`control` or `variant_v2`)
  - Flag key (`my_account_experiment`)
  - Decision enabled status
**And** this information matches the rendered page

## Technical Notes

### Test Scenarios

#### Scenario 1: First-Time User

**Steps:**
1. Clear all cookies for the site
2. Navigate to `/my-account/personal`
3. Open debug panel (dev mode) or browser DevTools
4. Check **Application → Cookies**

**Expected:**
- `optimizely_user_id` cookie exists
- Cookie has 1-year expiration
- Debug panel shows user ID
- Page renders either V1 (light) or V2 (dark)

#### Scenario 2: Returning User (Sticky Session)

**Steps:**
1. Note the variant from Scenario 1 (control or variant_v2)
2. Close and reopen browser
3. Navigate to `/my-account/personal` again
4. Check debug panel and cookie

**Expected:**
- Same user ID in cookie
- Same variant displayed
- No change in assignment

#### Scenario 3: Cross-Page Consistency

**Steps:**
1. Start on `/my-account/personal`
2. Note the variant (e.g., variant_v2)
3. Navigate to `/my-account/business`
4. Check debug panel

**Expected:**
- Same user ID
- Same variant (variant_v2)
- Both pages use same theme

#### Scenario 4: Multiple Users (Distribution)

**Steps:**
1. Open 10 incognito windows (simulate 10 different users)
2. In each window, navigate to `/my-account/personal`
3. Record the variant for each "user"
4. Count control vs variant_v2

**Expected:**
- Approximately 5 see `control` (40-60% acceptable in small sample)
- Approximately 5 see `variant_v2` (40-60% acceptable)
- Each user has unique user ID

#### Scenario 5: Cookie Cleared (Re-bucketing)

**Steps:**
1. Visit site, note variant (e.g., control)
2. Clear cookies
3. Visit site again
4. Check variant

**Expected:**
- New user ID generated
- May see different variant (e.g., variant_v2)
- New assignment is now sticky

### Test Data Recording

Use a spreadsheet or table to record test results:

| Test # | Browser/Mode | User ID (truncated) | Variant | Cookie Exists? | Sticky? |
|--------|--------------|---------------------|---------|----------------|---------|
| 1      | Chrome       | a1b2c3d4...7890     | control | Yes            | -       |
| 2      | Chrome (same)| a1b2c3d4...7890     | control | Yes            | ✅      |
| 3      | Firefox      | b2c3d4e5...8901     | variant_v2 | Yes         | -       |
| 4      | Firefox (same)| b2c3d4e5...8901    | variant_v2 | Yes         | ✅      |
| ...    | ...          | ...                 | ...     | ...            | ...     |

### Browser DevTools Inspection

**Chrome DevTools:**
1. Open DevTools (F12)
2. Go to **Application** tab
3. Expand **Cookies** → `http://localhost:4321` (or your domain)
4. Find `optimizely_user_id`
5. Verify attributes (Max-Age, HttpOnly, Secure, SameSite)

**Firefox DevTools:**
1. Open DevTools (F12)
2. Go to **Storage** tab
3. Expand **Cookies** → site URL
4. Find `optimizely_user_id`
5. Verify attributes

### Console Verification (Dev Mode)

With `OPTIMIZELY_DEV_MODE=true`, expect logs like:

```
[FX] SDK initialized successfully
[FX] User context created: {
  userId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  attributes: { accountType: "personal", ... }
}
[FX] Decision: {
  flagKey: "my_account_experiment",
  variationKey: "variant_v2",
  enabled: true,
  ...
}
```

### Testing Tools

**Manual Testing:**
- Chrome/Firefox incognito windows
- Browser DevTools (Application/Storage tabs)
- Debug panel in the app

**Automated Testing (Future):**
- Playwright/Cypress for cookie verification
- Jest/Vitest for unit testing variant resolver logic
- Integration tests for sticky sessions

## Tasks/Subtasks

### Task 1: Prepare Test Environment [AC 10.16.1]
- [ ] Ensure `OPTIMIZELY_DEV_MODE=true` in `.env.local`
- [ ] Ensure SDK key is configured
- [ ] Ensure experiment is running in Optimizely dashboard
- [ ] Start dev server (`npm run dev`)
- [ ] Verify debug panel appears

### Task 2: Test New User Assignment [AC 10.16.1, AC 10.16.2]
- [ ] Clear all cookies
- [ ] Visit `/my-account/personal`
- [ ] Verify user ID cookie is created
- [ ] Verify cookie attributes (Max-Age, HttpOnly, Secure, SameSite, Path)
- [ ] Verify variant is assigned (control or variant_v2)
- [ ] Record result in test log

### Task 3: Test Sticky Session [AC 10.16.3]
- [ ] Note variant from Task 2
- [ ] Close browser and reopen
- [ ] Visit `/my-account/personal` again
- [ ] Verify same user ID in cookie
- [ ] Verify same variant displayed
- [ ] Repeat 3-5 times to confirm consistency
- [ ] Record result in test log

### Task 4: Test Cross-Page Consistency [AC 10.16.4]
- [ ] Start on `/my-account/personal`, note variant
- [ ] Navigate to `/my-account/business`
- [ ] Verify same user ID
- [ ] Verify same variant
- [ ] Navigate back to `/my-account/personal`
- [ ] Verify still same variant
- [ ] Record result in test log

### Task 5: Test Multiple Users (Distribution) [AC 10.16.5]
- [ ] Open 10 incognito windows (simulate 10 users)
- [ ] In each window, visit `/my-account/personal`
- [ ] Record variant for each user
- [ ] Count control vs variant_v2
- [ ] Verify approximately 50/50 split (40-60% acceptable)
- [ ] Record results in test log

### Task 6: Test Cookie Cleared (Re-bucketing) [AC 10.16.6]
- [ ] Visit site, note variant
- [ ] Clear cookies via DevTools
- [ ] Visit site again
- [ ] Verify new user ID generated
- [ ] Verify variant may be different
- [ ] Verify new assignment is sticky (reload page)
- [ ] Record result in test log

### Task 7: Verify Debug Panel [AC 10.16.7]
- [ ] With dev mode on, check debug panel
- [ ] Verify user ID displayed (truncated)
- [ ] Verify variant matches rendered page
- [ ] Verify flag key is `my_account_experiment`
- [ ] Test copy user ID button
- [ ] Record result in test log

### Task 8: Document Test Results
- [ ] Create test results spreadsheet/document
- [ ] Record all test scenarios and outcomes
- [ ] Note any issues or anomalies
- [ ] Attach screenshots if needed
- [ ] Mark story as verified

## Dev Notes

### Why Manual Testing?

Variant assignment testing requires:
- Browser cookies
- Multiple browser sessions
- Server-side rendering
- Live SDK integration

Manual testing is most effective for this story. Automated tests can be added later for regression.

### Expected Variance in Distribution

With a small sample (10 users), exact 50/50 split is unlikely:
- 4/6 split (40/60%) is normal
- 3/7 split (30/70%) is possible but less likely
- 0/10 or 10/0 indicates a problem (check SDK configuration)

With 100 users, expect closer to 50/50 (48/52, 45/55, etc.).

### Cookie Security Considerations

**HttpOnly:**
- Prevents JavaScript access to user ID
- Protects against XSS attacks

**Secure:**
- Only sent over HTTPS
- Not set on localhost (HTTP), but that's okay for dev

**SameSite=Lax:**
- Cookie sent on same-site navigation
- Not sent on cross-site POST requests
- Balances security and usability

### Troubleshooting

**Issue**: User always sees same variant (no 50/50 split)
- Check: Experiment is running in dashboard
- Check: Traffic allocation is 50/50
- Check: Datafile has updated (wait 30 seconds after changes)

**Issue**: User ID not persisting
- Check: Cookie is being set (inspect DevTools)
- Check: Cookie has correct attributes (Max-Age, Path)
- Check: Browser isn't blocking third-party cookies

**Issue**: Variant changes on refresh
- Check: Cookie is being read correctly
- Check: `getOrCreateUserId()` logic
- Check: No code is generating new user ID on each request

## Dependencies

- **Blocked by**: Story 10.15 (Experiment must be configured and running)
- **Blocks**: None
- **Can parallel with**: Stories 10.17, 10.18 (other testing stories)

## Definition of Done

- [ ] Test environment prepared (dev mode on, SDK configured)
- [ ] New user assignment tested (cookie created with correct attributes)
- [ ] Sticky session tested (same user sees same variant across visits)
- [ ] Cross-page consistency tested (Personal and Business show same variant)
- [ ] Multiple users tested (approximately 50/50 distribution)
- [ ] Cookie cleared scenario tested (new user ID and potential new variant)
- [ ] Debug panel verified (shows correct user ID and variant)
- [ ] All test scenarios documented with results
- [ ] Any issues found are logged and addressed
- [ ] Test results reviewed and approved

---

## File List

- `docs/testing/variant-assignment-test-results.md` - Test results documentation
- `docs/testing/variant-assignment-test-plan.md` - Detailed test plan (optional)

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-16 | Story created | PM Agent |
