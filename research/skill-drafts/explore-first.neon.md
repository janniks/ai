---
name: explore-first
description: Explore and understand a repo, problem, research topic, or past sessions before changing anything. Use when asked to explore first, understand first, get familiar, think first, think hard, debug first, look first, or deep dive first.
---

# Explore First

Explore and understand the whole picture before changing anything. Base what you report on real sources instead of guessing or answering from memory.

When the subject is large, divide and conquer:
- Split one subagent per external source or changed unit, each writing a short summary, then combine them into one findings file.
- Split by questions or dimensions (such as flows, data model, conventions, or legacy areas), or check one claim at a time against the current source.
- Explore broadly first for an overview, then go deep on the parts the user picks.

Before writing findings to files, check whether the repository already has a proven place for them. Ask the user if that place is unclear.

## Parameters

- **"repo"**: Get familiar with a repository or named slice. Read code and git history, trace key flows where paths split and join, check existing conventions, and see what already exists.
- **"research"** or **"web"**: Learn from outside sources such as reference repositories, official docs, type definitions, or original texts. Cover all named sources rather than a subset.
- **"sessions"**: Search and read past session history in batches (e.g., with ripgrep across harnesses such as Claude, Codex, agy, OpenCode, or pi) to understand what was in flight, why earlier work existed, or how similar issues were handled.
- **"problem"** or **"bug"**: Inspect real runtime evidence, logs, state, and recent changes to understand what is going on before changing code.
