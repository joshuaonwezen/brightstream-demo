---
id: story-10.18
epic: 10
title: Fallback & Error Testing
status: ready
priority: high
points: 3
assignee: unassigned
tags: [testing, qa, error-handling, fallback, resilience]
created: 2026-01-16
dependencies: [story-10.15]
blocks: []
---

# Story 10.18: Fallback & Error Testing

## User Story

As a **QA engineer**,
I want **to verify graceful degradation**,
So that **the site works when FX is unavailable**.

## Requirements Covered

- **FR-2.2**: System shall fall back to control variant if FX SDK unavailable
- **NFR-2**: FX failure shall not block page rendering
- Testing: Error handling, fallback behavior, graceful degradation

## Acceptance Criteria

### AC 10.18.1: Missing SDK Key (Fallback)

**Given** `OPTIMIZELY_FX_SDK_KEY` is not set in environment variables
**When** visiting a My Account page
**Then** the page renders successfully with V1 (control) variant
**And** light theme is applied (not dark)
**And** a warning is logged: `[FX] SDK key not configured, FX disabled`
**And** no error page is shown to the user
**And** the site remains fully functional

### AC 10.18.2: Invalid SDK Key (Fallback + Error)

**Given** `OPTIMIZELY_FX_SDK_KEY` is set to an invalid value (e.g., `invalid_key_123`)
**When** visiting a My Account page
**Then** the page renders successfully with V1 (control) variant
**And** light theme is applied
**And** an error is logged with details: `[FX] SDK initialization failed: ...`
**And** no error page is shown to the user
**And** the site remains fully functional

### AC 10.18.3: Network Failure (Fallback + Error)

**Given** the SDK key is valid but network connection is unavailable
**When** the SDK attempts to fetch the datafile
**Then** the SDK initialization times out or fails gracefully
**And** the page renders successfully with V1 (control) variant
**And** an error is logged: `[FX] SDK initialization failed: ...`
**And** no error page is shown to the user
**And** the site remains fully functional

### AC 10.18.4: Missing Flag in Datafile (Fallback + Warning)

**Given** the SDK is initialized but flag `my_account_experiment` doesn't exist in datafile
**When** the variant resolver calls `decide()`
**Then** the SDK returns a decision with `enabled: false`
**And** the page renders with V1 (control) variant
**And** a warning is logged: `[FX] Using fallback for my_account_experiment: ...`
**And** decision reasons include "Flag not found" or similar
**And** no error page is shown to the user

### AC 10.18.5: SDK Decision Error (Fallback + Error)

**Given** the SDK is initialized but `decide()` throws an exception
**When** the variant resolver catches the error
**Then** the error is logged with full context: `[FX] Error resolving variant: ...`
**And** the page renders with V1 (control) variant (fallback)
**And** the stack trace is logged
**And** no error page is shown to the user

### AC 10.18.6: No Error Page Display

**Given** any of the above error scenarios occur
**When** the user visits the page
**Then** the user NEVER sees:
  - A 500 error page
  - A blank/white page
  - An "Experiment failed" message
  - A broken layout
**And** the user sees a fully functional V1 page
**And** the user can use all features normally

### AC 10.18.7: Performance Under Failure

**Given** the SDK fails to initialize
**When** measuring page load time
**Then** the fallback happens quickly (< 100ms)
**And** the failure doesn't significantly delay page rendering
**And** the timeout is reasonable (not 30+ seconds)

## Technical Notes

### Test Scenarios

#### Scenario 1: Missing SDK Key

**Setup:**
1. Edit `.env.local` and comment out `OPTIMIZELY_FX_SDK_KEY`
   ```env
   # OPTIMIZELY_FX_SDK_KEY=your_sdk_key_here
   ```
2. Restart dev server (`npm run dev`)
3. Enable dev mode: `OPTIMIZELY_DEV_MODE=true`

**Steps:**
1. Navigate to `/my-account/personal`
2. Check console logs
3. Check page rendering

**Expected:**
- ✅ Page renders successfully
- ✅ V1 light theme displayed
- ✅ Console shows: `[FX] SDK key not configured, FX disabled`
- ✅ No error page
- ✅ Debug panel shows: SDK Status: Fallback, Variant: control

