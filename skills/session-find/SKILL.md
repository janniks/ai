---
name: session-find
description: Locate a past agent session (Claude, Codex, OpenCode, or other installed harnesses) and return details to recognize and resume it. Use when the user asks to find a session or transcript, compare latest sessions, or get a resume command.
disable-model-invocation: true
---

# Session Find

Search session files with the fastest installed search tool, such as ripgrep. Never install new tools without asking. Keep the search quick and read-only. When searching mid-task, use a cheaper subagent so transcript text stays out of the main context.

Search Claude, Codex, OpenCode, and any other installed harness session files unless the user names one. Start with sessions for the current working directory and its worktrees. Widen to all projects only if nothing fits or the user asks for a global search. Exclude the current session from results.

Matches in user prompts should weigh more than tool output or subagent logs. Check session sizes, dates, and actual transcript content instead of relying on keyword count or modified time alone.

Show the best match first (id, title, harness, working directory, dates, short summary, and resume command), plus any close runner-ups. Verify the transcript still exists before giving a resume command.
