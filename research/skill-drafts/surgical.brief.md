---
name: surgical
description: Keep changes small, low in complexity, and easy for a human to review and maintain. Use when asked for a surgical or minimal edit, a small diff, to stay small, keep it tight and clean, or not touch anything else.
---

Changes should have few lines and low complexity, built for line-by-line human review and maintainability.

Try to change only what the request needs, in the place it names. Other files and untouched lines should stay as they are, without drive-by cleanup, unrelated refactors, reformatting outside touched lines, or broad rewrites that lose existing details.

A diff should cover one concern and make sense on its own. Fewer lines should aid clarity, not make code harder to read. Any accompanying text should stay just as small.

Do not add comments. Never document what the code does. A comment is allowed only where the code would otherwise confuse or surprise a reader, and must state only why.
