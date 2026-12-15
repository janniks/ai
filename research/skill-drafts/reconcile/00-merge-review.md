# Merge & Reconcile Review (7 Overlaps)

Default base is **our `.neon.md` skill**. Each section shows verbatim quotes from the existing `skills/` file that are candidates to keep, plus a `diff` against `.neon.md` so you can see the exact 1–2 lines mixed in. Any replaced or retired existing `skills/<name>/` folder will be archived intact under `research/archive/skills/<name>/` (tracked in git) so nothing is lost.

## Quick Overview

- **1. `dry-run`** — **DECIDED:** replace with `dry-run.neon.md` as-is; back up old to `research/archive/skills/dry-run/`.
- **2. `prepare-commit`** — **Merge (small diff onto `prepare-commit.neon.md`):** add 2 guardrails + 1 rationale clause from existing.
- **3. `prototype` + `labs`** — **DECIDED:** back up Matt's old `skills/prototype/` (`SKILL.md`, `LOGIC.md`, `UI.md`) to `research/archive/skills/prototype/`; use our new `.neon.md` definitions (`prototype` + `labs` + `examples/`).
- **4. `find-conventions` vs `conventions`** — **DECIDED:** keep both as-is (`skills/find-conventions/SKILL.md` with `disable-model-invocation: true` + `conventions.neon.md` as `skills/conventions/SKILL.md`, zero changes).
- **5. `diagnosing-bugs` vs `debug`** — **DECIDED:** keep `debug.neon.md` as-is (`skills/debug/SKILL.md`, zero diff); archive `skills/diagnosing-bugs/` intact to `research/archive/skills/diagnosing-bugs/`.
- **6. `tdd` vs `tests`** — **DECIDED:** keep split/separate — `tests.neon.md` as `skills/tests/SKILL.md` (auto-invocable) + existing `skills/tdd/SKILL.md` (`disable-model-invocation: true`, already credited to `mattpocock/skills` in `README.md`).
- **7. `handoff`** — **DECIDED:** ship `handoff.neon.md` as `skills/handoff/SKILL.md` (zero diff), remove `mattpocock/skills/handoff` from `README.md` and replace local `~/.agents/skills/handoff`.

---

## 1. `dry-run` — **DECIDED**

- Replace `skills/dry-run/SKILL.md` with `dry-run.neon.md` as-is (zero diff).
- Back up old `skills/dry-run/` to `research/archive/skills/dry-run/`.

---

## 2. `prepare-commit` (Diff onto `prepare-commit.neon.md`)

**Approved additions from existing `skills/prepare-commit/SKILL.md`:**
- > "If unsure a dirty file is yours, ask — don't stage it."
- > "Stage your paths explicitly, then confirm nothing else got swept in: `git status --short && git diff --cached --stat`"
- > Second sentence only: "The user commits and signs the work themselves (e.g. YubiKey), so the message is theirs alone."

```diff
 # Prepare Commit

 Stage only the files or hunks you changed in this conversation and prepare the commit message so the user can commit with `git commit --no-edit`. This is especially useful when the user must sign commits themselves, such as touching a hardware security key.

-Check git status before staging. Leave every other modified or untracked file untouched, and never use sweeping add-all commands.
+Check git status before staging. Leave every other modified or untracked file untouched, and never use sweeping add-all commands. If you are unsure whether a dirty file is yours, ask before staging it. Verify what is staged with `git status --short && git diff --cached --stat`.

-Read recent git history and match its commit message style. Follow any explicit repository message rule first. If history is empty, use a short conventional one-line message. Never add trailers, footers, or any mention of tools or sessions; add a co-author line only if the repository's history already uses one.
+Read recent git history and match its commit message style. Follow any explicit repository message rule first. If history is empty, use a short conventional one-line message. Because the user commits and signs the work themselves, the message is theirs alone: never add trailers, footers, or any mention of tools or sessions, and add a co-author line only if the repository's history already uses one.

 Write the commit message (with a trailing newline) to the worktree-aware path returned by `git rev-parse --git-path MERGE_MSG` — not `COMMIT_EDITMSG`, which `git commit --no-edit` ignores for fresh commits. Writing `MERGE_MSG` without `MERGE_HEAD` does not start a merge, and git consumes and deletes it on commit. Never leave a commit-message file in the working tree.

 Quote the exact commit message in your reply and tell the user to run `git commit --no-edit`. Never commit, push, reset, or rewrite history.
```

---

## 3. `prototype` + `labs` — **DECIDED**

- Back up Matt Pocock's old `skills/prototype/` (`SKILL.md`, `LOGIC.md`, `UI.md`) intact to `research/archive/skills/prototype/` (revisit later if we want a throwaway/creative prototype skill).
- Use our new `.neon.md` definitions (`prototype.neon.md` + `labs.neon.md`, with the 4 TSX/SwiftUI files in `examples/`).

---

## 4. `find-conventions` vs `conventions` — **DECIDED**

- Keep both as-is (zero changes): `skills/find-conventions/SKILL.md` (`disable-model-invocation: true`, 0 context tokens, no trigger collision) + `conventions.neon.md` as `skills/conventions/SKILL.md`.

---

## 5. `diagnosing-bugs` vs `debug` — **DECIDED**

- Ship `debug.neon.md` as-is (`skills/debug/SKILL.md`, zero diff).
- Archive `skills/diagnosing-bugs/` intact (including `scripts/hitl-loop.template.sh`) to `research/archive/skills/diagnosing-bugs/`.

---

## 6. `tdd` vs `tests` — **DECIDED**

- Keep split/separate: ship `tests.neon.md` as `skills/tests/SKILL.md` (auto-invocable, zero diff) + keep existing `skills/tdd/SKILL.md` with `disable-model-invocation: true` (already credited to `mattpocock/skills` in `README.md`).

---

## 7. `handoff` — **DECIDED**

- Ship `handoff.neon.md` as `skills/handoff/SKILL.md` (zero diff), remove `mattpocock/skills/handoff` from `README.md`, and replace local `~/.agents/skills/handoff` with a symlink to `janniks-ai/skills/handoff`.
