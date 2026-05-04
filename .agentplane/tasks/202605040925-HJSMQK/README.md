---
id: "202605040925-HJSMQK"
title: "Limit ENS retries and make configurable"
result_summary: "Retained only the working Storybook-level fix and removed ineffective component-level retry controls; added comprehensive README configuration and CORS guidance."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 7
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-05-04T09:25:36.268Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-05-04T09:36:52.606Z"
  updated_by: "CODER"
  note: "Kept only effective request-limiting fix in Storybook transport/query client and removed non-effective Avatar retry props; expanded README with full Avatar configuration guide and explicit local CORS limitation note for ENS avatar loading."
commit:
  hash: "70d8e9afc8e5f04dcb1f9d9bc36e68092768e142"
  message: "🔧 stories: fix AvatarProps typing and modernize tsconfig"
comments:
  -
    author: "CODER"
    body: "Start: implementing finite ENS retries for Storybook/browser reliability with a default of 5 and configurable override via Avatar props."
  -
    author: "CODER"
    body: "Verified: Storybook ENS request storms are now controlled via transport/query defaults; README now documents full Avatar configuration and local CORS caveat for ENS avatars."
events:
  -
    type: "status"
    at: "2026-05-04T09:25:40.842Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: implementing finite ENS retries for Storybook/browser reliability with a default of 5 and configurable override via Avatar props."
  -
    type: "verify"
    at: "2026-05-04T09:26:49.227Z"
    author: "CODER"
    state: "ok"
    note: "Implemented finite ENS retries with default of 5 and configurable override via Avatar prop, plus Storybook control and tests that assert default/custom retry wiring for both ENS hooks."
  -
    type: "verify"
    at: "2026-05-04T09:36:52.606Z"
    author: "CODER"
    state: "ok"
    note: "Kept only effective request-limiting fix in Storybook transport/query client and removed non-effective Avatar retry props; expanded README with full Avatar configuration guide and explicit local CORS limitation note for ENS avatar loading."
  -
    type: "status"
    at: "2026-05-04T09:36:57.793Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Storybook ENS request storms are now controlled via transport/query defaults; README now documents full Avatar configuration and local CORS caveat for ENS avatars."
doc_version: 3
doc_updated_at: "2026-05-04T09:36:57.794Z"
doc_updated_by: "CODER"
description: "Set finite ENS retry behavior (default 5) and expose retry config for Avatar ENS queries."
sections:
  Summary: |-
    Limit ENS retries and make configurable
    
    Set finite ENS retry behavior (default 5) and expose retry config for Avatar ENS queries.
  Scope: |-
    - In scope: Set finite ENS retry behavior (default 5) and expose retry config for Avatar ENS queries.
    - Out of scope: unrelated refactors not required for "Limit ENS retries and make configurable".
  Plan: "1) Add Avatar prop(s) for ENS retry configuration with default retry=5. 2) Wire retry settings into both useEnsName/useEnsAvatar query options. 3) Update stories/docs/tests to cover default and custom retry behavior. 4) Run tests for Avatar and record verification."
  Verify Steps: |-
    1. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
    2. Run the most relevant validation step for the `code` task. Expected: it succeeds without unexpected regressions in touched scope.
    3. Compare the final result against the task summary and scope. Expected: any remaining follow-up is explicit in ## Findings.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-05-04T09:26:49.227Z — VERIFY — ok
    
    By: CODER
    
    Note: Implemented finite ENS retries with default of 5 and configurable override via Avatar prop, plus Storybook control and tests that assert default/custom retry wiring for both ENS hooks.
    
    VerifyStepsRef: doc_version=3, doc_updated_at=2026-05-04T09:25:40.842Z, excerpt_hash=sha256:0c911ba57bbda86e6b1d4b2c31f39ff10ccc1febf923fdb7f66dbb574080a0d7
    
    ### 2026-05-04T09:36:52.606Z — VERIFY — ok
    
    By: CODER
    
    Note: Kept only effective request-limiting fix in Storybook transport/query client and removed non-effective Avatar retry props; expanded README with full Avatar configuration guide and explicit local CORS limitation note for ENS avatar loading.
    
    VerifyStepsRef: doc_version=3, doc_updated_at=2026-05-04T09:26:49.231Z, excerpt_hash=sha256:0c911ba57bbda86e6b1d4b2c31f39ff10ccc1febf923fdb7f66dbb574080a0d7
    
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
id_source: "generated"
---
## Summary

Limit ENS retries and make configurable

Set finite ENS retry behavior (default 5) and expose retry config for Avatar ENS queries.

## Scope

- In scope: Set finite ENS retry behavior (default 5) and expose retry config for Avatar ENS queries.
- Out of scope: unrelated refactors not required for "Limit ENS retries and make configurable".

## Plan

1) Add Avatar prop(s) for ENS retry configuration with default retry=5. 2) Wire retry settings into both useEnsName/useEnsAvatar query options. 3) Update stories/docs/tests to cover default and custom retry behavior. 4) Run tests for Avatar and record verification.

## Verify Steps

1. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
2. Run the most relevant validation step for the `code` task. Expected: it succeeds without unexpected regressions in touched scope.
3. Compare the final result against the task summary and scope. Expected: any remaining follow-up is explicit in ## Findings.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-05-04T09:26:49.227Z — VERIFY — ok

By: CODER

Note: Implemented finite ENS retries with default of 5 and configurable override via Avatar prop, plus Storybook control and tests that assert default/custom retry wiring for both ENS hooks.

VerifyStepsRef: doc_version=3, doc_updated_at=2026-05-04T09:25:40.842Z, excerpt_hash=sha256:0c911ba57bbda86e6b1d4b2c31f39ff10ccc1febf923fdb7f66dbb574080a0d7

### 2026-05-04T09:36:52.606Z — VERIFY — ok

By: CODER

Note: Kept only effective request-limiting fix in Storybook transport/query client and removed non-effective Avatar retry props; expanded README with full Avatar configuration guide and explicit local CORS limitation note for ENS avatar loading.

VerifyStepsRef: doc_version=3, doc_updated_at=2026-05-04T09:26:49.231Z, excerpt_hash=sha256:0c911ba57bbda86e6b1d4b2c31f39ff10ccc1febf923fdb7f66dbb574080a0d7

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
