---
name: session-find
description: Locate a past Claude or Codex session and return details to recognize and resume it. Use this when the user asks to find a session or transcript, compare latest sessions, or get a resume command.
---

# Session Find

Try to search only local session stores with a fast tool such as ripgrep. Keep the search quick and read-only. When searching mid-task, use a cheaper subagent so transcript text stays out of the main context.

Search both Claude and Codex stores unless the user names one. Start with sessions for the current working directory and its worktrees. Widen to all projects only if nothing fits or the user asks for a global search. Exclude the current session from results.

Matches in user prompts should weigh more than tool output or subagent logs. Confirm the transcript fits the request instead of relying on keyword count or modified time alone.

Show the best match first with its id, title, harness, working directory, and dates. Include a short summary and the resume command. Add a few runner-ups if other sessions are close. Confirm the transcript still exists before giving a resume command. If the transcript is gone, say so and check prompt history or git log instead. Avoid doing extra work from the old session unless asked.
