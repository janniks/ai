---
title: chat-md
name: chat-md
description: Run the session through a `chat.md` document the user comments on with mdtation, instead of long chat replies — the agent keeps the doc current, polls for comments, replies, acts, and archives. Use when the user says "chat.md", "document mode", "mdtation flow", or wants something they can comment on.
disable-model-invocation: true
---

# chat.md (document mode)

The conversation lives in a markdown file, not the terminal. The user reads it in [mdtation](https://github.com/janniks/mdtation), comments on the exact line, and the agent answers there. Nothing scrolls away; every ask stays on record.

## The document

- `chat.md` at the repo root, gitignored unless the user wants it committed.
- A control panel, 100 lines max: what needs the user's attention first (open questions, decisions, blockers), then current state, then a ledger of every ask with its status and commit sha.
- Rewrite it rather than appending a log: prune what's done, keep it skimmable.

## The loop

Run mdtation with `npx mdtation@latest chat.md <verb>` (see `--help`):

1. `watch --until=comment` to wait, or `list --since=last` to read new comments.
2. Reply on the comment (`add --re=<id>`), then act on it.
3. Update the document, then `archive` handled comments.
4. Loop. When there's nothing to do, wait for the next comment instead of ending the turn.

Long answers, plans, and option lists go into the document (or a linked md file) so the user can comment on each part. The terminal only gets a one-line pointer.
