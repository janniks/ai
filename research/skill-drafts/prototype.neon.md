---
name: prototype
description: Build named, switchable variants and dev-only labs to explore and tune options without losing the current version. Use this when the user asks for prototypes, labs, variants, alternatives, inline pickers, or studies.
---

# Prototype

Treat prototypes and labs as a permanent dev-only part of the project. Keep the current version as the baseline and add variants beside it. Remove a lab or variant only when the user asks to scrap it, after committing it to history. Keep all labs and pickers out of production builds.

Reuse the real components through parameters and dials instead of duplicating component code. Give every variant a stable number and a short, visible, copyable name. Never renumber existing variants.

Match the surface to the request. For an inline or component prototype, place a small named picker inside the real page. For a page or labs, build a dedicated labs view. For studies, build whole-page variants so individual components can be pulled back into the main page.

For broader creative range, fan out variants to separate helpers with different seeds and contexts. Avoid using the most expensive helper unless asked.

## Web labs

Organize labs into tabs or separate pages by component, component group, or page. Avoid one long scrolling page that mixes every topic.

Give each topic a live tuning panel with dials and a grid of ready variants. Show live previews in both light and dark themes. Seed the first grid with the current look and familiar reference presets before random picks.

Include star, downvote, and copy actions on every variant. Clicking a variant should load its values into the tuning panel. Reshuffle should draw new picks near starred variants and away from downvoted ones. Reset should restore the current default and clear applied overrides.

Include an apply action that updates the running app immediately without a reload. Store lab state in browser local storage, keyed by component. Log verdicts and the best pick per component to a repository file so the agent can read them directly.
