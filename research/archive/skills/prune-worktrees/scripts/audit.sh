#!/usr/bin/env bash
# Audits Claude worktrees under <repo>/.claude/worktrees/ for cleanliness.
#
# A worktree is CLEAN if ALL of:
#   - working tree has no uncommitted or staged changes
#   - HEAD is on a named branch (not detached)
#   - that branch exists on `origin`
#   - local HEAD == remote HEAD for that branch (nothing unpushed, no divergence)
#
# Output: one TSV line per worktree:
#   <path>\t<branch>\tCLEAN\t
#   <path>\t<branch>\tDIRTY\t<comma-separated reasons>
#
# Optional PR existence info is printed to stderr as a heads-up; not part of
# the CLEAN/DIRTY decision (a worktree can be clean with or without a PR).
#
# Usage:
#   audit.sh                 # audits from current repo's .claude/worktrees/
#   ROOT=/path/to/repo audit.sh

set -euo pipefail

ROOT="${ROOT:-$(git rev-parse --show-toplevel)}"
WORKTREES_DIR="$ROOT/.claude/worktrees"

if [ ! -d "$WORKTREES_DIR" ]; then
  echo "no $WORKTREES_DIR" >&2
  exit 0
fi

# Resolve `origin` once; bail early if there's no remote (can't determine pushed-ness)
if ! git -C "$ROOT" remote get-url origin >/dev/null 2>&1; then
  echo "no 'origin' remote configured; cannot determine pushed status" >&2
  exit 1
fi

# Refresh remote refs once so we know what's actually pushed
git -C "$ROOT" fetch --quiet origin 2>/dev/null || echo "warning: fetch failed; using stale refs" >&2

shopt -s nullglob
for wt in "$WORKTREES_DIR"/*/; do
  wt="${wt%/}"
  reasons=()
  branch="$(git -C "$wt" symbolic-ref --short HEAD 2>/dev/null || echo '')"

  # uncommitted/staged?
  if [ -n "$(git -C "$wt" status --porcelain 2>/dev/null)" ]; then
    reasons+=("uncommitted/staged changes")
  fi

  if [ -z "$branch" ]; then
    reasons+=("detached HEAD")
  else
    remote_sha="$(git -C "$wt" ls-remote --heads origin "$branch" 2>/dev/null | awk '{print $1}')"
    if [ -z "$remote_sha" ]; then
      reasons+=("branch not on origin")
    else
      local_sha="$(git -C "$wt" rev-parse HEAD)"
      if [ "$local_sha" != "$remote_sha" ]; then
        reasons+=("local ahead/diverged from remote")
      fi
    fi
  fi

  if [ "${#reasons[@]}" -eq 0 ]; then
    printf "%s\t%s\tCLEAN\t\n" "$wt" "$branch"
  else
    printf "%s\t%s\tDIRTY\t%s\n" "$wt" "${branch:-<detached>}" "$(IFS=,; echo "${reasons[*]}")"
  fi
done
