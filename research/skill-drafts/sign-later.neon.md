---
name: sign-later
description: Work ahead with unsigned commits so the user can re-sign everything in one pass before pushing. Use this when the user asks to work ahead, commit unsigned, or re-sign later on a branch, stack, or worktree.
---

# Sign Later

Work ahead in your own branch, stack, or worktree by making small, reviewable unsigned commits. Leave all signing, re-signing, and pushing to the user.

Avoid rewriting commits that are already signed and pushed unless the user agrees first. Rewriting them drops signatures and can dismiss approvals. Do not disable git hooks.

When the user is ready to push, prepare one re-sign pass that covers the unsigned commits. Keep the individual commits unless the user asks to squash them. Reset authorship to the configured git identity during re-signing instead of passing a name or email.

Leave out tool or session trailers from commit messages unless the repository already uses them.
