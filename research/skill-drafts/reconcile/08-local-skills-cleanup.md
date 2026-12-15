# Local Skills Cleanup & Invocation Plan

Audit of `~/.agents/skills` (**79** entries) and `~/.claude/skills` (**86** entries; **87** unique names total), cross-referenced with `janniks-ai/skills/` (**46** skills) and invocation history in `research/sessions/sessions.db` (3,918 sessions; 19,021 prompts; 143,933 tool calls).

> **Token estimate:** Claude Code injects `- <name>: <description>\n` into the system prompt for every installed skill without `disable-model-invocation: true`, estimated at `ceil(chars / 4)`.
> **Usage column:** `inv` = explicit `/slash` or `$slash` prompts + `Skill:<name>` tool calls; `reads` = `SKILL.md` file reads (includes authoring/auditing).

## Executive Summary

| Scope | Before (auto skills / tokens) | After (auto skills / tokens) | Delta |
| --- | ---: | ---: | ---: |
| `~/.claude/skills` total (all installed) | 71 auto / **4,526 tok** | 29 auto / **1,720 tok** | **-42 skills / -2,806 tok (-62.0%)** |
| └ `janniks-ai/skills/` (all 46) | 41 auto / **2,262 tok** | 16 auto / **915 tok** | **-25 skills / -1,347 tok (-59.5%)** |
| └ Non-`janniks-ai` kept in `~/.claude/skills` | 35 auto / **2,655 tok** | 13 auto / **805 tok** | **-22 skills / -1,850 tok (-69.7%)** |

*(Currently 38 of 46 `janniks-ai/skills/` are symlinked to the repo, 6 still point to `Shared-Work/claude-skills/`, and 2 — `chat-md`, `package-stack` — are not installed locally yet.)*

---

## Part 1: Non-`janniks-ai` Installed Skills (47 skills + 2 internal dirs)

### 1A. Broken / Dead — Delete Immediately (1 skill)

| Skill | Where | Target / Issue | Action |
| --- | --- | --- | --- |
| `ubiquitous-language` | `~/.claude/skills` | Broken symlink → `../../.agents/skills/ubiquitous-language` (missing) | `rm ~/.claude/skills/ubiquitous-language` |

*Non-skill Claude Code internal directories in `~/.claude/skills` (leave untouched): `.trash`, `synced`.*

---

### 1B. High-Cost Unused Third-Party — Move to `.disabled/` (10 skills, 967 tok saved)

All 0 invocations (`inv=0`), sorted by Claude Code index token cost. Moving to `~/.agents/skills/.disabled/` (and removing `~/.claude/skills/<name>` symlinks) keeps them recoverable without paying per-turn context rent.

| Skill | Where | Inv / Reads | Index Tok | Current DMI | Notes |
| --- | --- | ---: | ---: | :---: | --- |
| `vercel-react-view-transitions` | both | 0 / 0 | **175** | false | Unused Vercel React skill |
| `efficient-dispatch` | both | 0 / 24 | **172** | false | `ax` routing skill (never invoked) |
| `retro` | both | 0 / 1 | **160** | false | `ax` retro skill |
| `retro-meta` | both | 0 / 0 | **103** | false | `ax` deep retro skill |
| `vercel-react-best-practices` | both | 0 / 24 | **91** | false | Unused via Skill tool (24 reads; set `dmi=true` if you still want `/vercel-react-best-practices`) |
| `vercel-composition-patterns` | both | 0 / 0 | **86** | false | Unused Vercel React skill |
| `caveman` | both | 0 / 0 | **69** | false | Unused compression mode |
| `writing-guidelines` | both | 0 / 0 | **58** | false | Unused prose guidelines |
| `web-design-guidelines` | both | 0 / 3 | **53** | false | Unused UI audit skill |
| `zoom-out` | both | 0 / 2 | 51 *(0 auto)* | **true** | 0 CC tokens, but clutters `/` menu & Codex/AGY |

---

### 1C. Duplicate / Superseded (21 skills, 664 tok saved + 6 symlinks re-pointed)

