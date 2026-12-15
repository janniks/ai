---
name: surgical
description: Keep changes surgical, with low LoC and low complexity, so diffs stay small and human reviewable. Use when asked for a surgical change, minimal diff, small diff, low LoC, low complexity, or human reviewable changes.
---

# surgical

Changes should be surgical, with low LoC and low complexity. They should optimize for maintainability and stay human reviewable. Each diff should make sense on its own when read line by line.

Try to touch only what the request asks for, in as few files and lines as the task allows. Surrounding code should stay as it is, without extra cleanup or rewrites. Low LoC should not make the code harder to read.

Code should be self-documenting. Almost never add comments saying what is happening. Only add a comment when something is unclear or unexpected and a reader would ask why it is being done.
