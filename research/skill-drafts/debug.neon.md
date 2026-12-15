---
name: debug
description: Find the real cause of a bug from evidence and verify the symptom is gone on the real target. Use this when the user says debug, still doesn't work, still broken, you broke, worked before, or shares an error or log.
---

# Debug

Think the problem through step by step before changing anything. Model the buggy part as a graph or state machine. Trace its states, transitions, and data flow.

Work from observed evidence and logs, reproducing locally when possible. If you add temporary logging to find a bug, remove it afterwards.

If debugging involves making changes, prefer doing them in a separate working copy rather than the main checkout.

Address the underlying cause and keep changes simple. Adding waits, retries, special cases, or extra state usually means the cause is not yet understood. After a failed attempt, gather new evidence and try a different explanation instead of repeating similar tweaks.

Never claim something is understood or fixed based on guesses or estimates. Prove your understanding and verify the symptom is gone. State plainly what you checked and what you did not.
