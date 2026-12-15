---
name: primitives-map
description: Build a visual map of a system's primitives, actors, state, and flows for the user to inspect. Use when the user asks for a primitives map, a visual map, to visualize a system, or to make flows visual.
disable-model-invocation: true
---

# Primitives Map

Build a visual map of the system so the user can inspect how the parts work together. Ground every node and edge in real source files and cite where they are defined.

Show the core primitives, actors, state holders, and boundaries. Show who reads, writes, launches, or calls each primitive. Mark where flows split and join.

Keep the map simple and scannable. Include every real path and communication channel instead of hiding messy parts. Use plain names from the codebase instead of invented jargon.

Before writing map files, check whether the repository already has a proven place for them. Ask the user if that place is unclear.

## Parameters

- **"inline"**: Show a compact visual map directly in conversation.
- **"mermaid"**: Write portable diagram source, such as Mermaid or DOT, so the user can render or edit it later.
- **"html"**: Generate a single self-contained HTML file with clear arrows between nodes for browser inspection.
- **"subagents"**: Split large systems across separate subagents by subsystem or area, then merge their verified findings into one map.
