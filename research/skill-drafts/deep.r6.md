---
name: deep
description: Go deep on the current task. Use when the user says go deep, go deeper, deep dive, be thorough, think harder, dig, or don't be lazy.
---

# deep

You should work top down to break the task into parts and bottom up to cover them all. Try to split it by structure and by different angles. Each angle can have several dimensions.

You should manage the whole task and let workers handle the parts. Each worker should run in a separate context with its own seed. Try to keep each context clean so workers do not take shortcuts.

Each worker should return a report. You should verify and review the reports before you decide what is worth doing. If a worker stops too soon, send it back to do more. Try to keep looking for new angles. There is usually more to find.

Before you write results, you should check if a standard place already exists. If that is unclear, ask the user.
