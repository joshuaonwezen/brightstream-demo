---
id: story-10.15
epic: 10
title: Feature Flag & Experiment Setup
status: ready
priority: high
points: 2
assignee: unassigned
tags: [configuration, optimizely, fx, experiment, manual]
created: 2026-01-16
dependencies: [story-10.1]
blocks: [story-10.16, story-10.17, story-10.18]
---

# Story 10.15: Feature Flag & Experiment Setup

## User Story

As a **product manager**,
I want **the FX feature flag and experiment configured in Optimizely**,
So that **the A/B test can run**.

## Requirements Covered

- **FR-1.1**: System shall use a single feature flag to control My Account page variants
- **FR-1.2**: Flag shall support two variations: `control` (V1) and `variant_v2` (V2)
- **FR-1.3**: Flag key shall follow pattern: `my_account_experiment`
- **NFR-3**: System shall support 50/50 traffic allocation
- Architecture Decision: Single flag controls both Personal and Business variants

## Acceptance Criteria

### AC 10.15.1: Feature Flag Created

**Given** access to Optimizely FX dashboard
**When** creating the feature flag
**Then** the flag is created with:
  - **Key**: `my_account_experiment`
  - **Name**: My Account Experiment
  - **Description**: A/B test for My Account dashboard redesign (V1 light theme vs V2 dark theme with enhanced modules)
  - **Type**: Feature Test (or Feature Flag with experiment)
  - **Status**: Draft (until ready to launch)

### AC 10.15.2: Flag Variable Defined

**Given** the feature flag exists
**When** configuring flag variables
**Then** a variable is defined:
  - **Variable Key**: `VariationKey` (or use built-in variation key)
  - **Type**: String
  - **Default Value**: `""` (empty string represents control)
  - **Purpose**: Identifies which variant the user sees

### AC 10.15.3: Variations Configured

**Given** the feature flag exists
**When** configuring variations
**Then** two variations are created:
  1. **Control Variation**:
     - **Key**: `control`
     - **Name**: V1 - Current Design
     - **Description**: Light theme with current layout
     - **Variable Value**: `VariationKey = ""` (empty) or `control`
  2. **Variant Variation**:
     - **Key**: `variant_v2`
     - **Name**: V2 - Dark Theme Enhanced
     - **Description**: Dark theme with enhanced content modules
     - **Variable Value**: `VariationKey = "variant_v2"`

### AC 10.15.4: Audience Targeting (Optional)

**Given** the experiment is configured
**When** setting audience rules
**Then** targeting options are available:
  - **All Users**: 100% of traffic (default)
  - **Custom Attributes**: Can target by `accountType` (personal/business)
  - **Location**: Can target by locale or geographic region
  - **Device**: Can target by device type or browser
**And** for initial launch, use "All Users" (no special targeting)

### AC 10.15.5: Traffic Allocation

**Given** the experiment is configured
**When** setting traffic allocation
**Then** the allocation is:
  - **Control**: 50% of users
  - **Variant V2**: 50% of users
  - **Holdback**: 0% (optional: 10% sees V1 but excluded from metrics)
**And** allocation can be adjusted without code changes

### AC 10.15.6: Experiment Metrics (Optional)

