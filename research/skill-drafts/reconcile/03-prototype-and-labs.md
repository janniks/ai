# Reconcile: `prototype` + `labs`

## Files compared
- **Existing:** `skills/prototype/SKILL.md` (27 lines) + `LOGIC.md` (5.6 KB) + `UI.md` (7.0 KB)
- **Draft A:** `research/skill-drafts/prototype.neon.md` (26 lines) + `prototype-examples/` (4 TSX/SwiftUI files)
- **Draft B:** `research/skill-drafts/labs.neon.md` (44 lines)

## Shared core
- Exploring design/UI variants side by side so the user can compare and pick without guessing on paper.
- Keeping prototypes/labs cleanly separated from production code.

## Fundamental philosophical difference
- **Existing `skills/prototype/`** (adapted from `mattpocock/skills`):
  - **Throwaway from day one** ("commit to a throwaway branch out of main, fold validated decision into real code, main keeps only the decision").
  - **Two branches:**
    1. **Logic / state-machine prototype (`LOGIC.md`)** — tiny interactive terminal app to test a state model before building.
    2. **UI prototype (`UI.md`)** — radically different UI variations on a single route with URL search param + floating bottom bar.
  - Skip polish, no persistence, surface full state on every action.
- **`prototype.neon.md` + `labs.neon.md`** (mined from your actual repos: `mdtation`, `voidtext`, `dither-apps`):
  - **Permanent dev-only part of the project**, kept beside the baseline default, never deleted unless asked (and committed to history first).
  - **Reuses real components** via parameters/knobs instead of duplicating code.
  - **Rich lab mechanics:** grouped control clusters, typed knobs, light/dark live previews, star/downvote/reshuffle-near-stars/reset, live apply without reload, localStorage persistence + dev-server verdict log file for agents, copy/paste/share config diffs, inline pickers vs dedicated labs views vs whole-page studies, and subagent fan-out for creative range.
  - **No logic/terminal state-machine branch** (all UI/visual/tuning).

## Overlap between `prototype.neon.md` and `labs.neon.md`
- ~80% overlap: `prototype.neon.md`'s `## Web labs` section is a shorter version of `labs.neon.md`.
- `labs.neon.md` is much sharper and more complete for tweak panels, knobs, voting, remixing, copy/paste/share, and parameters (`"inline"`, `"page"`/`"labs"`, `"subagents"`).

## Key decisions
1. **Keep 1 skill or 2?**
   - **Option A (2 distinct skills — cleanest):**
     - `skills/labs/SKILL.md` (from `labs.neon.md` + `prototype-examples/` moved to `references/`) — permanent dev-only labs, inline pickers, tweak panels, knobs, voting, remixing.
     - `skills/prototype/SKILL.md` (trimmed merger of existing `SKILL.md` + `LOGIC.md` + whole-page studies from `prototype.neon.md`) — throwaway logic/state-machine prototypes (`LOGIC.md`) AND throwaway/whole-page UI explorations, without duplicating the `labs` mechanics.
   - **Option B (1 merged `prototype` skill):** fold `labs.neon.md` into `skills/prototype/SKILL.md` (with `references/LOGIC.md`, `references/LABS.md`, `references/examples/`), retiring `labs` as a separate skill.

## Recommendation
**Option A (keep `labs` and `prototype` as two distinct, non-overlapping skills):**
- `labs` = permanent dev-only tuning panels, inline pickers, knobs, presets, voting, remixing (with the 4 TSX/SwiftUI reference examples).
- `prototype` = throwaway prototypes to answer a design question (keeping `LOGIC.md` for interactive terminal state-machine prototypes + whole-page UI studies/explorations), pointing out that permanent tuning panels belong in a lab.
