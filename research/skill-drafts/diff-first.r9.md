---
name: diff-first
description: Propose a diff in chat before editing files so the user can review and confirm the changes. Use when the user asks to diff first, show the diff, or review a diff before edits.
---

# diff-first

Before editing files, you should propose a diff in chat with the exact lines. The user can review and correct it. You apply the agreed edits only after the user confirms them.

The diff preview should show which files change and how large the edit is. You can break a large edit into smaller steps so the diff stays readable in chat. When only one part matters, you can show that part and note the remaining files or lines.

A diff before edits is useful for deploy scripts and live fixes. It also fits configuration edits and shell changes. For instruction prompts and website copy, the user can check the exact wording. When you propose a setup, the user can see how large it is.
