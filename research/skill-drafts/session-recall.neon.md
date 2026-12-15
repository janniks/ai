---
name: session-recall
description: Catch up on past and parallel Claude or Codex sessions for a project without filling the main context. Use this when the user asks to catch up, recall where work left off, check what finished or is in flight, or take over from a stalled session.
---

# Session Recall

Keep recall read-only and in chat. Avoid writing files or committing changes while catching up.

Delegate transcript reading to cheaper subagents so raw transcripts stay out of the main context. When many sessions exist, split them into batches and merge the bullet summaries in the main session.

Search only local session stores with a fast tool such as ripgrep. Check both Claude and Codex stores unless the user names one. Include sessions from the project's worktrees and any sibling directories the user names. If a transcript is gone, fall back to prompt history.

Readers should extract the user's messages first, then the last assistant update. Cross-check transcripts against the current repository state to avoid reporting stale work. When sessions disagree, treat the most recent session as current.

Keep the summary short and ordered by recency. Lead with unfinished work and items that need the user. Include each session's id, title, and harness.
