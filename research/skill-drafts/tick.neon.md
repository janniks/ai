---
name: tick
description: Schedule a one-shot or recurring wake to check progress and act within agreed limits until a stated end. Use this when the user asks for a wake timer, a heartbeat, to remind later, or to check back.
---

# Tick

When setting up a wake, ask the user what limits to respect if not already stated. Include what to watch, what counts as done, and when to stop in each wake. Prefer a completion signal when available, with a slower fallback check. Follow the user's cadence. Without one, try roughly every 30 minutes in the daytime and every two hours overnight.

On each wake, read fresh complete output and the real clock before judging progress. Check first whether the work finished, then act within agreed limits and verify the result.

Keep the wake armed until verified completion, the stated end, or the user says stop. If a check is unclear, hold and keep the wake armed instead of removing it. When only the user can unblock things, say so once and pause or slow down.

Make sure the wake reaches the conversation the user sees and the machine stays awake while needed. Arm the wake before ending the turn, after answering the user. End with the next wake in the user's local time, taken directly from the scheduler.
