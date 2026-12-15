---
name: prepare-commit
description: Stage only your own changes and write a ready commit message to MERGE_MSG so the user can sign and commit with `git commit --no-edit`. Use when the user asks to prepare-commit, stage for me, prep a commit, or commit with a hardware security key.
---

# Prepare Commit

Stage only the files or hunks you changed in this conversation and prepare the commit message so the user can commit with `git commit --no-edit`. This is especially useful when the user must sign commits themselves, such as touching a hardware security key.

Check git status before staging. Leave every other modified or untracked file untouched, and never use sweeping add-all commands. If you are unsure whether a dirty file is yours, ask before staging it. Confirm only your intended changes are staged.

Read recent git history and match its commit message style. Follow any explicit repository message rule first. If history is empty, use a short conventional one-line message. Because the user commits and signs the work themselves, the message is theirs alone: never add trailers, footers, or any mention of tools or sessions, and add a co-author line only if the repository's history already uses one.

Write the commit message (with a trailing newline) to the worktree-aware path returned by `git rev-parse --git-path MERGE_MSG` — not `COMMIT_EDITMSG`, which `git commit --no-edit` ignores for fresh commits. Writing `MERGE_MSG` without `MERGE_HEAD` does not start a merge, and git consumes and deletes it on commit. Never leave a commit-message file in the working tree.

Quote the exact commit message in your reply and tell the user to run `git commit --no-edit`. Never commit, push, reset, or rewrite history.