**Screenshot:** Capture console and page

#### Scenario 2: Invalid SDK Key

**Setup:**
1. Edit `.env.local` and set invalid key
   ```env
   OPTIMIZELY_FX_SDK_KEY=invalid_key_12345
   ```
2. Restart dev server
3. Enable dev mode

**Steps:**
1. Navigate to `/my-account/personal`
2. Check console logs (should show initialization error)
3. Check page rendering

**Expected:**
- ✅ Page renders successfully
- ✅ V1 light theme displayed
- ✅ Console shows: `[FX] SDK initialization failed: ...` (with error details)
- ✅ No error page
- ✅ Debug panel shows: SDK Status: Fallback

**Screenshot:** Capture console error and page

#### Scenario 3: Network Failure (Simulated)

**Setup:**
1. Use valid SDK key
2. Use browser DevTools to block network requests to Optimizely CDN
3. OR disconnect from internet before starting dev server

**Steps:**
1. Open DevTools → Network tab
2. Right-click → Block request URL → Add `*optimizely*`
3. Restart dev server or clear cache
4. Navigate to `/my-account/personal`

**Expected:**
- ✅ Page renders (may be slower due to timeout)
- ✅ V1 light theme displayed
- ✅ Console shows: `[FX] SDK initialization failed: ...` (network error)
- ✅ No error page

**Screenshot:** Capture blocked network requests and page

#### Scenario 4: Missing Flag in Datafile

**Setup:**
1. Use valid SDK key
2. Temporarily rename flag in Optimizely dashboard (e.g., `my_account_experiment_temp`)
3. Wait for datafile to update (~30 seconds)
4. OR change flag key in code to a non-existent flag (e.g., `non_existent_flag`)

**Steps:**
1. Navigate to `/my-account/personal`
2. Check console logs
3. Check debug panel

**Expected:**
- ✅ Page renders successfully
- ✅ V1 light theme displayed
- ✅ Console shows: `[FX] Using fallback for my_account_experiment: ...`
- ✅ Decision reasons include flag not found
- ✅ Debug panel shows: Enabled: false

**Screenshot:** Capture console and debug panel

#### Scenario 5: SDK Decision Error (Forced Error)

**Setup:**
This is harder to test without modifying code. Options:
1. Temporarily add `throw new Error('Test error')` in `resolveVariant()`
2. Mock the SDK to throw an error
3. Pass invalid parameters to `decide()`

**Steps:**
1. Force an error in variant resolution
2. Navigate to `/my-account/personal`
3. Check console logs
4. Check page rendering

**Expected:**
- ✅ Page renders successfully (fallback)
- ✅ V1 light theme displayed
- ✅ Console shows: `[FX] Error resolving variant: ...` with stack trace
- ✅ No error page

**Screenshot:** Capture console error and page

#### Scenario 6: Performance Test (Missing SDK Key)

**Setup:**
1. Comment out SDK key (Scenario 1)
2. Open DevTools → Performance tab

**Steps:**
1. Start performance recording
2. Navigate to `/my-account/personal`
3. Stop recording
4. Analyze timeline

**Expected:**
- ✅ Fallback happens quickly (< 100ms)
- ✅ Page renders within normal timeframe
- ✅ No long blocking tasks due to SDK failure

**Screenshot:** Capture performance timeline

### Error Simulation Techniques

**Missing SDK Key:**
```bash
# In .env.local
# OPTIMIZELY_FX_SDK_KEY=your_key_here
```

**Invalid SDK Key:**
```bash
# In .env.local
OPTIMIZELY_FX_SDK_KEY=invalid_key_123
```

**Network Failure:**
- DevTools → Network → Block request URL pattern: `*optimizely*`
- Or disconnect from internet
- Or use Charles Proxy to block requests

**Missing Flag:**
- Rename flag in Optimizely dashboard
- Or change flag key in code temporarily

**Forced Error:**
```typescript
// Temporarily in variant-resolver.ts
export async function resolveVariant(...) {
  throw new Error('Forced error for testing');
  // ... rest of code
}
```

