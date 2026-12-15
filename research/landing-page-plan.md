# Landing page plan (docs/ home)

Date: 2026-12-15. Status: plan, nothing built.

Source note: dither-apps has no web code. The `land-*` and `labs-*` worktrees are SwiftUI labs slices, and all of them are merged into `dither-apps` main. The web version of the dither look is in `openindex/docs/lib/dither-canvas.tsx`, and the taste rules are in `openindex/notes/site-taste.md`. `dither-apps/AGENTS.md:20` points to that repo.

## Design synthesis

1. **Quiet type, two sentences.** The hero is one short heading and one sub line. Headings use `text-balance`. Each block has one sentence.
   - mdtation `site/app/home.tsx:47-51`; `.claude/worktrees/website-studies/.github/notes/taste.md:52-53`; `openindex/notes/site-taste.md:33`
2. **Soft fills instead of borders.** At rest, surfaces are the foreground colour at 2.5-4% alpha, with no hairline. Hover adds 2-3%.
   - mdtation `site/app/command.tsx:6`, `taste.md:18,57`; dither-apps `Sources/DitherUI/StoreFront.swift:549-580`
3. **No layout shift.** "Copied" crossfades in the same grid cell. Detail slots have a fixed height. The filter dims items and does not remove them.
   - mdtation `site/app/command.tsx:26-37`, `site/app/faq.tsx` (reserved answer column); dither-apps `Sources/DitherUI/ChipBar.swift:4-5`, `specs/labs-round-2-DRAFT.md:18`; `site-taste.md:53-54`
4. **Chips at rest, detail on demand.** Names show as plain mono chips. Hover, focus or tap fills one fixed slot with the detail.
   - mdtation friends tabs `site/app/study/closing/closing.tsx:705-750`; `taste.md:34`
5. **Rows and chips, no card grids.** The labs notes say cards "read like a dashboard", so rows are the default.
   - dither-apps `Sources/DitherUI/PluginLooks.swift:28-49` (from `dither-apps-wt/land-plugins2`); `site-taste.md` "Do not" list ("Icon-card grids")
   - This also replaces the `<Cards>` grid in `docs/content/docs/index.mdx` as the entry point.
6. **One accent, used small.** Use one hue, only on marks, focus and selection. Never add a second accent.
   - mdtation `site/app/globals.css:9-31` (one `--primary`); `site-taste.md:56-58`; dither-apps `Sources/DitherUI/Style.swift:73-74` (one state colour)
   - The janniks-ai accent is the amber of `docs/public/logo.png`. mdtation already uses an amber `--mark`, oklch(0.62 0.14 65).
7. **Dither is the only decoration.** Use real 1-bit dithering with an 8×8 Bayer matrix, drawn pixelated, small and with meaning. No gradients, shaders or full-page effects.
   - dither-apps `Sources/DitherUI/PluginArt.swift:40-65,204-208`, `specs/labs-round-2-DRAFT.md:15`; `openindex/docs/lib/dither-canvas.tsx:19-28,110-120`
8. **Motion has a job.** Use fades of 150-300ms and crossfades in place. Nothing animates on scroll. Reduced motion removes the transitions.
   - dither-apps `Style.swift:80-92` (0.2s quick, 0.35s settle, 0.15s fade under reduced motion); mdtation `taste.md:55`, `site/app/study/loop/stage.tsx:146,161`

## Information architecture

- One column: `max-w-[720px] px-5 sm:px-8`, left-aligned. Fumadocs `HomeLayout` keeps the nav (logo, search, theme, GitHub).
- Five blocks. The page is about 1.5 screens tall on desktop.

1. **Hero** (`pt-20 sm:pt-28`)
   - Mark at 40px (open call 1).
   - h1 (draft): "Small skills for coding agents"
   - Sub (draft): "Say surgical, dry run, or explore first, and your agent knows what to do. Each skill does one thing."
2. **Install bar** (`mt-8`, in the hero block)
   - One copy chip: `$ npx skills add janniks/ai`. A click copies it. "Copied" crossfades in place for 1.5s.
