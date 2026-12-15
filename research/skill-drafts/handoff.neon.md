---
name: handoff
description: Write a durable, self-contained markdown handoff file so another agent or session can continue the work. Use this when the user asks for a handoff or wants another agent, machine, or session to pick up.
---

# Handoff

Save the handoff in a durable location that is reachable outside this environment. Never write it to a temporary folder or scratchpad.

By default, save it in the current working directory or repository root. If the receiver works elsewhere, write it in the folder the user names. Name it `HANDOFF.md`, or `HANDOFF-<topic>.md` when a topic helps or the folder is shared.

Write from what the conversation and repository already establish, without starting new research unless asked.

Make the file self-contained for a cold reader. Open with who it is for, the current state, and what to do first. Reference existing specs, plans, commits, or files by path instead of repeating them. Include any active working constraints the receiver must follow.

If the handoff goes to another machine or person, leave out secrets, usernames, and machine-specific paths. Do not commit the handoff file unless asked. End your reply with the file path and a one-line summary.