### Testing Checklist Template

```
Scenario: [Missing SDK Key | Invalid SDK Key | Network Failure | Missing Flag | SDK Error]
Date: [YYYY-MM-DD]
Tester: [Name]

Page Rendering:
[ ] Page renders successfully (no blank page)
[ ] V1 component displayed
[ ] Light theme applied
[ ] No error page shown
[ ] All functionality works

Error Logging:
[ ] Error/warning logged to console
[ ] Log includes [FX] prefix
[ ] Log includes sufficient context
[ ] Stack trace included (if applicable)

Debug Panel (Dev Mode):
[ ] SDK Status shows appropriate state (Fallback, Error)
[ ] Variant shows control
[ ] Reasons array includes fallback reason

Performance:
[ ] Fallback happens quickly (< 100ms)
[ ] No significant delay in page load
[ ] No hanging/timeout issues

User Experience:
[ ] User sees functional page
[ ] No error messages visible
[ ] User can interact with page normally

Issues Found:
[List any issues here]

Screenshots:
[Attach console logs and page screenshots]
```

### Common Pitfalls to Avoid

**DON'T:**
- Show error messages to end users
- Display a broken page or blank screen
- Block page rendering waiting for SDK
- Let SDK errors crash the application
- Assume the SDK will always work

**DO:**
- Log errors for debugging
- Fail gracefully to control variant
- Render page immediately (server-side)
- Catch all SDK exceptions
- Test all failure scenarios

### Automated Error Testing (Future)

Consider adding automated tests:

```typescript
// Example Vitest test
describe('Variant Resolver Error Handling', () => {
  it('should fallback to control when SDK is unavailable', async () => {
    // Mock getOptimizelyClient to return null
    vi.mock('./client', () => ({
      getOptimizelyClient: vi.fn().mockResolvedValue(null),
    }));

    const decision = await resolveVariant(mockAstro, 'my_account_experiment', 'personal');

    expect(decision.enabled).toBe(false);
    expect(decision.variationKey).toBeNull();
    expect(decision.reasons).toContain('FX unavailable, using fallback');
  });

  it('should catch and log SDK errors', async () => {
    const consoleSpy = vi.spyOn(console, 'error');

    // Mock SDK to throw error
    vi.mock('./client', () => ({
      getOptimizelyClient: vi.fn().mockRejectedValue(new Error('SDK Error')),
    }));

    const decision = await resolveVariant(mockAstro, 'my_account_experiment', 'personal');

    expect(decision.enabled).toBe(false);
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining('[FX] Error resolving variant')
    );
  });
});
```

## Tasks/Subtasks

### Task 1: Prepare Test Environment
- [ ] Ensure dev server can be restarted easily
- [ ] Have `.env.local` file ready to edit
- [ ] Enable dev mode: `OPTIMIZELY_DEV_MODE=true`
- [ ] Prepare test results document

### Task 2: Test Missing SDK Key [AC 10.18.1]
- [ ] Comment out SDK key in `.env.local`
- [ ] Restart dev server
- [ ] Navigate to `/my-account/personal`
- [ ] Verify page renders with V1 (light theme)
- [ ] Check console for warning
- [ ] Verify no error page shown
- [ ] Capture console logs screenshot
- [ ] Record result in test log

### Task 3: Test Invalid SDK Key [AC 10.18.2]
- [ ] Set invalid SDK key in `.env.local`
- [ ] Restart dev server
- [ ] Navigate to `/my-account/personal`
- [ ] Verify page renders with V1
- [ ] Check console for initialization error
- [ ] Verify no error page shown
- [ ] Capture console error screenshot
- [ ] Record result in test log

### Task 4: Test Network Failure [AC 10.18.3]
- [ ] Set valid SDK key
- [ ] Block Optimizely CDN in DevTools Network tab
- [ ] Restart dev server or clear cache
- [ ] Navigate to `/my-account/personal`
- [ ] Verify page renders (may be slower)
- [ ] Check console for network error
- [ ] Verify no error page shown
- [ ] Capture blocked requests screenshot
- [ ] Record result in test log

