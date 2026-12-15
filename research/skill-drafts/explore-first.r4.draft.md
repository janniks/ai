---
name: explore-first
description: Explore and understand a system, codebase, or problem before changing anything. Use when asked to explore first, understand first, think first, think hard, debug first, look first, or deep dive first.
---

# explore-first

You should explore and understand the whole picture before you modify anything. Try to take time for a deep dive and reason about what you find.

When a previous attempt failed, try to understand why it failed before you add another patch. When the user asks a question, you should answer it before you make a fix.

When the user gives you several items, try to explore all of them instead of a subset. You should check how the user's own tools and devices behave instead of assuming.

## What you might explore

- One flow in the codebase from start to finish, including where paths split and join.
- Code conventions, patterns, and inconsistencies across modules.
- An external codebase, to understand how it solves one specific problem.
- Built output with no readable source, such as a site bundle, binary, or firmware.
- Outside changes, such as an upstream patch or another developer's commit.
- Official docs and type definitions, to understand what a library or API exposes.
- Runtime data from one user action, such as logs and database rows.
- Past sessions, to understand what happened before.

## Ways to split the exploring

When the subject is large, you can divide and conquer to explore it.

- Explore each external source in its own pass and write a summary. Then combine the summaries into one findings file.
- Explore by questions or dimensions. For example, compare naming, object-oriented or functional style, short or long functions, and deep or shallow modules.
- Check one claim or assumption at a time against the current source code.
- Explore separate angles, such as the data model, flows, patterns, or legacy areas.
- Explore broadly first. Then go deep on the parts the user picks.
