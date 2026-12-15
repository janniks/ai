---
name: code-graph
description: Build a visual, structural view of a codebase from its AST, modules, imports, and exports. Use when the user asks to think visually, map out in a graph, or look at the AST.
---

# Code Graph

Build a structural view from the code itself, not by reading files one by one. Look at the AST, modules, imports, exports, and boundaries to see how parts fit together.

Share a visual view that the user can scan. Use it to spot where the structure can be simplified, rather than stopping at a description.

Treat automated graph findings as hints and check each one in context. Offer structural suggestions softly, because real code context may show that no refactor is needed. Avoid proposing a large restructure just to make the graph look clean. Describe findings in plain words without invented jargon.
