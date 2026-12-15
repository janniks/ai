---
name: surgical
description: Change only what the request needs so the diff stays small and human reviewable. Use when asked for a surgical change, minimal diff, small diff, low LoC, low complexity, or human reviewable work.
---

Changes should be surgical, with low LoC and low complexity together. They should optimize for maintainability and stay human reviewable. Each diff should make sense alone when read line by line.

Try to stay inside what the request names and keep the diff as small as the task allows, across few files and few lines. Other parts and other people's work should stay as they are. Try not to clean up, refactor, reformat, or rename next to the change, or rewrite a whole part when one aspect was asked for. A change should not spread past what fits a review by hand, and cutting lines should not make the code harder to read.

Notes and descriptions should be sized to the change.

Add a comment only where the code would surprise a reader. A comment says why, never what the code does.
