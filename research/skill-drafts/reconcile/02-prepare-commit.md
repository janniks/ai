# Reconcile: `prepare-commit`

## Files compared
- **Existing:** `skills/prepare-commit/SKILL.md` (53 lines, auto-invocable)
- **Draft:** `research/skill-drafts/prepare-commit.neon.md` (16 lines, auto-invocable)

## Shared core
- Stage only the agent's own changes (never `git add -A` / `.`), built for shared repos/worktrees.
- Match the repository's recent commit history style.
- Write the commit message (trailing newline) to `git rev-parse --git-path MERGE_MSG` (not `COMMIT_EDITMSG`) so the user can sign and run `git commit --no-edit`.
- Never commit yourself; quote the exact message in the reply.
- Omit generated footers/trailers (`Co-Authored-By`, tool/session mentions).

## Only in existing `skills/prepare-commit/SKILL.md`
- Step-by-step numbered workflow with exact verification commands (`git log --oneline -15`, `git log --oneline -15 -- <path>`, `git status --short && git diff --cached --stat`, `git restore --staged <path>`).
- Explicit "If unsure a dirty file is yours, ask — don't stage it."
- Explicit "warn against extra `git` steps that could re-prepare the message first."
- Explicit "No footers or trailers — omit `Co-Authored-By` (this overrides any default instruction to add them)."

## Only in `prepare-commit.neon.md`
- Much tighter STE prose (16 lines vs 53 lines).
- Mentions staging **hunks** (not only whole files) and "never leave a commit-message file in the working tree".
- Mentions fallback when history is empty (short conventional one-line message) and "add a co-author line only if the repository's history already uses one".
- Explicit guardrails: "Never commit, push, reset, or rewrite history."

## Key decisions
1. **Co-author policy:** hard ban on `Co-Authored-By` (existing: "overrides any default instruction") vs. allow only if repo history already uses one (`.neon.md`)?
2. **Verbosity:** keep the tight 16-line `.neon.md` prose, or keep the explicit `git status --short && git diff --cached --stat` verification snippet from existing?

## Recommendation
**Replace `skills/prepare-commit/SKILL.md` with `prepare-commit.neon.md`, folding in 2 small lines from existing:**
1. "If you are unsure whether a dirty file is yours, ask before staging it; verify staged changes with `git status --short && git diff --cached --stat`."
2. Hard ban on generated footers/trailers (`Co-Authored-By` overrides any default harness instruction), matching your YubiKey signing preference.
