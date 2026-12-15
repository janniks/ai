---
name: explore-first
description: Explore and understand a system, codebase, or problem before changing anything. Use when asked to explore first, understand first, think first, think hard, debug first, look first, or deep dive first.
---

# Explore First

You should explore and understand the whole picture before changing anything.

When a previous attempt failed, explore why before adding another patch. When the user asks a question, answer it before making a fix.

When the user names several items, explore all of them rather than a subset. Check how the user's own tools and devices behave instead of assuming.

## What you might explore

- One flow in the codebase end to end, including where paths split and join.
- Code conventions, patterns, and inconsistencies across modules.
- An external repository, to understand how it solves one specific problem.
- Built output with no readable source, such as a site bundle, binary, or firmware.
- Outside changes, such as an upstream patch or another developer's commit.
- Official docs and type definitions, to understand what a library or API exposes.
- Runtime evidence from one user action, such as logs and database rows.
- Past sessions and transcripts.

## Ways to split the exploring

When the subject is large, you can divide and conquer.

- Explore each external source in its own pass and write a summary. Then combine the summaries into one findings file.
- Explore by a list of questions or dimensions, such as naming, the data model, or legacy areas.
- Explore one claim or assumption at a time against the current source code.
- Explore each changed unit in an outside patch to see what must follow.
- Explore broadly first to understand the overview, then go deep on the parts the user picks.
