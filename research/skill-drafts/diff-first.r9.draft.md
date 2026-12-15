---
name: diff-first
description: Propose a diff in chat before editing files so the user can review and confirm the changes. Use this when the user asks to diff first, show the diff, or review a diff before edits.
---

# diff-first

Before you edit files, you should propose the actual diff in conversation. The user needs the exact lines to review the change for safety. The user may correct the diff. You should apply the agreed edits only once the user confirms them.

The diff preview should stay readable in chat. The user should see which files change and how large the edit is. If an edit is large, you can break it into smaller steps for review. When only one part matters, you can show that part and note the remaining files or lines.

A diff before edits is useful for deploy scripts and live fixes. It also fits configuration edits and shell changes. For instruction prompts and website copy, the user can check the exact wording in the diff. When you propose a setup, the files and diff show the user how large it is.
