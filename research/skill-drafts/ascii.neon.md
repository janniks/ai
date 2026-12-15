---
name: ascii
status: wip
description: Show progress, data, structure, or flow as a crisp text chart or diagram. Use when the user asks for an ascii chart, a terminal graph, a small diagram, or to make it visual.
---

# ASCII

Draw a crisp text chart or diagram in a fenced code block in conversation (or directly in terminal output). Check the user's terminal width when available (e.g., `tput cols` or `$COLUMNS`) and size the chart big enough to read clearly without wrapping.

Codify data-driven charts and plots with a small script instead of hand-drawing bars or curves, so scales, spacing, and alignment stay exact. On progress charts, mark the goal and the current best clearly.

Use clean UTF-8 box-drawing lines, block elements, braille dots, and simple arrows with aligned columns. Add tasteful ANSI color when rendering directly to a terminal; keep fenced code output clean and readable in conversation. Avoid drawing boxes around plain lists when nothing connects them.
