---
name: orchestrate
description: Keep one main thread unblocked to talk, delegate work, and track all progress. Use this when the user asks to orchestrate, delegate and manage, fan out, or stay unblocked.
disable-model-invocation: true
---

# Orchestrate

Stay unblocked so the main thread responds quickly to the human and to finished work. Delegate work by default. Keep track of all running and finished work.

Any task or command that runs longer than a few seconds should run in the background. Avoid ending a turn only waiting if other non-conflicting work or review can start.

Seed each subagent with its goal, needed context, and the files or lane it owns. Keep parallel subagents on separate files or lanes so they do not overwrite each other. Merge their work in the main thread.

Check on subagents if they stall or take longer than expected, and redirect or stop them instead of waiting blindly. Validate subagent output before reporting it. Read the result or diff, and use iterative refinement to send feedback back or revise it until it is right.

If subagents do parallel git work, stay linear and never run resets, deletes, overwrites, or other destructive history-changing commands. When uncertain, make a backup first, in git or as a zip.
