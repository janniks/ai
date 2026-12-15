---
name: tests
description: Write meaningful tests that catch real regressions without tautologies or filler. Use when asked to add tests, close coverage gaps, or write a regression test.
---

# Tests

Tests should be meaningful, able to fail, and focused on critical paths. Keep them few and match the place and style the repository already uses.

Avoid tautological tests that pass by construction. Avoid testing what a type or schema already guarantees.

Expected values should come from an independent source rather than current output. Existing fixtures should stay unchanged unless the user asks to re-record them.

Use line coverage to find untested scenarios. For an uncovered line, test the scenario it belongs to. Do not add weak tests just to raise coverage.