**Given** the experiment is configured
**When** defining success metrics
**Then** metrics can include:
  - **Primary**: Engagement rate (time on page, clicks)
  - **Secondary**: Conversion events (e.g., "Transfer Money" clicked)
  - **Guardrail**: Bounce rate (ensure V2 doesn't increase bounces)
**Note**: Metrics tracking requires additional instrumentation (out of scope for this story)

### AC 10.15.7: SDK Key Obtained

**Given** the flag is created
**When** accessing implementation details
**Then** the SDK key is visible in the dashboard
**And** the SDK key is copied and stored securely
**And** the SDK key is added to environment variables:
  - `.env.local`: `OPTIMIZELY_FX_SDK_KEY=your_sdk_key_here`
  - Production environment variables (Vercel, etc.)

### AC 10.15.8: Experiment Started

**Given** the experiment is fully configured
**When** starting the experiment
**Then** the experiment status changes to "Running"
**And** the datafile is updated (within 30 seconds)
**And** the application begins bucketing users into variations
**And** the experiment can be paused/resumed from the dashboard

## Technical Notes

### Step-by-Step Configuration Guide

#### Step 1: Access Optimizely FX Dashboard

1. Log into [Optimizely Feature Experimentation](https://app.optimizely.com)
2. Select your project or create a new one
3. Navigate to **Flags** section

#### Step 2: Create Feature Flag

1. Click **Create New Flag**
2. Enter flag details:
   - **Flag Key**: `my_account_experiment`
   - **Name**: My Account Experiment
   - **Description**: A/B test for My Account dashboard redesign
3. Click **Create Flag**

#### Step 3: Configure Variations

1. In the flag editor, go to **Variations** tab
2. Default variations should include `off` and `on`
3. Rename or create variations:
   - **Variation 1**:
     - Key: `control`
     - Name: V1 - Current Design
   - **Variation 2**:
     - Key: `variant_v2`
     - Name: V2 - Dark Theme Enhanced
4. (Optional) Add variable `VariationKey` if not using built-in variation keys
5. Save variations

#### Step 4: Create Experiment (A/B Test)

1. Navigate to **Experiments** tab within the flag
2. Click **Create Experiment**
3. Configure experiment:
   - **Name**: My Account Dashboard Redesign
   - **Description**: Testing dark theme with enhanced modules
   - **Hypothesis**: The V2 dark theme will increase user engagement
4. Select variations:
   - Include `control` and `variant_v2`
5. Set traffic allocation:
   - Control: 50%
   - Variant V2: 50%
6. **Audience**: All Users (or define custom rules)
7. Click **Create**

#### Step 5: Configure Metrics (Optional)

If using Optimizely Stats Engine:

1. Navigate to **Metrics** section
2. Define events to track:
   - Page views
   - Click events (Quick Actions)
   - Time on page
3. Set primary and secondary metrics
4. Configure guardrail metrics

**Note**: This requires additional event tracking code (not in this story).

#### Step 6: Obtain SDK Key

1. Navigate to **Settings → Environments**
2. Select environment (Development, Staging, Production)
3. Copy the **SDK Key**
4. Add to `.env.local`:
   ```env
   OPTIMIZELY_FX_SDK_KEY=your_sdk_key_here
   ```
5. Add to production environment (Vercel, Netlify, etc.)

#### Step 7: Start Experiment

1. Review experiment configuration
2. Click **Start Experiment**
3. Confirm the start
4. Wait ~30 seconds for datafile to update
5. Verify in application (check debug panel)

### Optimizely FX Dashboard Navigation

```
Optimizely Dashboard
└── Projects
    └── [Your Project]
        ├── Flags
        │   └── my_account_experiment
        │       ├── Variations (control, variant_v2)
        │       ├── Experiments (My Account Dashboard Redesign)
        │       └── Settings
        ├── Experiments
        │   └── My Account Dashboard Redesign
        │       ├── Traffic Allocation
        │       ├── Audience Rules
        │       └── Metrics
        └── Settings
            ├── Environments (SDK Keys)
            └── Data Privacy
```

### Example Flag Configuration (JSON Representation)

```json
{
  "key": "my_account_experiment",
  "name": "My Account Experiment",
  "description": "A/B test for My Account dashboard redesign",
  "variations": [
    {
      "key": "control",
      "name": "V1 - Current Design",
      "featureEnabled": true,
      "variables": {
        "VariationKey": ""
      }
    },
    {
      "key": "variant_v2",
      "name": "V2 - Dark Theme Enhanced",
      "featureEnabled": true,
      "variables": {
        "VariationKey": "variant_v2"
      }
    }
  ],
  "experiments": [
    {
      "key": "my_account_dashboard_redesign",
      "name": "My Account Dashboard Redesign",
      "status": "running",
      "audienceConditions": ["all_users"],
      "trafficAllocation": [
        { "entityId": "control", "percentage": 5000 },
        { "entityId": "variant_v2", "percentage": 5000 }
      ]
    }
  ]
}
```

### Verifying Configuration

After setup, verify the configuration:

1. **In Optimizely Dashboard**:
   - Experiment status: Running
   - Traffic allocation: 50/50
   - Datafile updated timestamp

2. **In Application** (with `OPTIMIZELY_DEV_MODE=true`):
   - Check debug panel shows correct flag key
   - Check console logs show SDK initialized
   - Refresh multiple times (clear cookies) to see different variants

3. **Using Optimizely API** (optional):
   ```bash
   curl https://cdn.optimizely.com/datafiles/<SDK_KEY>.json | jq
   ```

## Tasks/Subtasks

### Task 1: Access Optimizely Dashboard [AC 10.15.1]
- [ ] Log into Optimizely FX account
- [ ] Select or create project
- [ ] Navigate to Flags section

### Task 2: Create Feature Flag [AC 10.15.1, AC 10.15.2]
- [ ] Create new flag with key `my_account_experiment`
- [ ] Add name and description
- [ ] (Optional) Define VariationKey variable

### Task 3: Configure Variations [AC 10.15.3]
- [ ] Create `control` variation
- [ ] Create `variant_v2` variation
- [ ] Set variation names and descriptions
- [ ] Save configuration

### Task 4: Create Experiment [AC 10.15.4, AC 10.15.5]
- [ ] Navigate to Experiments tab
- [ ] Create new experiment
- [ ] Set name and description
- [ ] Select variations (control + variant_v2)
- [ ] Set traffic allocation to 50/50
- [ ] Set audience to "All Users"
- [ ] Save experiment

### Task 5: Configure Metrics (Optional) [AC 10.15.6]
- [ ] Define primary metric (engagement)
- [ ] Define secondary metrics
- [ ] Define guardrail metrics
- [ ] Save metrics configuration

### Task 6: Obtain and Configure SDK Key [AC 10.15.7]
- [ ] Navigate to Settings → Environments
- [ ] Copy SDK key for appropriate environment
- [ ] Add to `.env.local` file
- [ ] Document SDK key in secure location (password manager)
- [ ] Add to production environment variables

### Task 7: Start Experiment [AC 10.15.8]
- [ ] Review all configuration
- [ ] Start experiment
- [ ] Verify experiment status changes to "Running"
- [ ] Wait for datafile update (~30 seconds)
- [ ] Verify in application (debug panel)

### Task 8: Documentation
- [ ] Document SDK key location (do NOT commit to repo)
- [ ] Document experiment configuration
- [ ] Add setup instructions to project README
- [ ] Note experiment start date for future reference

## Dev Notes

### This is a Manual Configuration Story

Unlike code-based stories, this story involves manual steps in the Optimizely dashboard. The "Definition of Done" checklist serves as verification steps rather than code completion.

### SDK Key Security

**CRITICAL**: Never commit SDK keys to version control.

- Add `.env.local` to `.gitignore`
- Use environment variables in production
- Store SDK key in secure location (1Password, LastPass, etc.)
- Rotate keys if accidentally exposed

### Datafile Polling

The Optimizely SDK polls for datafile updates every 30 seconds (default). After starting the experiment:
- Wait ~30 seconds for SDK to fetch updated datafile
- Users may see old configuration until their session refreshes

### Traffic Allocation Math

50/50 allocation means:
- 5000 out of 10000 (50%) to control
- 5000 out of 10000 (50%) to variant_v2

Optimizely uses consistent hashing to ensure:
- Same user sees same variant across sessions
- Changes to allocation don't reshuffle all users

### Experiment Naming Convention

Recommended naming:
- **Flag Key**: `my_account_experiment` (technical, snake_case)
- **Flag Name**: My Account Experiment (human-readable, Title Case)
- **Experiment Name**: My Account Dashboard Redesign (descriptive)

## Dependencies

- **Blocked by**: Story 10.1 (SDK Installation - code must be ready before experiment runs)
- **Blocks**: Stories 10.16-10.18 (Testing stories - need live experiment to test)
- **Can parallel with**: Stories 10.6-10.14 (component and debug stories)

## Definition of Done

- [ ] Logged into Optimizely FX dashboard
- [ ] Feature flag created with key `my_account_experiment`
- [ ] Variations configured: `control` and `variant_v2`
- [ ] Experiment created with 50/50 traffic allocation
- [ ] Audience set to "All Users" (or custom rules defined)
- [ ] SDK key obtained from dashboard
- [ ] SDK key added to `.env.local`
- [ ] SDK key added to production environment variables
- [ ] SDK key documented in secure location (NOT in repo)
- [ ] Experiment started (status: Running)
- [ ] Datafile updated and verified
- [ ] Application successfully initializes SDK
- [ ] Debug panel shows correct flag key and variant
- [ ] Multiple test users see different variants (50/50 split)
- [ ] Configuration documented in project README or wiki

---

## File List

- `.env.local` - Add OPTIMIZELY_FX_SDK_KEY (do NOT commit)
- `.env.example` - Document OPTIMIZELY_FX_SDK_KEY requirement (safe to commit)
- `README.md` or `docs/fx-experiment-setup.md` - Document experiment configuration

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2026-01-16 | Story created | PM Agent |
