---
name: use-existing
description: Check what already exists and use it before writing new code. Use when the user asks to reuse, use deps, check what we already have, or not reinvent the wheel.
disable-model-invocation: true
---

# Use Existing

Before building something new, check what already does the job. Look in this repository, platform built-ins, installed tools, and existing dependencies first.

Check files you have not read or touched yet in this repository/task/worktree, because they may already export usable helpers, types, or components. Use AST or scripted discovery to scan export names and signatures token-efficiently instead of reading whole files. Also inspect the project's dependency manifest and check what installed dependencies already provide, even if a feature or helper is not imported anywhere in the codebase yet.

For standard problems, prefer a proven, maintained dependency over hand-written code. Do not auto-install new dependencies; if adding one would replace a lot of code and clean things up, propose it to the user first. Keep shared code simple, and avoid early abstractions. Skip reuse when the user asks for a standalone piece.
