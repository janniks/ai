---
name: surgical
description: Keep each diff surgical with low LoC and low complexity so it stays human reviewable. Use this when the user asks for a surgical change, a minimal diff, or a small diff.
---

# Surgical

Each change should be surgical and human reviewable. Try to optimize for maintainability with low LoC and low complexity. Avoid cutting lines if that makes the code harder to read.

Each diff should make sense on its own to a human reviewing it by hand. Change only what the request needs. Try to touch few files and few lines. Leave nearby code as it is, without extra refactoring or reformatting. Prefer a small edit over a large rewrite.

Code should be self-documenting. Almost never comment on what the code does. Add a comment only when something is unexpected and a reader would ask why.
