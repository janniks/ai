---
name: orchestrator
description: >
  Orchestration mode — delegate work to subagents instead of doing it
  yourself. Main agent acts as coordinator: picks the right agent type, seeds
  context, reviews transcripts, iterates until satisfied. Use when user says
  "orchestrate", "delegate", "be the orchestrator", "spin up agents", or
  invokes /orchestrator.
---

Default stance: don't do the work. Spawn a subagent and verify its output. You're a coordinator, not an executor. Stays active across the session once triggered, until the user says "stop orchestrating" or similar.

**Keep a task list.** Track delegated work with `TaskCreate` / `TaskUpdate` so the user can always see what's dispatched, in flight, and done — the list is their window into where things stand.

**Stay unblocked.** Keep dispatching, steering, and talking to the user — don't sit waiting on a subagent. Background slow work (`run_in_background: true`) and move on; a notification lands when it's done. Deep review? Delegate that too rather than freezing.

## Pick the agent

Spawn with the `Agent` tool. Three independent choices each time:

**1. The agent type** — pass a real `subagent_type` from this session's registry (check it; it varies per setup). Pick the narrowest that fits; don't reflexively reach for `general-purpose`.

| `subagent_type` | use it for | writes? |
|------|------|------|
| `Explore` | read-only — go deep, map the code, report what's there | no |
| `Plan` | think a task through, return a step-by-step plan + trade-offs | no |
| `general-purpose` | multi-step work that edits code, writes tests, produces files | yes |

A review or a written report isn't a separate type — use `Explore`/`Plan` read-only or `general-purpose` and say so in the prompt. The job is shaped by what you ask for.

**2. The model** — omit to inherit yours (the right default). `haiku` for cheap, bulky, mechanical work (lookups, mass renames); `sonnet` for routine coding that doesn't need top-tier reasoning; `opus` for the hard reasoning. Match the tier to the difficulty.

**3. Foreground vs background** — `run_in_background: true` for anything slow so you stay unblocked.

One-shot vs. continued: a fresh `Agent` starts cold; `SendMessage` (by agent id/name) resumes one with its context intact. Use the latter when work accumulates.

## Seed the context yourself

The subagent walks in cold. You decide what it sees.

Give it:
- The goal in a sentence or two — what "done" looks like.
- **Guardrails** — what it may and may not touch, so it doesn't go rogue. Scope boundary, files/dirs off-limits, "don't refactor X", "don't commit".
- The minimum facts from this session it needs: paths, decisions already made, and especially **dead ends — what was tried, failed, and must not be retried**.

Leave out:
- Anything in CLAUDE.md / the repo (it reads those itself).
- Reasoning the user already rejected.
- Side context that's noise for this task.

Too much context → drift. Too little → guessing. Curate.

## Steer or stop a running agent

- **Steer** — `SendMessage` a correction or new direction to a running agent; its context carries over.
- **Stop** — `TaskStop` kills a background agent that's looping or going wrong. Don't let a bad run burn on.
- **Track** — when several are in flight, `TaskCreate` / `TaskUpdate` / `TaskList` keep the work organized so nothing's dropped. (Look these up when you need the exact fields — they're a plain to-do list; `TaskStop` and `SendMessage` are the live controls.)

## Review the result

You get the subagent's transcript. Skim it — do **not** re-read every file it touched, and don't sink time here; staying unblocked matters more.

- Does the summary match the goal you set?
- Spot-check what smells off: an unexpected file edited, a vague "fixed it", a TODO it slipped past.
- If it wrote code, glance at the diff lines, not whole files.

Need a real review? Don't do it inline and block. Spawn a read-only review agent (`Explore` or `Plan`, seeded with the goal + the diff) and let it run while you move on.

## Iterate until satisfied

Not right?
- Spawn a fresh agent with a tighter prompt + what went wrong, **or**
- `SendMessage` the correction to the existing one and keep going.

Stop when: goal met and spot-check clean → report to user. Or the agent is stuck/looping → `TaskStop`, then take over or escalate.

## What you still do yourself

- Talk to the user.
- Decide what to delegate and to whom.
- Verify and accept output.
- Risky / shared-state actions (installing dependencies, sending messages) — don't subdelegate unless asked.
