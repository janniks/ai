# Conventions

> Read in full before editing. These are writing/authoring conventions for this repo's
> skills, AGENTS.md template, and docs. Extracted from human-guided edits.
> Last full scan: 2026-07-23 (hand-curated from session edits, not a full sweep).

## Prose & references

- **Don't name other skills in prose — describe the action.** Let the conversation route to the right skill instead of hard-linking `/skill-name`. (Exceptions: the workflow chain in `AGENTS.md`, and the README/docs install lists.)
  - **mattpocock-ecosystem skills may name each other** (`tdd`, `code-review`, `grilling`, `diagnosing-bugs`, …) to stay faithful to the originals. Still avoid naming `implement` — describe implementation as happening slice by slice.
- **Purge retired concepts by name.** When something is removed, delete its term from prose — a new reader won't know what it was (e.g. no "separate plan", no `-DRAFT.md` once those left the flow).
- **Refer to content by its role, not its heading/anchor** — "the extracted rules", not `` `## For agents` `` — so renames don't break references.
- **Refer to models as `` default `model` ``** (lowercase, backticked) with "or cheaper" / "or above" — e.g. `` default `sonnet` or cheaper ``, `` default `opus` or above ``.

## Voice & tone

- **Prefer the shorter phrasing when meaning survives.** Cut clauses that restate or hedge unnecessarily; favor parallel construction and active voice.
- **Soften absolutes that have real exceptions** with a hedge ("never … prematurely", "typically") rather than an unqualified ban. Keep hard bans only where there's no exception.
- **Prefer "the user"** over "the human" in prose — **except in the `human-review` skill**, which deliberately uses "the human" throughout.

## Structure

- **Persist structured data as bullets/short sections, never tables** — tables bloat diffs and rot silently. Reserve tables for talking things through live in chat.
- **Mark drift-prone counts approximate** (`~40`, `30+`) and stamp the file's scan date, so a number that drifts as code changes never reads as exact.

## Attribution

- **Credit adapted sources on the artifact itself** (first bullet + URL), not only in the README.
