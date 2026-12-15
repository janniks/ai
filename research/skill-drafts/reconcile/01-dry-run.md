# Reconcile: `dry-run`

## Files compared
- **Existing:** `skills/dry-run/SKILL.md` (15 lines, `disable-model-invocation: true`)
- **Draft:** `research/skill-drafts/dry-run.neon.md` (12 lines, auto-invocable)

## Shared core
- Think through the real change as deeply as an actual implementation (read code, follow seams, verify instead of guessing).
- Stay strictly read-only — no edits, writes, commits, or side effects until the user approves.
- Report what would change and where.

## Only in existing `skills/dry-run/SKILL.md`
- `disable-model-invocation: true` in frontmatter (0 context tokens until `/dry-run`).
- Explicit framing: "Compose this with any request. It changes *how* the work runs, not *what* it is."
- Prescribes output format: a **clustered table** (most important first — one row per intended change with location and what/why).
- Explicit ending: "End by asking whether to apply."

## Only in `dry-run.neon.md`
- **Sticky across follow-up turns:** stay read-only across follow-ups until the user gives an explicit go-ahead; treat an unclear follow-up as "keep exploring without changes".
- **Subagent propagation:** pass the read-only constraint to any subagents.
- **Trigger phrasing** in `description` ("dry run, read only, analyse only, or no changes yet").
- No prescribed table format (says "report findings in conversation by default, showing what would change and where").

## Key decisions
1. **Invocation:** keep `disable-model-invocation: true` (slash-only) or allow auto-invocation when the user types "dry run" / "read only" / "no changes yet"?
2. **Table format:** keep "clustered table" (from existing) or leave format open (from `.neon.md`)?

## Recommendation
**Merge into `skills/dry-run/SKILL.md` (replace in place).**
- Use `dry-run.neon.md` as the base (it has the two critical safety additions: sticky across follow-ups + propagate to subagents).
- Pull in the existing skill's composable framing ("Compose this with any request") and "End by asking whether to apply."
- Keep auto-invocable *or* mark `disable-model-invocation: true` depending on your context budget (auto-invocable is useful here because people often type "dry run" or "no changes yet" mid-sentence without `/dry-run`).
