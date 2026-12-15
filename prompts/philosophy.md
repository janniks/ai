# Philosophy

## Simplicity

Every change should make the system simpler, not just add to it.

- Optimize for human review and long-term maintenance.
- Minimize lines of code and complexity together. Do not hide complexity elsewhere to shrink a metric.
- Prefer deleting code over adding code.
- Avoid premature abstractions and speculative features. If it is not needed right now, do not build it.
- When a design starts to feel convoluted, pause and look for a simpler, more functional shape before continuing.
- Add migration or upgrade code only when real users need it.

## Scope and changes

- Read the relevant code before writing for any non-trivial change. Propose a short plan first when the change is large or risky.
- Keep edits surgical: touch only what the task needs, with low line count and low complexity.
- When the user says "for now", build only that part. Leave excluded features out completely (no stubs or flags), and record parked items where they will be found again.
- To hide or remove something temporarily, disable or comment it out rather than deleting it.
- After two failed fixes on the same problem, stop and rethink the cause from scratch before trying again.