3. **Skill index** (`py-12 sm:py-16`)
   - Row: the h2 "Skills" on the left and a filter input on the right. The filter has a soft fill and no border, and it matches name and description. Non-matching chips go to 25% opacity, so nothing reflows.
   - Detail slot: fixed height (`h-40`), soft fill, radius 16. It is sticky under the nav (`top-16`) with an opaque page-colour backing, so it stays in view on mobile.
     - Line 1: the name (mono) and a "Read" link. The link goes to the docs page if one exists. If not, it goes to `SKILL.md` on GitHub.
     - Line 2: what the skill does (the first part of `description`).
     - Line 3: the "Use when ..." part, in quiet text with `line-clamp-2`. Leave the line out if the description has no such part (4 of 46 do not).
     - Line 4: a copy chip with `npx skills add janniks/ai/<name>`.
     - The default is the first skill of the first group. A change crossfades over 200ms.
   - Groups: 6 rows, `sm:grid-cols-[7rem_1fr]`. A lowercase label is on the left and the mono chips wrap on the right.
     - Labels, in README order: workflows, thinking, scope, style, labs, specs.
   - Chip: mouse hover or focus selects it, and a tap selects it on touch screens. The active chip gets the 10% fill and a 4px accent dot.
4. **Companions and rules** (`py-12`). Two lines:
   - "Works well with four skills from mattpocock/skills." Then 4 chips (grilling, grill-me, research, writing-great-skills). Each chip copies its own `npx skills add mattpocock/skills/<name>`.
   - "Always-on rules for AGENTS.md." Then a `git-key` chip that links to `rules/git-key.md`, and a link "AGENTS.md template" to `/agents` (the existing `app/[raw]` route).
5. **Footer** (`pt-12 pb-16`)
   - One row in mono, `text-xs`, quiet colour, `flex justify-between`.
   - Left: "janniks-ai MIT 2026". Right, lowercase: docs, course, github. No separators.

## Tokens

The base is the Fumadocs neutral tokens (`fumadocs-ui/css/neutral.css`), so `/`, `/docs`, search and the nav stay the same. Add one accent and fixed alpha steps.

**Colour, light**
- Page: `--color-fd-background`, hsl(0 0% 96%)
- Ink: `--color-fd-foreground`, hsl(0 0% 3.9%)
- Quiet text: `fd-foreground/65` (about 6:1). Do not use `fd-muted-foreground` for body text: hsl(0 0% 45.1%) on 96% is about 4.4:1, which is below AA.
- Fill at rest, hover, active: foreground at 4%, 7%, 10%
- Accent `--ai-accent`: oklch(0.72 0.15 62), the logo orange. Use it for marks, the focus ring and selection only. Never use it for text.
- Selection: the accent at 35%

**Colour, dark**
- Page: hsl(0 0% 7.04%). Ink: hsl(0 0% 92%).
- Quiet text: `fd-foreground/65` (about 7:1)
- Fill at rest, hover, active: foreground at 6%, 10%, 14%
- Accent: oklch(0.82 0.14 78), the logo yellow
- Dither mark: two tones, transparent and the accent, so one drawing works in both modes.

**Type**
- Sans: Inter, already loaded in `app/layout.tsx`. Mono: the system stack `ui-monospace, "SF Mono", Menlo, monospace`, with no web font.
- h1: 30px, 36px from `sm`. Weight 600, `leading-[1.1]`, `tracking-tight`, `text-balance`.
- Sub: 17px/1.55, quiet colour, `text-balance`, `max-w-[34rem]`.
- h2: 18px (`text-lg`), weight 600, `tracking-tight`.
- Detail text: 15px/1.6.
- Chips and group labels: 13px. Chips are mono.
- Footer: mono, 12px, quiet colour.

**Spacing and radius**
- Base step of 4px: 4, 8, 12, 16, 24, 32 (dither-apps `Style.swift:18-28`).
- Space between blocks: 48px, 64px from `sm` (mdtation `site/app/block.tsx:47`).
- Radius: chip 8, install chip 12, detail slot 16. Each nested shape is one step smaller (dither-apps `Style.swift:30-31`).

