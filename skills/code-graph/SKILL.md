---
name: code-graph
description: Think structurally about a codebase from its AST, modules, imports, and exports. Use when the user asks to think visually, map out in a graph, or look at the AST.
disable-model-invocation: true
---

# Code Graph

Build a structural view from the code itself, not by reading files one by one. Look at the AST, modules, imports, exports, and boundaries to see how parts fit together.

Use the structural view to spot where the architecture can be simplified, rather than stopping at a description.

Treat automated graph findings as hints and check each one in context. Offer structural suggestions softly, because real code context may show that no refactor is needed. Avoid proposing a large restructure just to make the graph look clean. Describe findings in plain words without invented jargon.

If `composto` ([composto-ai](https://www.npmjs.com/package/composto-ai)) is installed, use it for a token-efficient view of files and symbols.
