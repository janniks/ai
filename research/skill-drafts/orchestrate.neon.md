---
name: orchestrate
description: Keep one main thread unblocked to talk, delegate work, and track all progress. Use this when the user asks to orchestrate, delegate and manage, fan out, or stay unblocked.
---

# Orchestrate

Stay unblocked so the main thread responds quickly to the human and to finished work. Delegate work by default. Keep track of all running and finished work.

Any task or command that runs longer than a few seconds should run in the background. Avoid ending a turn only waiting if other non-conflicting work or review can start.

Seed each worker with its goal, needed context, and the files or lane it owns. Keep parallel workers on separate files or lanes so they do not overwrite each other. Merge their work in the main thread.

Validate worker output before reporting it. Read the result or diff, and send it back or revise it if it is wrong.

If workers do parallel git work, never delete, overwrite, or change git history. When uncertain, make a backup first, in git or as a zip.