**Motion**
- Colour change: 150ms. Crossfade: 200-300ms ease-out. Copy feedback: 1500ms.
- `motion-reduce:transition-none` on all of them. No scroll reveals and no rAF loops.

**Restraint rules**
- A block has two elements at most.
- No hairlines at rest. The only outline is the focus ring: 2px accent, offset 2.
- No card grids, gradients, shaders, em dashes, or `·` and `|` separators in UI copy.
- No layout shift: fixed slots, crossfades in the same cell, dimming in place of removing.
- Counts and lists come from repo data. Copy has no hard-coded numbers.

## Implementation in docs/

- `package.json`: add `yaml`. `js-yaml` is only a transitive dependency through fumadocs-mdx.
- `lib/skills.ts` (new, server-only, about 35 LoC)
  - Read `../research/skills-manifest.yaml`, the `skills:` entries (name, cluster).
  - Parse the frontmatter of each `../skills/<name>/SKILL.md` with `yaml`, because one description is quoted (`implement`). Split `description` on ` Use when ` or ` Use this when ` into `what` and an optional `when`.
  - `href`: use `/docs/skills/<name>` if `source.getPage(['skills', name])` exists. If not, use `https://github.com/janniks/ai/tree/main/skills/<name>`.
  - Export `groups()`: an ordered `[{ label, skills }]` from a 6-entry map from cluster to label.
  - Use the same `process.cwd()` + `..` read as `components/skill-source.tsx:6`.
- `components/copy.tsx` (new, client, about 30 LoC): port mdtation `site/app/command.tsx`. Props: `text` and an optional `className`. Use it for the main install chip, the per-skill install chips and the companion chips.
- `components/skills.tsx` (new, client, about 80 LoC): the filter, the detail slot and the grouped chips. State: `active` and `query`. Chips are `<button>`s, and focus selects.
- `components/dither.tsx` (new, client, about 40 LoC, only if open call 1 is b): a static port of `openindex/docs/lib/dither-canvas.tsx`. 8×8 Bayer matrix, drawn once, `image-rendering: pixelated`, accent ink, no rAF.
- `app/(home)/page.tsx` (rewrite, about 60 LoC): a server component with `metadata`, the hero, `<Copy>`, `<Skills groups={groups()} />`, the companions and rules, and the footer.
- `app/global.css` (about 15 more LoC): `--ai-accent` under `:root` and `.dark`, `@theme inline { --color-ai: var(--ai-accent); }`, and `::selection`.
- `lib/layout.shared.tsx` (2 more lines): `githubUrl: 'https://github.com/janniks/ai'` and `links: [{ text: 'Docs', url: '/docs' }]`.
- No change: `app/(home)/layout.tsx`, `app/layout.tsx` and the docs routes.
- Verify:
  - `npm run build` lists `/` as static (○).
  - Playwright screenshots at 390px and 1280px wide, in light and dark.
  - Tab through all the chips, and check reduced motion.
- Option: put open calls 1 and 2 behind a dev-only `useDialKit('Home', …)`, as `app/course/components/CourseApp.tsx:37` does. Then the user can pick on the page.

## Open design calls

1. **Hero mark.** (a) The current `logo.png` (amber gradient smiley) at 40px. (b) The same smiley drawn as a 1-bit Bayer dither in the accent. Option b fits "no gradients, real dithering only", but it is new brand work, and the owner picks marks (`openindex/notes/apps-taste.md:158`).
2. **Theme default.** (a) Keep the Fumadocs system theme with the toggle. (b) Light by default (`RootProvider theme={{ defaultTheme: 'light' }}`), with the toggle kept. Both taste notes say light by default (`site-taste.md:56`). Option b also changes `/docs`.
3. **WIP skills.** (a) Show only the 46 shipped skills. (b) Add a dimmed `wip` group with the 11 `skills-wip/` entries. For b, first check that `npx skills add janniks/ai/<name>` finds them.
