---
name: prototype
description: Build named, switchable variants and whole-page studies to explore design options without losing the current version. Use this when the user asks for prototypes, variants, alternatives, or studies.
disable-model-invocation: true
---

# Prototype

Treat prototypes as a dev-only part of the project. Keep the current version as the baseline and add variants beside it. Remove a prototype or variant only when the user asks to scrap it, after committing it to history. Keep all prototypes and pickers out of production builds.

Reuse the real components through parameters instead of duplicating component code. Give every variant a stable number and a short, visible, copyable name. Never renumber existing variants.

Match the surface to the request. For an inline or component prototype, place a small named picker inside the real page. For studies, build whole-page variants so individual components can be pulled back into the main page.

For broader creative range, fan out variants to separate subagents with different seeds and contexts. Avoid using the most expensive model unless asked.

See the bundled `examples/` folder for reference picker implementations.
