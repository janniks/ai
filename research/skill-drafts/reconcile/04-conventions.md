# Reconcile: `find-conventions` vs `conventions`

## Files compared
- **Existing:** `skills/find-conventions/SKILL.md` (73 lines, `disable-model-invocation: true`)
- **Draft:** `research/skill-drafts/conventions.neon.md` (18 lines, auto-invocable)

## Shared core
- Survey the repository's real conventions (naming, structure, patterns) and record agreed ones in `CONVENTIONS.md` after walking the user through them.

## Only in existing `skills/find-conventions/SKILL.md`
- **Dedicated heavy audit workflow** (`disable-model-invocation: true`):
  1. Fan out cheap subagents (`sonnet` or cheaper) over explicit file partitions covering the whole codebase to extract Naming, Shape, In-code patterns, and Mental models with adherence counts.
  2. Single stronger model (`opus` or above) reviews the merged list against the AST/exported skeleton to promote real conventions and demote coincidences.
  3. Concrete `CONVENTIONS.md` template (bullets only, never tables, approximate counts `~40`, scan stamp `<date> @ <commit>`, merge with existing rules).
  4. Confirm contested conventions with the user in chat before writing.

## Only in `conventions.neon.md`
- **Everyday implementation modifier** (auto-invocable):
  - Check nearby files before adding new work and match them.
  - Stick to one convention per concern (avoid leaving two styles side by side).
  - Follow local repo patterns over outside habits; propose better outside patterns instead of applying them silently.
  - Ask before looking at sibling/external repositories when local precedent is thin.
  - Raise openly when a simpler shared rule would work better.
  - Brief "Reviewing and recording patterns" section at the end.

## Key decisions
These actually do **two different jobs**:
- `find-conventions` = **one-off full-repo extraction** that builds/updates `CONVENTIONS.md` via fan-out subagents + strong-model review.
- `conventions` = **everyday coding habit** ("match this repo's patterns, one convention per concern, don't import outside habits silently").

## Recommendation
**Keep both — or make `conventions` a short `AGENTS.md` rule and keep `find-conventions` as the slash-only skill.**
- **Best split:**
  - Keep `skills/find-conventions/SKILL.md` (`disable-model-invocation: true`) for the full-repo `CONVENTIONS.md` extraction workflow (it is well-crafted and has zero context cost until `/find-conventions`).
  - Either ship `conventions.neon.md` (dropping its last 2 lines so it doesn't overlap `find-conventions`) **or** fold `conventions.neon.md`'s 4 core lines into `rules/` / `AGENTS.md` (since "follow repo conventions" is mostly an always-on coding rule, especially alongside `idiomatic` and `use-existing`).
