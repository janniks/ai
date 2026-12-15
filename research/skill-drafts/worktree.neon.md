---
name: worktree
description: Create and work in an in-repo git worktree with a branch and clean conflict handling. Use this when the user asks for a worktree, a branch in a worktree, or to merge a worktree back.
---

# Worktree

Create worktrees inside the repository under `.claude/worktrees/` so every agent and tool uses the same folder. Never place worktrees in temporary folders or outside the repository.

Pair every worktree with a branch. Branch off the latest main by default, or reuse an existing branch or worktree when one is named. State the worktree path and branch after creating or switching.

Use the name the user gives. Otherwise keep names short, easy to type, and in conventional style like `fix/...` or `feat/...`. If the work already has a number, such as an issue number, prefix the worktree name with it.

Try to reuse installed dependencies from the main checkout instead of installing another copy.

Bring main into the worktree and resolve conflicts there before moving work to main. Make a git backup ref before risky merges. Leave worktrees in place unless the user asks to remove them.
