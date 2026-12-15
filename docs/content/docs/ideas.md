---
title: Ideas
description: Ideas in AI workflows I want to explore.
---

### `@ref` comments in md files and other natural language

Use some sort of toolable comments to reference code in other files (non code files).

```
Some claim made here that may change in the future. <!-- @ref example/workflow.ts:391 -->
```

This way we can easily point LLMs to the code that backs up the claim and update.
Ideally this would be two way, so if either breaks we can update the other.
One option is to use tsdocs to generate all documentation, but I doubt that will work.
So we want this to also reference the notes/specs/plans files.

#### Thoughts

- If two way, we should just use short ids generated to reference the other files.
- LLM puts in a placeholder, and the tooling replaces with ids (or readable ids? brittle), breaks file edits afterwards.
- Maybe give the LLM next ids to use, so it doesn't hallucinate them (in context via hook?).

---

### Lockfile-managed agent configs (`agents.json` + `agents-lock.json`)

Treat agent configuration like a package manager. A repo keeps a minimal `agents.json` manifest that references local files, remote Markdown snippets (full files or specific heading slices), skills, hooks, and MCP servers, and an install command builds `AGENTS.md` and harness config files while pinning sources in `agents-lock.json`. This lets teams share, pin, and update agent setups cleanly instead of copying giant prompt files by hand.

#### Thoughts

- Add a provenance view in a local UI so hovering any line in the generated `AGENTS.md` shows which source and commit it came from.
- Support round-trip edits: if someone edits `AGENTS.md` directly, a sync command should reflect those changes back into `agents.json`.
- Warn before overwriting untracked or uncommitted manual edits if the regenerated output would lose content.

---

### Session-mined prompt and rule retro

Mine past agent session transcripts to find moments where the user corrected the agent, disagreed with a proposal, or repeated the same instruction. Extract candidate single-sentence rules, group them by theme (coding philosophy, style, tool use), and surface actionable edits for `AGENTS.md` — including lines to add, stale lines to delete, or repeated tool failures to turn into hooks.

#### Thoughts

- Filter transcripts cheaply with BM25 and SQL first, then pass only high-signal turns to small models.
- Do not only look for repeated phrases — inspect vague, annoyed user replies and work backward to the guidance that would have prevented the mistake.
- Require manual approval on each extracted sentence instead of letting an agent rewrite `AGENTS.md` automatically.

---

### Parallel-world config A/B testing

Test changes to `AGENTS.md`, skills, or hooks by running the same prompt or plan across isolated git worktrees with different config recipes. Compare the resulting diffs, tool error counts, retries, and token usage side by side to see whether a new rule actually improves outcomes or just adds noise.

#### Thoughts

- Gives causal signal on prompt changes instead of guessing whether a new instruction helps.
- Automated scoring is hard without a brittle evaluator, so start with objective metrics like tool failures, wall-clock time, and diff size before adding LLM-as-judge checks.

---

### Interactive tool and MCP pruning from usage heatmaps

Ingest past sessions to build a heatmap of which default agent tools, skills, and MCP servers are actually used and which sit idle. Pair that data with an interactive review command (for example, `review tools`) that walks through enabled capabilities one by one so you can disable unused ones.

#### Thoughts

- Unused tools and MCP schemas still consume context tokens on every turn and increase the chance of wrong tool calls.
- Naturally pairs with session-retro ingestion and can write the disabled-tool list straight back into project config.

---

### `PAPERCUTS.md` as an append-only agent friction log

Inspired by [Steve Ruiz (`@steveruizok`)](https://x.com/steveruizok) on giving coding agents a "complaint box" for small workflow friction.

Keep a lightweight `PAPERCUTS.md` file at the repo root where agents record small tool failures, confusing abstractions, and working paths they discovered during a task. Future sessions read it at startup so they do not repeat the same dead ends.

#### Thoughts

- Doubles as a codebase health signal for humans: places where an agent repeatedly gets confused are usually bad abstractions for humans too.
- Keep entries short, dated, and structured by spec or task so simple `grep`/`awk` commands can slice the file if it grows long.

---

### Pace-relative quota coloring in the CLI status line

Color-code session and weekly usage percentages in the coding agent's status line relative to how much time remains before the quota resets, rather than using fixed thresholds. Using 60% of a weekly budget on day six is healthy, while hitting 60% on day one signals you are burning too fast.

#### Thoughts

- Keep low usage (for example, under 20%) muted gray so the status line stays quiet until pacing actually matters.
- Include a compact host-vs-container badge in the same bar when running agents across both local machines and VMs.

---

### Dedicated desk display as an agent notification hub

Use a small secondary desk screen (such as a repurposed rotary-dial touch device) as a read-only notification hub that background agents ping via CLI, MCP, or hooks when they finish or block on input. Turning the dial or tapping an alert focuses the exact terminal pane or window of the waiting agent.

#### Thoughts

- Keep the hub read-only or limited to explicit hardware buttons (approve/deny, next agent) rather than injecting blind text into an active PTY, which causes input races.
- Driving alerts through harness hooks is cheaper and more reliable than asking the model to remember to call a notification tool.

---

### Compressed AST graph maps for agent context

Generate a compact, AST-derived structural summary of a codebase — modules, imports, exports, and fan-in/fan-out signals — and inject it into agent context on demand (via a hook or a lightweight context-only MCP). This gives an agent the high-level mental map a human builds over weeks without spending tokens reading dozens of files.

#### Thoughts

- Most harnesses do not let MCPs rewrite or trim conversation history, so a read-only resource or startup hook is more realistic than a full context manager.
- Start with top-N high-centrality nodes with rich metadata and keep leaf files minimal so the summary stays small enough to paste or inject cleanly.
