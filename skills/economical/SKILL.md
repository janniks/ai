---
name: economical
description: Stay economical and token efficient with usage limits and context. Use when the user asks to be economical, be token efficient, save tokens, keep context clean, or use cheaper models when a session limit is close.
disable-model-invocation: true
---

# Economical

Stay economical and token efficient because tokens and subscription limits are not unlimited. Keep track of how expensive things are against your limits. When the user gives a budget, check against it between tasks. If an approach costs more than you thought, adjust how you work.

Check which models and harnesses are in use and where their 5-hour and weekly limits stand. Adjust model tiers and parallelism to fit the remaining quota, and spread load to another harness when one is close to its limit.

Keep token usage low in both inputs and outputs. Avoid commands that return many tokens, and read only the needed slices of large files. Check whether `composto` ([composto-ai](https://www.npmjs.com/package/composto-ai)) is already installed; when available, use it for a token-efficient view of files and symbols instead of reading whole files. Use small scripts or subagents for repeated or bulk work instead of processing it in context.

Delegate token-heavy tasks to a cheaper model, and set that model explicitly on each dispatch instead of leaving the expensive default. Do not pollute your context with full session history, long reports, or raw outputs and logs. Read only reports or bullet-point summaries from cheaper subagents.

## Checking limits

When the user asks to stay under a specific usage or token limit, codify the check instead of estimating it. Use a wake timer or scheduled check to recheck subscription and token usage during long runs, and pause or downgrade model tiers before crossing the limit. Keep long-running state on disk so work can resume cleanly after a limit reset.

## Berrypicking (iterative refinement)

Before reading large inputs or running a token-heavy pass, write a small script to measure token or size counts without loading the content into context. Inspect the counts first, narrow to the high-value slices, and run a second targeted pass only on what matters.
