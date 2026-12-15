---
name: labs
description: Build dev-only inline pickers, tweak panels, and dedicated labs views with grouped controls, presets, voting, and remixing. Use when the user asks for labs, tweaks, knobs, dials, inline pickers, or a tuning panel.
disable-model-invocation: true
---

# Labs

Treat labs as a permanent dev-only part of the project. Before creating new routes or files, check whether the repository already has a proven place and layout for labs. Ask the user if that place is unclear.

Keep the current version as the baseline default and add new variants beside it. Remove a lab or variant only when the user asks to scrap it, after committing it to history.

Reuse the real components and style tokens through live knobs and variant picks instead of duplicating component code. An untouched lab should leave the app unchanged.

## Grouped tweaks and presets

Organize controls into clear clusters by component, surface, or concern. Each cluster should hold its own named variants and typed knobs such as ranges, choices, and toggles.

Give every variant a stable, visible, copyable name. Pair each control cluster with live previews, in light and dark themes when applicable. Seed the first grid with the current default and familiar reference presets before random picks.

Clicking a preview should apply that variant or load its values into the cluster's controls. Changes should update the running app immediately without a reload.

## Actions and remixing

Support resetting a single knob, one cluster, or all clusters with confirmation. Resetting should restore shipped defaults and clear applied overrides while keeping votes.

Provide star and thumbs-down actions on every variant. Clicking an active vote again should clear it. Dim downvoted variants and offer filters for all, starred, and unrated items.

Provide a random remix or reshuffle action that samples valid values inside each knob's range. When stars or downvotes exist, draw new picks near starred values and away from downvoted ones. Keep non-visual behavior knobs out of visual randomization.

Provide copy, paste, and share actions for single variants, clusters, and full settings. Export only values that differ from defaults, plus starred picks, using the code's actual keys as pasteable text or JSON. Support loading shared configs back via paste, URL parameters, or launch arguments where the platform allows.

## Persistence and dev boundary

Store active picks, knob values, and votes locally, keyed by cluster or component. Guard all storage reads and writes so restricted environments never break.

Where a dev server runs, log votes and each cluster's best pick to a repository file. An agent can then read outcomes directly.

Keep all lab views, pickers, tweak panels, and dev endpoints out of production builds. Production code should read shipped defaults directly.

## Parameters

- **"inline"**: Keep controls inside or floating over the real app. Use a compact named picker at the component, or a floating tweak panel that shows clusters for the current screen first without resizing content.
- **"page"** or **"labs"**: Build a dedicated dev-only labs view split into tabs, a sidebar, or separate pages by component or surface. Avoid one long scrolling page that mixes unrelated clusters.
- **"subagents"**: Fan out variant ideas to separate subagents with different seeds and directions for wider creative range. Avoid the most expensive model unless asked.

See the bundled `examples/` folder for reference TSX and SwiftUI implementations.