#### Re-point `Shared-Work` symlinks → `janniks-ai/skills/` (6 skills)
These 6 already live in `janniks-ai/skills/` but locally still point to `/Users/jannik/Documents/Dropbox/Shared/Shared-Work/claude-skills/`:

| Skill | Where | Inv / Reads | Index Tok | Current DMI | Action |
| --- | --- | ---: | ---: | :---: | --- |
| `code-review` | both | 9 / 246 | 107 | false | Re-point both symlinks → `janniks-ai/skills/code-review` |
| `refine-spec` | claude-only | 2 / 10 | 65 | false | Re-point + add to `~/.agents/skills` → `janniks-ai/skills/refine-spec` |
| `create-spec` | both | 4 / 16 | 47 | false | Re-point both symlinks → `janniks-ai/skills/create-spec` |
| `improve-codebase-architecture` | both | 2 / 8 | 40 *(0 auto)* | **true** | Re-point both symlinks → `janniks-ai/skills/improve-codebase-architecture` |
| `human-review` | claude-only | 0 / 17 | 37 *(0 auto)* | **true** | Re-point + add to `~/.agents/skills` → `janniks-ai/skills/human-review` |
| `implement` | both | 0 / 70 | 14 *(0 auto)* | **true** | Re-point both symlinks → `janniks-ai/skills/implement` |

#### Directly superseded by `janniks-ai` or kept skills — Remove / Disable (5 skills, 377 tok saved)

| Skill | Where | Inv / Reads | Index Tok | Superseded By |
| --- | --- | ---: | ---: | --- |
| `prune-worktrees` | claude-only (`Shared-Work`) | 0 / 0 | **124** | `janniks-ai/skills/worktree` |
| `orchestrator` | both (`Shared-Work`) | 4 / 22 | **83** | `janniks-ai/skills/orchestrate` |
| `diagnose` | both | 0 / 43 | **76** | `janniks-ai/skills/debug` |
| `whoami-session` | both (`Shared-Work`) | 0 / 0 | **51** | `janniks-ai/skills/session-find` |
| `write-a-skill` | both | 3 / 5 | **43** | `writing-great-skills` (kept below) |

#### Matt Pocock / PRD / Issue / Grill Sprawl — Move to `.disabled/` (10 skills, 287 tok saved)

| Skill | Where | Inv / Reads | Index Tok | Current DMI | Overlap / Reason |
| --- | --- | ---: | ---: | :---: | --- |
| `setup-matt-pocock-skills` | both | 0 / 2 | 117 *(0 auto)* | **true** | One-time installer, no longer needed |
| `prd-to-plan` | both | 2 / 1 | **68** | false | Overlaps `create-spec` / `refine-spec` |
| `to-tickets` | both | 0 / 0 | 66 *(0 auto)* | **true** | Unused ticket sprawl (duplicates `to-issues`) |
| `to-issues` | both | 0 / 0 | **64** | false | Unused issue sprawl |
| `create-plan` | agents-only | 2 / 8 | 60 *(0 CC)* | false | Overlaps `create-spec` / `refine-spec` |
| `triage` | both | 0 / 0 | **57** | false | Unused issue-tracker workflow |
| `write-a-prd` | both | 1 / 5 | **56** | false | Overlaps `create-spec` |
| `to-prd` | both | 0 / 0 | **42** | false | Unused; overlaps `create-spec` |
| `to-spec` | both | 1 / 1 | 41 *(0 auto)* | **true** | Overlaps `create-spec` |
| `grill-with-docs` | both | 0 / 0 | 32 *(0 auto)* | **true** | Unused variant of `grill-me` / `grilling` |

---

### 1D. Keep As-Is (15 skills: 13 auto = 805 tok, 2 `dmi=true` = 0 tok)

