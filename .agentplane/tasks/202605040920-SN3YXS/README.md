---
id: "202605040920-SN3YXS"
title: "Fix Storybook typing and tsconfig deprecations"
result_summary: "Type errors resolved and deprecated tsconfig options removed."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-05-04T09:20:42.827Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-05-04T09:21:04.715Z"
  updated_by: "CODER"
  note: "Verified: Storybook AvatarProps typing and tsconfig deprecation fixes are applied and typecheck passes."
commit:
  hash: "43732bb5d81496a61da4f75080c424e25d361eab"
  message: "✅ component: complete avatar API, tests, docs, and stories"
comments:
  -
    author: "CODER"
    body: "Start: finalize and verify typing/deprecation fixes requested after review."
  -
    author: "CODER"
    body: "Verified: finalized requested typing/deprecation fixes after review."
events:
  -
    type: "status"
    at: "2026-05-04T09:20:43.075Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: finalize and verify typing/deprecation fixes requested after review."
  -
    type: "verify"
    at: "2026-05-04T09:21:04.715Z"
    author: "CODER"
    state: "ok"
    note: "Verified: Storybook AvatarProps typing and tsconfig deprecation fixes are applied and typecheck passes."
  -
    type: "status"
    at: "2026-05-04T09:21:05.039Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: finalized requested typing/deprecation fixes after review."
doc_version: 3
doc_updated_at: "2026-05-04T09:21:05.039Z"
doc_updated_by: "CODER"
description: "Resolve Avatar.stories typing issue and remove deprecated TypeScript compiler options"
sections:
  Summary: |-
    Fix Storybook typing and tsconfig deprecations
    
    Resolve Avatar.stories typing issue and remove deprecated TypeScript compiler options
  Scope: |-
    - In scope: Resolve Avatar.stories typing issue and remove deprecated TypeScript compiler options.
    - Out of scope: unrelated refactors not required for "Fix Storybook typing and tsconfig deprecations".
  Plan: "1) Finalize Storybook args typing fix. 2) Finalize tsconfig deprecation-safe settings. 3) Run typecheck verification. 4) Record verification and finish task."
  Verify Steps: |-
    1. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
    2. Run the most relevant validation step for the `code` task. Expected: it succeeds without unexpected regressions in touched scope.
    3. Compare the final result against the task summary and scope. Expected: any remaining follow-up is explicit in ## Findings.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-05-04T09:21:04.715Z — VERIFY — ok
    
    By: CODER
    
    Note: Verified: Storybook AvatarProps typing and tsconfig deprecation fixes are applied and typecheck passes.
    
    VerifyStepsRef: doc_version=3, doc_updated_at=2026-05-04T09:20:43.075Z, excerpt_hash=sha256:0c911ba57bbda86e6b1d4b2c31f39ff10ccc1febf923fdb7f66dbb574080a0d7
    
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
id_source: "generated"
---
## Summary

Fix Storybook typing and tsconfig deprecations

Resolve Avatar.stories typing issue and remove deprecated TypeScript compiler options

## Scope

- In scope: Resolve Avatar.stories typing issue and remove deprecated TypeScript compiler options.
- Out of scope: unrelated refactors not required for "Fix Storybook typing and tsconfig deprecations".

## Plan

1) Finalize Storybook args typing fix. 2) Finalize tsconfig deprecation-safe settings. 3) Run typecheck verification. 4) Record verification and finish task.

## Verify Steps

1. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
2. Run the most relevant validation step for the `code` task. Expected: it succeeds without unexpected regressions in touched scope.
3. Compare the final result against the task summary and scope. Expected: any remaining follow-up is explicit in ## Findings.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-05-04T09:21:04.715Z — VERIFY — ok

By: CODER

Note: Verified: Storybook AvatarProps typing and tsconfig deprecation fixes are applied and typecheck passes.

VerifyStepsRef: doc_version=3, doc_updated_at=2026-05-04T09:20:43.075Z, excerpt_hash=sha256:0c911ba57bbda86e6b1d4b2c31f39ff10ccc1febf923fdb7f66dbb574080a0d7

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
