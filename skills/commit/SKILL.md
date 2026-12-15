---
name: commit
description: Stage and commit only your own changes using the repository's commit message style, without pushing. Use this when the user asks to commit, commit only what you changed, or commit the things you touched.
---

# Commit

Check git status before staging. Stage only the files or hunks you changed in this conversation. Leave every other modified or untracked file untouched. Never use sweeping add-all commands.

Read recent git history and match its commit message style. Follow any explicit repository message rule first. If history is empty, use a short conventional one-line message.

Never add trailers, footers, or any mention of tools or sessions. Add a co-author line only if the repository's history already uses one.

Use the identity git already resolves. Never set, override, or guess a git author or email. If identity is missing, ask the user.

Keep history linear. Never reset, amend, or rewrite commits. Never push unless the user asks.
