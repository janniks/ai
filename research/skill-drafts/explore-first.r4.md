---
name: explore-first
description: Explore and understand a system, codebase, or problem before changing anything. Use when asked to explore first, understand first, think first, think hard, debug first, look first, or deep dive first.
---

# explore-first

Take time to explore and understand the whole picture before changing anything.

When a previous attempt failed, understand why before adding another patch. When the user asks a question, answer it before making a fix.

When the user gives you several items, explore all of them. Check how the user's own tools and devices behave instead of assuming.

## What you might explore

- One flow in the codebase from start to finish, including where paths split and join.
- Code conventions, patterns, and inconsistencies across modules.
- An external codebase, to understand how it solves one problem.
- Built output with no readable source, such as a site bundle, binary, or firmware.
- Outside changes, such as an upstream patch or another developer's commit.
- Official docs and type definitions, to understand what a library or API exposes.
- Runtime data from one user action, such as logs and database rows.
- Past sessions.

## Ways to split the exploring

When the subject is large, you can divide and conquer:

- Explore each external source in its own pass and write a summary. Then combine the summaries into one findings file.
- Explore by questions or separate angles. For example, look at naming, the data model, or legacy areas.
- Check one claim or assumption at a time against the current source code.
- Explore broadly first, then go deep on the parts the user picks.
