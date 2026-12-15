---
name: economical
description: Stay economical and token efficient to save tokens and respect usage limits. Use when a session limit is close, you should not pollute context, or cheaper subagents should help.
---

# economical

You should stay economical and token efficient with your context and usage limits.

Keep track of your limits and how much you have used. When the user gives a budget, check your usage against it between tasks. When an action costs more than you expected, you should adjust how you work.

You should avoid commands that output a lot of text for you to read. Try not to write very long text yourself.

Manage the task yourself and let cheaper agents do the long text work. You should read reports, summaries, and abstractions instead of full session history or context. When the user asks for depth, you should still go as deep as you can.
