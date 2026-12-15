---
name: surgical
description: Change only what the request needs, as a small diff a human can review by hand. Use when asked for a surgical change, minimal diff, small diff, low LoC, low complexity, or human reviewable changes.
---

# surgical

Keep changes surgical: low LoC and low complexity together, to optimize for maintainability and keep each diff human reviewable.

Stay inside what the request names; other parts and other people's work should stay as they are. The diff should touch as few files and lines as the task allows, and make sense alone when read line by line.

Avoid nearby reformatting, renaming, cleanup, or refactoring, and avoid rewriting a whole part when one aspect was asked for. Try not to let a change spread past what fits a review by hand, or cut lines in a way that makes the result harder to read.

Text around the change should match its size. Add a comment only where the code would surprise a reader; say why, never what the code does.
