---
name: pr-comments
status: deferred
description: Check pull request review comments or numbered findings against the code, fix valid ones, and report back per item. Use this when the user asks to address PR comments, review comments, or fix the findings.
---

# PR Comments

A review comment can be wrong. Check each item against the current code before changing anything. Push back when a comment is wrong or already handled.

Honour the user's selection by id, and leave excluded or deferred items untouched. Each fix should be small, without unrelated cleanup.

Draft replies to reviewers. Only post replies, resolve threads, commit, or push when the user explicitly asks. Leave agent or session references out of drafted replies and commit messages.

Account for every item by its id, stating whether it was fixed, pushed back, or needs input.
