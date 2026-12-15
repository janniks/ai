---
name: prepare-commit
description: Stage only your own changes and provide a ready commit message without committing or pushing. Use this when the user says prepare-commit, stage for me, prep please, or git add only that change.
---

# Prepare Commit

Check git status before staging. Stage only the files or hunks you changed in this conversation. Leave every other modified or untracked file untouched. Never use sweeping add-all commands.

Read recent git history and match its commit message style. Follow any explicit repository message rule first. If history is empty, use a short conventional one-line message.

Never add trailers, footers, or any mention of tools or sessions. Add a co-author line only if the repository's history already uses one.

Share the exact commit message in your reply so the user can review and commit it. Do not leave a commit-message file in the working tree.

Never commit, push, reset, or rewrite history.
