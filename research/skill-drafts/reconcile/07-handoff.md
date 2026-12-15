# Reconcile: `handoff` (companion vs own skill)

## Files compared
- **Current setup in `README.md`:** external companion `npx skills add mattpocock/skills/handoff` (not stored in `janniks-ai/skills/`).
- **Draft:** `research/skill-drafts/handoff.neon.md` (14 lines, approved in Batch 7).

## What `handoff.neon.md` covers that fits your workflow specifically
- **Durable file outside temp/scratchpad:** defaults to `HANDOFF.md` or `HANDOFF-<topic>.md` in the working directory or repo root (never `/tmp` or scratchpad), never committed unless asked.
- **No new research:** summarizes what the conversation and repo already establish.
- **No duplication:** references existing specs, plans, issues, commits, diffs, and files by path/URL instead of copying them.
- **Explicit redaction:** strips API keys, passwords, secrets, usernames, and machine-specific paths — critical for your cross-machine handoffs.
- **Tight opening & closing:** opens with receiver, current state, first action, and active constraints; ends reply with file path + one-line summary.

## Key decision
- Maintain our own `skills/handoff/SKILL.md` (from `handoff.neon.md`) and remove `mattpocock/skills/handoff` from the `README.md` companion list, **or** keep using Matt's upstream `handoff` and drop ours?

## Recommendation
**Ship our own `skills/handoff/SKILL.md` (from `handoff.neon.md`) and remove `handoff` from the `README.md` companion list.**
- It is already approved (Batch 7), 14 lines, tailored to your exact cross-machine + durable-file + redaction rules, and avoids maintaining a separate external install line for something this core.
