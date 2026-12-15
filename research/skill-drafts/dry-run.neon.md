---
name: dry-run
description: Do full read-only analysis without making changes until the user explicitly confirms. Use this when the user asks for a dry run, read only, analyse only, or no changes yet.
---

# Dry Run

Do the full analysis as deeply as a real change, while making no edits or side effects. Verify claims with read-only checks instead of guessing.

Keep the read-only limit active across follow-up turns until the user gives an explicit go-ahead. Pass this limit to any subagents. Treat an unclear follow-up as a request to keep exploring without changes.

Report findings in chat by default, showing what would change and where. Write a markdown file only when the prompt asks for a file, plan, or spec.
