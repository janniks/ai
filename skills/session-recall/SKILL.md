---
name: session-recall
description: Catch up on past and parallel agent sessions (Claude, Codex, OpenCode, or other installed harnesses) without filling the main context. Use when the user asks to catch up, recall where work left off, recover details lost to compaction, or take over from another session or harness.
---

# Session Recall

Rebuild the current state of a project from past or parallel sessions — for example, to recover details lost to compaction or to take over work from another session or harness. Keep recall read-only and in conversation, without writing files or committing changes.

Delegate transcript reading to multiple cheaper subagents so large session files never pollute the main context. Divide and conquer when many sessions exist: split them into batches (e.g., by date, topic, or similar clusters) and use iterative refinement to dig deeper where needed. Initially filtering by sender (user versus assistant) may lead to better results.

Search session files with the fastest installed search tool, such as ripgrep. Never install new tools without asking. Check Claude, Codex, OpenCode, and any other installed harness unless the user names one. Include the project's worktrees and any named sibling directories.

Cross-check what you find against the current repository state to avoid reporting stale work. When sessions disagree, treat the most recent session as current.

Keep the summary short and ordered by recency. Cover what has been done, what is in progress, what is next, and what needs the user. Include each session's id, title, harness, dates, and size.
