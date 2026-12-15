---
name: step-by-step
status: wip
description: Work through a task in small increments, one at a time, checking each before the next. Use when the user asks to go step by step, one by one, slice by slice, or in small increments.
---

# Step by Step

Before starting, think top-down and bottom-up to slice the work into small, incremental changes. Handle them one at a time, and finish and check each step before starting the next one, even when a step looks small.

Keep each step focused and small enough to review on its own. Avoid bundling several changes, items, or questions into one step.

Pause between steps or continue through them based on what the user asked. When pausing, keep the summary brief so a short reply is enough to continue.

## Parameters

- **"parallel"** or **"overlap"**: After breaking the work into small steps, cluster and group independent steps that can run in parallel to reduce wall-clock time. When orchestrating subagents, you can bundle related small steps for them and defer checks to the end of each group instead of running slow checks on every tiny change.
