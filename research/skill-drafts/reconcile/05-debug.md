# Reconcile: `diagnosing-bugs` vs `debug`

## Files compared
- **Existing:** `skills/diagnosing-bugs/SKILL.md` (136 lines + `scripts/hitl-loop.template.sh`, auto-invocable, adapted from `mattpocock/skills`)
- **Draft:** `research/skill-drafts/debug.neon.md` (16 lines, auto-invocable)

## Shared core
- Do not guess or jump to fixes before understanding the cause from observed evidence.
- Reproduce the bug locally, remove temporary debug logs afterwards, fix the underlying cause, and verify the original symptom is gone before declaring done.

## Only in existing `skills/diagnosing-bugs/SKILL.md`
- **Full 6-phase discipline for hard bugs & perf regressions:**
  - Phase 1: Build a tight, fast, deterministic, red-capable feedback loop (10-item ladder from unit test → curl → CLI → Playwright → trace replay → fuzz → `git bisect` → differential → `scripts/hitl-loop.template.sh`). Hard gate: no Phase 2 without a red-capable command.
  - Phase 2: Reproduce + minimise to smallest load-bearing repro.
  - Phase 3: Generate 3–5 ranked falsifiable hypotheses and show the user before testing.
  - Phase 4: Targeted instrumentation (`[DEBUG-xxxx]` tagged logs, debugger/REPL first, perf baseline+bisect branch).
  - Phase 5: Fix + regression test at a real seam (or flag missing architectural seam).
  - Phase 6: Cleanup checklist (re-run original repro, grep/remove `[DEBUG-...]`, record root cause in commit/PR, append detours to `PAPERCUTS.md`, hand off architectural gaps).

## Only in `debug.neon.md`
- **Lightweight everyday debugging discipline (16 lines):**
  - Model the buggy part as a **graph or state machine** (states, transitions, data flow).
  - Prefer debugging changes in a **separate working copy / worktree** rather than the main checkout.
  - Explicit **smell check:** "Adding waits, retries, special cases, or extra state usually means the cause is not yet understood."
  - **Anti-looping:** "After a failed attempt, gather new evidence and try a different explanation instead of repeating similar tweaks."
  - **Honest verification:** "State plainly what you checked and what you did not."

## Key decisions
Having both auto-invocable with overlapping descriptions (`"diagnose"/"debug this"` vs `"debug, still doesn't work, still broken"`) will cause trigger collisions!
- **Option A (1 merged `debug` skill — recommended):** Keep `debug.neon.md` as the crisp top-level `skills/debug/SKILL.md` (everyday bugs + state-machine modeling + no waits/retries + worktree preference + honest verification), and link a `references/DEEP-LOOP.md` (containing the 6-phase discipline + `scripts/hitl-loop.template.sh` from `diagnosing-bugs`) for hard bugs, flaky bugs, and perf regressions. Retire `diagnosing-bugs`.
- **Option B (2 skills, clear invocation split):** `debug` (auto-invocable, lightweight default) + `diagnosing-bugs` (`disable-model-invocation: true`, explicit `/diagnosing-bugs` for gnarly bugs/perf regressions).

## Recommendation
**Option A (merge into `skills/debug/SKILL.md` + `references/DEEP-LOOP.md` + `scripts/hitl-loop.template.sh`).**
- One skill name (`debug`), zero trigger collision, fast 16-line default for normal bugs, and progressive disclosure into the full 6-phase loop when the bug is hard, flaky, or a perf regression.
