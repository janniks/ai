---
name: ci-fix
status: deprecated
description: Diagnose a failed CI, release, or deploy run and prepare a minimal local fix without pushing. Use this when the user says CI failed, check gh, gh debug, release failed, publish did not run, or pastes a failed run log.
---

# CI Fix

Work from the actual failed run log rather than guessing. Target the exact failing item instead of an unrelated neighbor.

When a check fails on a rule, fix every matching instance across the repository. Keep the fix minimal. Avoid weakening checks, skipping steps, ignoring files, or accepting risks unless the user asks for that.

Verify versions and local checks before calling the issue fixed. Stage the fix for the user and do not push.
