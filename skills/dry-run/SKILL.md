---
title: dry-run
name: dry-run
description: Do all the thinking for a change but make none of it — read-only, then report findings as a clustered table.
disable-model-invocation: true
---

# Dry Run

Compose this with any request. It changes *how* the work runs, not *what* it is: take the request as far as thinking goes, then stop at the edit.

- **Think it through for real.** Go as deep as an actual implementation — read the code, follow the seams, decide exactly what you'd change and where. The output is a plan you could execute verbatim, not a vibe check.
- **Touch nothing.** No edits, writes, commits, or irreversible commands. Read-only the whole way.
- **Report a table.** Findings clustered by theme, most important first — one row per intended change with its location and the what/why. Summarized and easy to skim.
- **End by asking** whether to apply.
