# Reconcile: `tdd` vs `tests`

## Files compared
- **Existing:** `skills/tdd/SKILL.md` (37 lines) + `tests.md` (2.2 KB) + `mocking.md` (1.5 KB) (auto-invocable, adapted from `mattpocock/skills`)
- **Draft:** `research/skill-drafts/tests.neon.md` (19 lines, auto-invocable)

## Shared core
- Write meaningful tests that can fail and verify real behavior.
- Avoid tautological tests that recompute expected values the same way as the code; take expected values from an independent source.

## Only in existing `skills/tdd/SKILL.md`
- **Red → green vertical-slice workflow** for building new features or fixing bugs test-first:
  - Test only at **public seams**, and **confirm seams with the user** before writing tests.
  - Avoid **horizontal slicing** (writing all tests first, then all code); work one test → one minimal implementation at a time.
  - Keep refactoring out of the red → green loop (defer to review).
  - Bundled `tests.md` (good/bad test examples) and `mocking.md` (mock only at boundaries).

## Only in `tests.neon.md`
- **Adding/improving tests for existing or just-changed code** (the far more common ask — `tdd` had 0 invocations vs 245 asks for `tests`):
  - Concrete weak-test checklist: mirroring implementation, deriving vectors from current output, testing type/schema/ABI guarantees, shallow coverage-padding tests, stubbed/hand-edited fixtures.
  - **Fixture rules:** never rewrite or re-record fixtures or alter odd inputs unless asked; replay recorded responses by default, live recording writes to a separate location.
  - **Coverage guidance:** use line coverage as a map of untested scenarios; **never hack or game coverage — every test must be meaningful**.
  - **Case layout:** flat, readable cases (named table of inputs/expected outputs, no assertions hidden in loops).
  - **Final self-sweep:** review every test written and cut/replace any that only restate the code.

## Key decisions
1. **Keep both or merge?**
   - Notice `tdd` is specifically for **test-first feature building** (red-green-refactor, pre-agreed seams, vertical slices), while `tests` is for **adding meaningful tests, regression tests, fixtures, and coverage gaps**.
   - If both stay auto-invocable, they won't collide much *if* `tdd`'s description is tightly scoped to explicit TDD / test-first / red-green-refactor (or `disable-model-invocation: true`), while `tests` handles general "add tests / coverage gaps / regression test".
   - Alternatively, merge `tests.neon.md` as the main `skills/tests/SKILL.md` and keep `tdd` as a `references/TDD.md` mode (or separate slash-only `/tdd`).

## Recommendation
**Keep both, with a crisp invocation split:**
- **`skills/tests/SKILL.md`** (auto-invocable): default whenever adding tests, regression tests, fixtures, or closing coverage gaps. Pull in `mocking.md` / `tests.md` examples if helpful.
- **`skills/tdd/SKILL.md`** (`disable-model-invocation: true`): explicit `/tdd` when you specifically want the red → green vertical-slice loop with pre-agreed seams. (Zero context cost when not doing TDD, zero overlap with `tests`.)