### Task 5: Test Missing Flag [AC 10.18.4]
- [ ] Change flag key in code to non-existent flag (OR rename in dashboard)
- [ ] Navigate to `/my-account/personal`
- [ ] Verify page renders with V1
- [ ] Check console for fallback warning
- [ ] Check debug panel (enabled: false)
- [ ] Verify no error page shown
- [ ] Revert flag key change
- [ ] Record result in test log

### Task 6: Test SDK Decision Error [AC 10.18.5]
- [ ] Temporarily add `throw new Error()` in resolveVariant
- [ ] Navigate to `/my-account/personal`
- [ ] Verify page renders with V1 (fallback)
- [ ] Check console for error with stack trace
- [ ] Verify no error page shown
- [ ] Remove test error
- [ ] Record result in test log

### Task 7: Verify No Error Page Display [AC 10.18.6]
- [ ] Review all scenarios above
- [ ] Confirm user NEVER sees error page
- [ ] Confirm user sees functional V1 page in all cases
- [ ] Record confirmation in test log

### Task 8: Test Performance Under Failure [AC 10.18.7]
- [ ] Use missing SDK key scenario
- [ ] Record Performance profile in DevTools
- [ ] Measure fallback timing
- [ ] Verify < 100ms fallback
- [ ] Verify no significant page delay
- [ ] Capture performance timeline screenshot
- [ ] Record result in test log

### Task 9: Document Test Results
- [ ] Compile all test results
- [ ] Attach console log screenshots
- [ ] Note any issues found
- [ ] Create issue tickets for bugs
- [ ] Mark story as verified

## Dev Notes

### Why Error Testing is Critical

Error handling is often overlooked but critical for:
- **User experience**: Users should never see broken pages
- **Business continuity**: Experiments shouldn't break the site
- **Reliability**: System should work even when dependencies fail
- **Debugging**: Proper logging helps troubleshoot issues

### Failure Modes to Test

1. **Missing SDK Key**: Configuration error
2. **Invalid SDK Key**: Configuration error
3. **Network Failure**: External service unavailable
4. **Missing Flag**: Configuration mismatch
5. **SDK Exception**: Unexpected runtime error

All should result in graceful fallback to control variant.

### Graceful Degradation Principles

1. **Fail silently to users**: No error messages visible
2. **Fail loudly to developers**: Detailed error logging
3. **Fail safely**: Always render a working page
4. **Fail fast**: Don't block rendering waiting for SDK
5. **Fail forward**: Fallback to known-good state (control)

### Real-World Scenarios

**Scenario**: Optimizely CDN is down
- **Impact**: SDK can't fetch datafile
- **Expected Behavior**: Site continues working with control variant
- **User Impact**: None (sees default experience)

**Scenario**: SDK key is rotated but not updated in environment
- **Impact**: SDK can't authenticate
- **Expected Behavior**: Site falls back to control variant
- **User Impact**: None (sees default experience)

**Scenario**: Flag is deleted from dashboard but code still references it
- **Impact**: Flag not found in datafile
- **Expected Behavior**: Site falls back to control variant
- **User Impact**: None (sees default experience)

## Dependencies

- **Blocked by**: Story 10.15 (Experiment setup - need to understand normal state before testing failures)
- **Blocks**: None
- **Can parallel with**: Stories 10.16, 10.17 (other testing stories)

## Definition of Done

- [ ] Test environment prepared
- [ ] Missing SDK key scenario tested and verified
- [ ] Invalid SDK key scenario tested and verified
- [ ] Network failure scenario tested and verified
- [ ] Missing flag scenario tested and verified
- [ ] SDK decision error scenario tested and verified
- [ ] Verified user NEVER sees error page in any scenario
- [ ] Verified page renders with V1 (control) in all failure cases
- [ ] Verified appropriate errors/warnings are logged
- [ ] Performance under failure tested (< 100ms fallback)
- [ ] All scenarios documented with console screenshots
- [ ] Test results reviewed and approved
- [ ] Any issues found are logged and addressed

---

## File List

- `docs/testing/fallback-error-test-results.md` - Test results documentation
- `docs/testing/screenshots/` - Directory for console log screenshots

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-16 | Story created | PM Agent |
