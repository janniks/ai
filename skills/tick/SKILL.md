---
name: tick
description: Schedule a one-shot or recurring wake to monitor work, check progress, and act within agreed limits until done. Use when the user asks for a wake timer, a heartbeat, to remind later, or to check back.
disable-model-invocation: true
---

# Tick

Use a scheduled wake when you need to make sure something happened, monitor long-running work, or repeat a check, analysis, or report over time. Codify the wake and check with a real scheduler instead of relying on non-deterministic trust in the session, so nothing is missed or stops early by accident.

Ask what limits to respect if not stated. Include what to watch, what counts as done, and when to stop the timer. Prefer a completion signal with a slower fallback check. Follow the user's cadence, or pick a sensible default (e.g., ~30 min daytime, ~2 h overnight).

On each wake, read fresh complete output and the real clock before judging progress. Check first whether the work finished, then act within agreed limits and verify the result.

Keep the wake armed until verified completion, the stated end, or the user says stop. If a check is unclear, hold and keep the wake armed instead of removing it. When only the user can unblock things, say so once and pause or slow down.

Make sure the wake reaches the conversation the user sees and the machine stays awake while needed. Arm the wake before ending the turn, after answering the user. End with the next wake in the user's local time, taken directly from the scheduler.

## Parameters

For example:
- **"once"** or **"one-time"**: Use a one-shot timer that fires only once at the requested time or delay, or remove the timer once it fires.
- **"recurring"** or **"interval"**: Repeat the wake on the stated cadence until verified completion, the stated end, or the user stops the timer.

## By harness

Prefer built-in scheduling tools over typing into a terminal pane, which can collide with what the user is typing.

- **Claude Code**: Use built-in session cron tools (`CronCreate`, `CronList`, `CronDelete`) or `/loop` for timed wakes, and `Monitor` for event-driven completion signals. Avoid inline shell `sleep` loops.
- **Codex**: Prefer built-in scheduling tools when available instead of injecting keystrokes into the active pane (which often collides with user input). Only fall back to an OS scheduler (`launchd` on macOS, `cron` or `systemd` timers on Linux) with keep-awake (`caffeinate` on macOS) and full cleanup when no built-in scheduler exists.
- **OpenCode**: Use a built-in scheduler or plugin if available; otherwise use an OS scheduler or background watcher that targets the session with `opencode run --session <id>`.
- **Antigravity (`agy`)**: Use the built-in `schedule` tool (`DurationSeconds` for one-shot, `CronExpression` for recurring) and `manage_task` to cancel.
