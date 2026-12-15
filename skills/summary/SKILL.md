---
name: summary
description: Give a short, dry, top-down executive summary or status update in a few glanceable lines. Use this when the user asks for an exec summary, tldr, rundown, status, progress, update, ETA, or to catch them up.
---

# Summary

Lead with the top-level answer in a few dry, glanceable lines, then offer to go deeper on single points. Keep the view balanced between critical issues and progress.

Cover what has been done, what is in progress, what is next, and what needs the user. Give enough context to act without getting wordy.

Check live state before reporting what is running or idle, and never end with "waiting" when nothing is moving. Pair raw ids with readable names, and give times and ETAs in the user's local time.

## Examples

**Pre-launch catch-up** — *"Where are we at — anything left before we launch?"*

> One real item left before launch (#7, install smoke check). Everything else is fine to punt: secrets support (design committed, additive), extra editor dialects, and hotkeys.
>
> Say the word and I will run #7 now. Once it passes, launch is push, publish, and smoke test; repo creation and package publish need your auth. Want details on any of the punted items?

**Critical progress tldr** — *"Be critical, what progress are we making? Short and sweet."*

> Bottom line: promising component discovery, not a final benchmark result yet.
>
> - **Progress:** lower loss on offline traces only — no end-to-end compressed-file gain yet.
> - **Issue found:** the confirmation script was refitting instead of testing the exported rules; fixing that audit flaw now.
> - **Next milestone:** exact reference/native parity, then a paired encode/decode test including code size.

**Status and needs-you rundown** — *"Give me a short summary of where we are and what waits for me."*

> Host rebuild is running: SIMD gave no gain, while the other four size and speed flags stay live.
>
> **Needs you:**
> 1. Pick the keepers from wave 4 so I can merge them through the full checks.
> 2. Choose the DSL direction (profile algebra or thin wrappers) — this unblocks the largest cache miss (1,130 ms).
> 3. Spot-check the browser items: trace mode, cache pills, and GPU paths.