| Skill | Where | Source | Inv / Reads | Index Tok | Current DMI | Why Keep |
| --- | --- | --- | ---: | ---: | :---: | --- |
| `herdr` | both | local | 9 / 120 | 67 | false | Core CLI/pane workflow |
| `composto` | both | local | 6 / 95 | 104 | false | Active JS/TS investigation tool |
| `swiftui-pro` | both | local | 3 / 29 | 45 | false | Active SwiftUI review tool |
| `react-doctor` | both | local | 3 / 45 | 38 | false | Active React diagnostics tool |
| `voice` | both | `Shared-Work` | 2 / 0 | 95 | false | Dictation interpretation mode |
| `agentation` | both | local | 2 / 0 | 19 | false | Low-cost Next.js feedback toolbar |
| `rex` | both | `~/.claude/skills/rex` | 1 / 0 | 36 | false | Rex CLI session control |
| `semantic-scholar` | claude-only | `Shared-Work` | 1 / 0 | 86 | false | Paper search tool |
| `connected-papers` | claude-only | `Shared-Work` | 0 / 0 | 78 | false | Paper graph pair with `semantic-scholar` |
| `write-pr-description` | both | `Shared-Work` | 1 / 11 | 75 | false | Keep until `janniks-ai/skills-wip/write-pr-description` promotes |
| `codebase-design` | both | local | 1 / 3 | 72 | false | Shared deep-module vocabulary used by `create-spec` / `improve-codebase-architecture` |
| `grilling` | both | local | 0 / 1 | 41 | false | Active design stress-testing skill |
| `youtube-transcript` | both | `janniks-ai/skills-wip` | 0 / 0 | 49 | false | Own WIP skill (consider `dmi=true` until promoted) |
| `writing-great-skills` | both | local | 1 / 0 | 34 *(0 auto)* | **true** | Slash-only skill authoring guide |
| `grill-me` | both | local | 0 / 4 | 16 *(0 auto)* | **true** | Slash-only grilling companion |

---

## Part 2: Auto vs. Human-Only Split for All 46 `janniks-ai/skills/`

**Guiding rule:**
- **Auto** (model-invocable): high-frequency behaviors & safety guardrails you naturally request in plain prose ("debug this", "commit my changes", "dry run", "keep it simple", "catch me up").
- **Human-only** (`disable-model-invocation: true`, **0 index tokens** in Claude Code): heavy/ceremonial multi-step workflows, scaffolding commands, and explicit-mode steering skills where typing `/skill-name` is cleaner than paying permanent per-turn index tax.

### Token Summary (`janniks-ai/skills/`, 46 skills)

| State | Auto Skills | Human-Only Skills | Claude Code Index Tokens |
| --- | ---: | ---: | ---: |
| **Before** (current frontmatter) | 41 | 5 | **2,262 tok** *(2,427 if all 46 auto)* |
| **After** (proposed split) | 16 | 30 | **915 tok** |
| **Savings** | **-25** | **+25** | **-1,347 tok (-59.5%)** |

---

### Keep Auto — Model-Invocable (16 skills, 915 tok)

| Skill | Index Tok | Installed | Why Auto |
| --- | ---: | :---: | --- |
| `code-review` | 107 | both *(re-point)* | #1 most used; prose trigger ("review this branch/PR") |
| `session-recall` | 75 | both | Prose trigger ("catch me up", "where did we leave off") |
| `prepare-commit` | 66 | both | Hardware-key workflow ("stage for me", "prep a commit") |
| `explore-first` | 63 | both | Prose trigger ("explore first", "understand before changing") |
| `debug` | 57 | both | Prose trigger ("debug this", "still broken", error logs) |
| `summary` | 55 | both | Prose trigger ("tldr", "status", "exec summary") |
| `commit` | 54 | both | Prose trigger ("commit only what I changed") |
| `dry-run` | 53 | both | Safety guardrail ("dry run", "read only", "no changes yet") |
| `handoff` | 53 | both | Prose trigger ("write a handoff", "let another session pick up") |
| `conventions` | 50 | both | Prose trigger ("follow conventions", "match our patterns") |
| `diff-first` | 49 | both | Safety guardrail ("diff first", "show diff before editing") |
| `worktree` | 49 | both | Prose trigger ("use a worktree", "branch in a worktree") |
| `deep` | 48 | both | Prose trigger ("go deep", "deep dive", "be thorough") |
| `simple` | 47 | both | Prose trigger ("keep it simple", "decomplect") |
| `surgical` | 46 | both | Prose trigger ("surgical change", "minimal diff") |
| `tests` | 43 | both | Prose trigger ("add tests", "write a regression test") |

