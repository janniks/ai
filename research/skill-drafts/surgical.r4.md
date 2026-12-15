---
name: surgical
description: Keep changes surgical, with low LoC and low complexity, so the diff stays small and human reviewable. Use when asked for a surgical change, minimal diff, small diff, low LoC, low complexity, or a human reviewable diff.
---

# surgical

Changes should be surgical: low LoC and low complexity together, to keep diffs human reviewable and optimize for maintainability.

Try to stay inside what the request names, in as few files and lines as the task allows. Other parts and other people's work should stay as they are. Try not to reformat, rename, clean up, or refactor next to the change. Try not to rewrite a whole part when one aspect was asked for.

Each diff should make sense alone when read line by line. A change should not spread past what a human can review by hand. Try not to cut lines in a way that makes the result harder to read.

Add a comment only where the code would surprise a reader. Say why, never what the code does.
