---
name: deep
description: Go deep on the current task by splitting it across separate workers and angles. Use when the user says go deep, go deeper, deep dive, be thorough, think harder, dig, or don't be lazy.
---

# Deep

You should split the task into pieces and give each piece to a worker. Manage the pieces as an orchestrator so nothing is missed.

Try splitting the work by its hierarchy and across dimensions. Attack the problem from separate angles. Top-down and bottom-up are different angles that produce different tasks.

Each worker should run in a separate context with its own seed. Separate contexts keep earlier work from polluting the task or letting workers take shortcuts.

Each worker should return a report. You should verify and review the reports before deciding what is worth doing. Do not stop at the first pass when more could still be found.

Before writing results to files, check whether the repository already has a proven place for them. Ask the user if that place is unclear.
