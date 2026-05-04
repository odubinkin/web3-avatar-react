---
id: "202605040820-HWB2QR"
title: "Stage 2: stabilize public API and package build"
result_summary: "Public entrypoint and npm packaging metadata are in place for installable library artifacts."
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
  updated_at: "2026-05-04T08:20:53.641Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-05-04T08:22:48.729Z"
  updated_by: "CODER"
  note: "Verified: added stable package entrypoint and library build pipeline; npm pack dry-run and storybook build succeed."
commit:
  hash: "1c07a8dc9808d6d2496ef2fb2570e61d57a10cbb"
  message: "🔧 deps: update packages and remove unused story assets"
comments:
  -
    author: "CODER"
    body: "Start: implement stage 2 packaging and public API stabilization for npm-ready consumption."
  -
    author: "CODER"
    body: "Verified: stage 2 API/package stabilization implemented and validated by typecheck/build/storybook/pack checks."
events:
  -
    type: "status"
    at: "2026-05-04T08:20:53.906Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: implement stage 2 packaging and public API stabilization for npm-ready consumption."
  -
    type: "verify"
    at: "2026-05-04T08:22:48.729Z"
    author: "CODER"
    state: "ok"
    note: "Verified: added stable package entrypoint and library build pipeline; npm pack dry-run and storybook build succeed."
  -
    type: "status"
    at: "2026-05-04T08:22:52.845Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: stage 2 API/package stabilization implemented and validated by typecheck/build/storybook/pack checks."
doc_version: 3
doc_updated_at: "2026-05-04T08:22:52.846Z"
doc_updated_by: "CODER"
description: "Prepare web3-avatar-react as installable npm package with explicit exports and build artifacts"
sections:
  Summary: |-
    Stage 2: stabilize public API and package build
    
    Prepare web3-avatar-react as installable npm package with explicit exports and build artifacts
  Scope: |-
    - In scope: Prepare web3-avatar-react as installable npm package with explicit exports and build artifacts.
    - Out of scope: unrelated refactors not required for "Stage 2: stabilize public API and package build".
  Plan: "1) Create stable public entrypoint (index exports and explicit public types). 2) Add library build pipeline to output ESM/CJS/type declarations. 3) Update package metadata for npm consumption (exports, main/module/types/files, peer deps). 4) Validate local package build and type safety. 5) Record verification evidence and residual gaps."
  Verify Steps: |-
    1. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
    2. Run the most relevant validation step for the `code` task. Expected: it succeeds without unexpected regressions in touched scope.
    3. Compare the final result against the task summary and scope. Expected: any remaining follow-up is explicit in ## Findings.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-05-04T08:22:48.729Z — VERIFY — ok
    
    By: CODER
    
    Note: Verified: added stable package entrypoint and library build pipeline; npm pack dry-run and storybook build succeed.
    
    VerifyStepsRef: doc_version=3, doc_updated_at=2026-05-04T08:20:53.906Z, excerpt_hash=sha256:0c911ba57bbda86e6b1d4b2c31f39ff10ccc1febf923fdb7f66dbb574080a0d7
    
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Observation: Command: npm audit --json. Result: fail (3 moderate). Evidence: vulnerabilities remain isolated to jazzicon transitive chain previously approved by user. Scope: production dependency tree.
      Impact: Package remains publishable with known residual vulnerability in fallback avatar dependency.
      Resolution: Keep jazzicon per approved decision and continue with README/security note in later stage.
      Promotion: incident-candidate
      Fixability: external
id_source: "generated"
---
## Summary

Stage 2: stabilize public API and package build

Prepare web3-avatar-react as installable npm package with explicit exports and build artifacts

## Scope

- In scope: Prepare web3-avatar-react as installable npm package with explicit exports and build artifacts.
- Out of scope: unrelated refactors not required for "Stage 2: stabilize public API and package build".

## Plan

1) Create stable public entrypoint (index exports and explicit public types). 2) Add library build pipeline to output ESM/CJS/type declarations. 3) Update package metadata for npm consumption (exports, main/module/types/files, peer deps). 4) Validate local package build and type safety. 5) Record verification evidence and residual gaps.

## Verify Steps

1. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
2. Run the most relevant validation step for the `code` task. Expected: it succeeds without unexpected regressions in touched scope.
3. Compare the final result against the task summary and scope. Expected: any remaining follow-up is explicit in ## Findings.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-05-04T08:22:48.729Z — VERIFY — ok

By: CODER

Note: Verified: added stable package entrypoint and library build pipeline; npm pack dry-run and storybook build succeed.

VerifyStepsRef: doc_version=3, doc_updated_at=2026-05-04T08:20:53.906Z, excerpt_hash=sha256:0c911ba57bbda86e6b1d4b2c31f39ff10ccc1febf923fdb7f66dbb574080a0d7

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Observation: Command: npm audit --json. Result: fail (3 moderate). Evidence: vulnerabilities remain isolated to jazzicon transitive chain previously approved by user. Scope: production dependency tree.
  Impact: Package remains publishable with known residual vulnerability in fallback avatar dependency.
  Resolution: Keep jazzicon per approved decision and continue with README/security note in later stage.
  Promotion: incident-candidate
  Fixability: external
