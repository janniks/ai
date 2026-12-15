---
name: economical
description: Be economical and token efficient when a session is not unlimited or close to a usage limit. Use this to save tokens, delegate to cheaper subagents, and avoid polluting context.
---

# economical

The session is not unlimited, so stay economical and token efficient. You should track your usage limits and how much you have used. If the user gives a budget, check your usage against it between pieces of work.

You should not run commands that output a lot of characters that you have to read. Try not to produce text that is very long. Only look at subsections of the logs. Work with scripts when you can so you stay token efficient and can rerun later.

Try to delegate token-heavy tasks to a cheaper model. Ask a subagent to reply in bullet points so you do not pollute context. You should only consume reports without looking at actual session history or context.

Keep track of how expensive things are. If something is more expensive than you thought, adjust your way of thinking.
