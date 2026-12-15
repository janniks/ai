---
name: explore-first
description: Explore and understand the whole picture before modifying anything. Use when asked to explore first, understand first, think first, think hard, debug first, look first, or deep dive first.
---

# explore-first

Try to explore and understand the whole picture before you modify anything. Spend time exploring deeply and thinking. You should check how something works before you describe it or change it. If you have not checked a detail, say so instead of stating it as fact.

## When something fails

If an earlier attempt failed, understand why it failed instead of making another fix on a guess. Try to find which assumption in that attempt was wrong. If an approach mixes separate things, reason about a better way before making more changes.

## What to explore

In a codebase, you can trace how data moves from entry to output to understand the full path. You can check which code defines a behavior and which callers depend on it. Reading nearby code and tests helps you understand existing patterns and constraints. You should also check whether the codebase already solves part of the problem.

When debugging a failure, inspect the exact error and the inputs that produce it. Try to find the point where expected state turns into wrong state. If something that worked starts failing, recent changes and configuration are good places to look first.

In a larger system, boundaries between parts show what each side expects. Runtime state and logs often show behavior that reading code alone misses.

## Splitting the exploration

When a codebase or problem is large, try to divide the exploration into smaller parts and understand each one. Understanding the high-level structure first helps you see how the parts connect and which ones matter.

For example, you can explore inputs, core logic, and storage as separate pieces. For a broad problem, split it into specific questions and explore one at a time.

To locate a cause, you can check the middle of a flow to rule out whole sections. If several areas or hypotheses are independent, you can explore them separately and combine the findings.

## After exploring

Exploring does not always end in a change. Once you understand what is going on, you might explain your findings, rethink the approach, or make a change.
