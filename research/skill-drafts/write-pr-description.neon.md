---
name: write-pr-description
status: wip
description: Write or update a short, human pull request description, changeset, or release note from the current diff. Use this when the user asks for a PR description, PR text, changeset text, or release notes.
---

# Write PR Description

A pull request description should be short, human, and grounded in the current diff. Lead with a few bullets on what changed, and use section headings only when there are multiple distinct sections (never H1, and never a URL to the PR itself as a title). Focus on the code change and ignore meta files. Inline what the reviewer needs instead of referring to uncommitted files.

Leave out testing sections, test counts, and lists of what was not done. When you include a code example, show the code without explainer prose.

Never add co-author lines, session links, generated-by footers, or mentions of the agent. Leave out thanks lines and committer handles in release notes and changelogs.

When a description already exists, match the repository's style and rewrite it to fit the current diff. For a changeset, write one short sentence on what changed for users, without a trailing qualifier clause.
