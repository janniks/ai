---
name: prior-art
description: Study prior art and reference solutions before building so you do not reinvent the wheel. Use when taking inspiration from a reference, checking how others solved a problem, or looking for best practice.
disable-model-invocation: true
---

# Prior art

Before building, check how others already solved the problem so you do not reinvent the wheel. Use iterative refinement (berrypicking) across search passes. Think first about what to look for, search relevant sources (e.g., the web or local repositories), learn from the results, and search again for what you missed. Read the real source of each reference instead of relying on memory. When given several references, study all of them rather than a subset. Reference code is typically read-only, so do not run, install, or build it unless asked.

Focus on the reference's abstractions and interfaces, and learn from its mistakes. Challenge the reference's choices objectively, because our existing approach may already be better. Keep only what the use case needs, and aim for a version that is simpler and better than the reference.

Before saving references or notes, check whether the repository already has a proven place and style for them. For example, put read-only clones in a gitignored `references` folder. Put research notes in a `research` folder, and commit them if that fits the repo. Use a worktree when you want clean git tracking separate from main work. Ask the user if how to store them is unclear.
