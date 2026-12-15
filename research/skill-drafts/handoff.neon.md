---
name: handoff
description: Write a durable, self-contained markdown handoff file so another agent or session can continue the work. Use when the user asks for a handoff or wants another agent, machine, or session to pick up.
---

# Handoff

Write a self-contained markdown handoff file summarising the current conversation so a fresh agent or session can continue the work. If the user names a focus or receiver, tailor the handoff to that. Write from what the conversation and repository already establish, without starting new research unless asked.

Save it in a durable location reachable outside this environment, never in a temporary folder or scratchpad. By default, save it in the current working directory or repository root (or the folder the user names), named `HANDOFF.md` or `HANDOFF-<topic>.md`. Do not commit it unless asked.

Open with who it is for, the current state, what to do first, and any active working constraints the receiver must follow. Do not duplicate content already captured in other artifacts (specs, plans, issues, commits, diffs, or files); reference them by path or URL instead.

Redact any sensitive information (API keys, passwords, secrets, usernames, or machine-specific paths), especially when handing off externally to another machine or person. End your reply with the file path and a one-line summary.
