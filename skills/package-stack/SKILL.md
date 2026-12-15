---
title: package-stack
name: package-stack
description: Set up or align a package.json project on our default stack — VoidZero tooling (vite, tsdown, oxlint, oxfmt), changesets versioning, and GitHub Actions CI, plus OIDC npm publishing when the package ships to npm. Use when starting a JS/TS package or app, adding a build/lint/release flow, or asked to "use the tsdown/vite stack" or "set up changesets".
disable-model-invocation: true
---

# Package Stack

One stack for every project with a `package.json`, published or not. Keep it simple, pure, and surgical: add only the pieces the project needs.

- Reference implementation: [janniks/mdtation `.github/`](https://github.com/janniks/mdtation/tree/main/.github) (`RELEASE.md` + workflows). Read it first and mirror it, don't reinvent.
- Release flow inspired by [stx-labs/stacks.js](https://github.com/stx-labs/stacks.js).

## Tooling (VoidZero first)

- **Build:** `tsdown` for libraries/CLIs; `vite` for apps and dev servers.
- **Lint/format:** `oxlint` + `oxfmt` — never eslint/prettier unless the project already depends on them.
- **Test:** keep the project's runner; for new projects prefer the VoidZero option (`vitest`) unless node's test runner is simpler for the job.
- **Scripts:** `build`, `dev`, `typecheck`, `lint`, `fmt`, `fmt:check`, `test` — same names everywhere.
- Pin exact versions in `devDependencies`.

## Versioning — every project

- `@changesets/cli` even when nothing goes to npm: it still gives a version and a `CHANGELOG.md`. Local-only packages set `"private": true` and skip publishing.
- Below 1.0, every changeset is a `patch`.
- Dry-run the first changeset locally (`changeset status`, `changeset version` on a throwaway branch) and show the user the real output before trusting it.

## CI — every project on GitHub

- `ci.yml` on PRs and `main`: `npm ci`, lint, fmt check, typecheck, test, build.

## Publishing — npm packages only

- `version.yml` opens/refreshes the version PR; `publish.yml` publishes on that PR's merge or a manual run (plus manual PR canaries under a `pr` dist-tag).
- npm auth via OIDC trusted publishing with provenance — no `NPM_TOKEN`. Only the publish job gets `id-token: write`.
- Gate jobs on the repository owner, and pin actions to commit SHAs.
- `package.json` needs `repository`, `files`, `bin`/`exports`, `engines`, and `publishConfig.access: public` for scoped packages.
- Document the flow in `.github/RELEASE.md`, not the README.

## Gotchas

- The version PR fails until the repo allows it: Settings → Actions → "Allow GitHub Actions to create and approve pull requests".
- `node_modules` with native binaries (esbuild, oxlint, rolldown) breaks when a synced folder is installed on another OS. Reinstall per machine, and never trust a test run from a foreign `node_modules`.
