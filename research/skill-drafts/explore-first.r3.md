---
name: explore-first
description: Explore and understand the whole picture before modifying anything. Use when asked to explore first, understand first, think first, think hard, debug first, look first, or deep dive first.
---

# explore-first

Exploring and understanding the whole picture comes before modifying anything. Checking how something works comes before describing it. If you have not checked a detail, saying so is better than stating it as fact.

## When something fails

When an earlier attempt fails, finding which assumption was wrong helps more than guessing another fix. If an approach mixes separate things, reasoning about a better way comes before more changes.

## What to explore

In a codebase, tracing how data moves from entry to output shows the full path. You can check which code defines a behavior and which callers depend on it. Reading nearby code and tests shows existing patterns and constraints. The codebase may already solve part of the problem.

When debugging a failure, you can inspect the exact error and the inputs that produce it. It helps to find where expected state turns into wrong state. If something that worked starts failing, recent changes and configuration are good places to look first.

In a larger system, boundaries between parts show what each side expects. Runtime state and logs often show behavior that reading code alone misses.

## Splitting the exploration

Understanding the high-level structure first shows how the parts connect and which ones matter. You can split a broad problem into specific questions and explore one at a time. To locate a cause, checking the middle of a flow can rule out whole sections. You can explore independent areas or hypotheses separately and combine the findings.

## After exploring

Exploring does not always end in a change. You might explain your findings or rethink the approach instead.
