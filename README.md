# janniks-ai

Install the whole collection:

```bash
npx skills add janniks/ai
```

Or a single skill:

```bash
npx skills add janniks/ai/debug
npx skills add janniks/ai/tests
```

Docs: [`docs/`](./docs) (Fumadocs).

## Skills (`skills/`)

- **Workflows:** `commit`, `debug`, `diffuse`, `handoff`, `notes`, `orchestrate`, `prepare-commit`, `session-find`, `session-recall`, `summary`, `tests`, `tick`, `voice`, `worktree`
- **Exploration & thinking:** `bayesian`, `code-graph`, `connected-papers`, `deep`, `explore-first`, `first-principles`, `primitives-map`, `prior-art`, `semantic-scholar`
- **Scope & execution:** `diff-first`, `dry-run`, `economical`, `options-first`, `proactive`, `simple`, `surgical`, `unsure`, `wall-clock`
- **Codebase & style:** `academic`, `conventions`, `find-conventions`, `idiomatic`, `ste`, `use-existing`
- **Prototyping & labs:** `labs`, `prototype`
- **Specs & architecture:** `chat-md`, `code-review`, `create-spec`, `human-review`, `implement`, `improve-codebase-architecture`, `package-stack`, `refine-spec`, `tdd`

## Work in progress & rules

- **`skills-wip/`** — opt-in WIP skills (`ascii`, `creative`, `docs-sync`, `for-now`, `naming`, `reduce`, `secret-scan`, `sign-later`, `step-by-step`, `write-pr-description`, `youtube-transcript`).
- **`rules/`** — always-on `AGENTS.md` rule snippets (`git-key`).
- **`research/skills-manifest.yaml`** — curation metadata (status, clusters, invocation mode, and archived originals).

## Companion skills

We use these from [mattpocock/skills](https://github.com/mattpocock/skills) as-is rather than maintaining copies:

```bash
npx skills add mattpocock/skills/research
```

Also kept locally: `swiftui-pro` (Paul Hudson, MIT), `react-doctor` (`npx -y react-doctor@latest`).

## License

MIT.

Adapted from [mattpocock/skills](https://github.com/mattpocock/skills): `create-spec`, `refine-spec`, `code-review`, `implement`, `tdd`, `improve-codebase-architecture`.
