---
name: sign-later
status: wip
disable-model-invocation: true
description: Work ahead with unsigned commits in a hardware-security-key environment so the user can re-sign everything in one pass before pushing. Invoke explicitly when working ahead on a branch, stack, or worktree.
---

# Sign Later

Use this alongside `git-key` when working in a hardware-security-key environment. Work ahead in your own branch, stack, or worktree by making small, reviewable unsigned commits. Leave all signing, re-signing, and pushing to the user.

Avoid rewriting commits that are already signed and pushed unless the user agrees first. Rewriting them drops signatures and can dismiss approvals. Do not disable git hooks.

When the user is ready to push, prepare one re-sign pass that covers the unsigned commits. Keep the individual commits unless the user asks to squash them. Reset authorship to the configured git identity during re-signing instead of passing a name or email.

Leave out tool or session trailers from commit messages unless the repository already uses them.
