---
name: docs-sync
status: wip
description: Bring existing documentation back in line with the current code and link docs to the source files they describe so drift can be detected automatically. Use this when the user asks to sync the docs, update the docs, run a docs audit, check reverse drift, or make sure docs are up to date.
---

# Docs Sync

Read the current code and check every claim in the docs against it, never from memory. Check both directions: catch stale claims and shipped behaviour the docs miss. Change only what drifted, and leave accurate parts untouched.

Link docs to the code they describe so a script, hook, or agent can find outdated docs when code changes. Reuse any sync mechanism or metadata format the repository already has. Otherwise, add a lightweight machine-readable link in a doc comment or frontmatter that includes file paths and line numbers or ranges (for example, `<!-- sources: path/to/file.ts:12-48, path/to/other.ts:105 -->`), and check those links against `git diff` or a small drift-check script.

Write as if the current state always existed. Leave out development history, dates, what changed or was renamed, and phrases like "no longer".

Write for the reader of each document, keeping internal details out of user docs. Say each thing once and cut filler. Avoid status callouts, heading taglines, hedges, and marketing or witty phrasing, while keeping real warnings.
