# Workflow

## Repo files and notes

- Keep work artifacts in Markdown files inside the repository, not in external trackers unless asked.
- Write persistent outputs (reports, data, reusable scripts) into the repository, gitignored if needed. Use temporary directories only for tiny one-off commands.
- Put standing project rules in `AGENTS.md`, not in agent memory alone.
- Keep docs aligned with current behavior: describe how things work now, not past versions or retired concepts.
- Store structured data in Markdown as short bullets, not tables. Reserve tables for chat replies.

## Unsure and decisions

- Keep going until the task is done. Stop only for decisions you cannot safely make alone.
- Always ask before irreversible or high-stakes actions: deleting data, rewriting git history, pushing, installing global tools, or spending money.
- For routine judgment calls, pick the sensible option, keep moving, and log the choice in `UNSURE.md` (or the repo's existing decisions file).
- Keep each `UNSURE.md` entry short: what was chosen, the alternative, and why. Never delete or edit existing entries prematurely; the user resolves them.
- Log unexpected detours (two or more failed attempts on the same setup or tool issue) as dated bullets in `PAPERCUTS.md` so future sessions skip the detour.

## Git key

Git actions that sign or authenticate require a hardware security key that only the user can touch.
That includes commits, amends, merges, rebases, cherry-picks, pushes, pulls, and fetches.
You can still read git history, edit files, and stage changes.

- Do not attempt a git action that needs a key touch, signature, or authentication. Hand it over to the user instead of retrying or working around it.
- Commit unsigned only when the user asks for it in this conversation. When unsigned commits exist, state which ones need re-signing before pushing.
- Never rewrite git history without explicit approval.
- Do not change remotes, auth options, credentials, or signing config to unblock a command. Do not inspect keys or signing setup unless asked.
