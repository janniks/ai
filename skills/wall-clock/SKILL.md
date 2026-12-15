---
name: wall-clock
description: Do not waste real elapsed wall-clock time. Use when work should move faster, run in parallel, fail fast, or avoid sitting idle and getting stuck.
disable-model-invocation: true
---

# Wall-clock

Elapsed wall-clock time is precious. Never sit idle overnight, between check-ins, or on work that is already finished. Always track active background tasks, timers, and wake timers. If more time has passed than expected, inspect why immediately.

Run independent tasks and experiments in parallel so they overlap instead of queueing one by one. Think ahead. Be proactive. While a slow run executes, prepare or build the next piece so you learn faster.

Fail fast and notice stalls early. Put sensible timeouts on commands, surface and skip broken runs quickly, and prefer fast checks or completion signals over long blind sleeps.

Inspect the process itself when something stalls or takes too long. If a command hangs, a test suite takes minutes for a small edit, or a trial drags on, question the bottleneck and switch to a smaller trial, a cache-friendly check, or a simpler route. Structure long runs so they produce partial results and can resume without starting over.
