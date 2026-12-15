---
name: prune-worktrees
description: Audit and prune stale Claude worktrees under `<repo>/.claude/worktrees/`. Lists each worktree's cleanliness — uncommitted/staged changes, unpushed commits, missing remote branch — and offers to delete the ones that are fully clean (all work pushed, branch on `origin`). Never touches anything outside `.claude/worktrees/`. Use when the user asks to "prune worktrees", "clean up worktrees", "remove stale Claude worktrees", or mentions that `.claude/worktrees/` is cluttered.
---

# Prune worktrees

Safely delete Claude worktrees whose local work is fully pushed to `origin`.
Scoped strictly to `<repo>/.claude/worktrees/` — does **not** see or touch any
other worktrees the user has elsewhere.

## Safety rules (non-negotiable)

- **Always run the audit first** and show the user the full table before deleting anything.
- **Always ask for explicit confirmation** listing the exact paths to be removed.
- **Never use `rm -rf`**. Use `git worktree remove <path>` so git can refuse if it's dirty.
- **Never delete the branch on the remote** (the PR may still need it).
- **Never delete a `DIRTY` worktree** — even if the user asks, point them at the reasons and let them resolve.
- The user's primary checkout is never inside `.claude/worktrees/`, but double-check: refuse if `<wt>` matches `git rev-parse --show-toplevel`.

## Workflow

1. **Audit**: run `bash scripts/audit.sh` from inside the repo. It prints TSV lines:
   ```
   <path>\t<branch>\tCLEAN\t
   <path>\t<branch>\tDIRTY\t<reasons>
   ```
   `reasons` is one or more of: `uncommitted/staged changes`, `detached HEAD`, `branch not on origin`, `local ahead/diverged from remote`.

2. **Present to user**: render the result as a table grouped by status. For each `CLEAN` worktree, also do a quick `gh pr list --head <branch> --state all --limit 1 --json number,state,url` so the table can show whether a PR exists (informational only — does not gate deletion).

3. **Confirm**: ask the user which `CLEAN` worktrees to remove. Default to "all of them" but let them deselect. Do **not** offer to remove `DIRTY` worktrees; surface their reasons so the user can decide what to do.

4. **Delete**: for each confirmed worktree, run `git worktree remove <path>`. If it fails (e.g., git noticed something the audit didn't), report and skip — never escalate to `--force` without re-confirming with the user.

5. **Report**: print one line per worktree: `removed <path>` or `skipped <path> (<reason>)`.

## Quick start

```bash
# 1. audit
bash ~/.claude/skills/prune-worktrees/scripts/audit.sh

# 2. (after user confirmation, for each clean path)
git worktree remove /path/to/repo/.claude/worktrees/<name>
```

## Caveats to mention to the user

- **Stash entries** belong to the shared git dir, not a specific worktree. The audit can't reliably check stashes; if the user uses `git stash` heavily, mention this and let them inspect `git stash list` before pruning.
- **Tracking branches**: deleting a worktree does **not** delete the local branch (`git branch -d` would). Branches stay around — clean them up separately with `git branch -d <name>` if desired.
- **`fetch` is run once** at the start of the audit to make "branch on origin" / "local == remote" checks meaningful. If the network is down or `fetch` fails, the audit warns but still uses cached refs (may be slightly stale).
