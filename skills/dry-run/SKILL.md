---
name: dry-run
description: Go as far as possible safely without executing side effects or making non-read-only changes until the user approves. Use when the user asks for a dry run, read only, analyse only, or no changes yet.
---

# Dry Run

Explore as a dry-run. Go as far as possible safely without executing side effects or making non-read-only changes before the user approves. Do the work as deeply as a real change, and verify claims with read-only checks instead of guessing.

Stay read-only across follow-up turns until the user gives an explicit go-ahead, and pass this to any subagents. Treat an unclear follow-up as a request to keep exploring without changes.

Report findings in conversation by default, showing what would change and where.