---

### Set Human-Only — `disable-model-invocation: true` (30 skills, 0 tok in CC index)

#### Already `disable-model-invocation: true` (5 skills — no change needed)

| Skill | Saved Tok | Installed |
| --- | ---: | :---: |
| `find-conventions` | 34 | both |
| `human-review` | 37 | claude-only *(re-point)* |
| `implement` | 14 | both *(re-point)* |
| `improve-codebase-architecture` | 40 | both *(re-point)* |
| `tdd` | 40 | both |

#### Flip to `disable-model-invocation: true` — Ceremonial / Multi-Step Workflows (7 skills, 448 tok saved)

| Skill | Saved Tok | Installed | Rationale |
| --- | ---: | :---: | --- |
| `package-stack` | 93 | none | Explicit project setup/migration command |
| `chat-md` | 79 | none | Whole-session `chat.md` + `mdtation` workflow mode |
| `refine-spec` | 65 | claude-only *(re-point)* | Explicit spec-deepening pass (matches `implement`) |
| `labs` | 56 | both | Explicit opt-in dev tweak panel / labs view |
| `primitives-map` | 55 | both | Explicit visual architecture mapping pass |
| `prototype` | 53 | both | Explicit multi-variant design study |
| `create-spec` | 47 | both *(re-point)* | Multi-phase interview + spec ritual (matches `implement`) |

#### Flip to `disable-model-invocation: true` — Explicit Steering Modes & Niche Utilities (18 skills, 899 tok saved)

| Skill | Saved Tok | Installed | Rationale |
| --- | ---: | :---: | --- |
| `session-find` | 64 | both | Narrow utility (avoids overlap with auto `session-recall`) |
| `notes` | 58 | both | Explicit repo markdown persistence |
| `economical` | 57 | both | Explicit budget/model-tier steering mode |
| `prior-art` | 55 | both | Explicit reference-study pass |
| `diffuse` | 54 | both | Explicit feedback-to-rules ritual |
| `tick` | 53 | both | Side-effectful timer/cron scheduling — should be explicit |
| `unsure` | 52 | both | Explicit `unsure.md` tracking document |
| `ste` | 51 | both | Explicit ASD-STE100 writing mode |
| `options-first` | 48 | both | Explicit decision-matrix mode |
| `bayesian` | 47 | both | Niche prior/posterior estimation ritual |
| `first-principles` | 47 | both | Explicit reset/rethink mode |
| `orchestrate` | 47 | both | Explicit delegation/coordinator mode |
| `proactive` | 47 | both | Explicit autonomous keep-going mode |
| `idiomatic` | 46 | both | Explicit style steering (overlaps auto `conventions`) |
| `code-graph` | 45 | both | Niche AST/module graph analysis |
| `academic` | 44 | both | Niche empirical/academic rigor mode |
| `use-existing` | 44 | both | Explicit reuse-first steering |
| `wall-clock` | 40 | both | Explicit elapsed-time optimization mode |

---

## Execution Checklist (Pending Your Approval)

1. **Delete broken symlink:** `rm ~/.claude/skills/ubiquitous-language`.
2. **Disable unused & superseded local skills (25 skills):** move the 10 high-cost unused third-party + 5 superseded + 10 PRD/issue/grill sprawl skills out of `~/.agents/skills/` into `~/.agents/skills/.disabled/` and remove their `~/.claude/skills/` symlinks.
3. **Re-point 6 `Shared-Work` symlinks** (`code-review`, `create-spec`, `refine-spec`, `human-review`, `implement`, `improve-codebase-architecture`) in both `~/.agents/skills/` and `~/.claude/skills/` to `janniks-ai/skills/<name>`.
4. **Add `disable-model-invocation: true`** to the 25 newly human-only `janniks-ai/skills/<name>/SKILL.md` files and update `invocation: human-only` in `research/skills-manifest.yaml`.
5. **Optional:** symlink `chat-md` and `package-stack` from `janniks-ai/skills/` once they have `disable-model-invocation: true` (0 index tokens).
