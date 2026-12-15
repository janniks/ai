# Code Style

## Naming and conventions

- Match the repository's existing patterns, file layout, and naming before inventing a new shape. Read `CONVENTIONS.md` in full when present.
- Reuse what already exists: check the repo, runtime built-ins, and maintained libraries before writing custom infrastructure.
- Follow the language and library's idiomatic APIs rather than custom wrappers.
- Name things after what they are or do in plain domain words. Mirror upstream contract or protocol names where they exist.
- Use one word per concept across code, UI, and docs. When renaming, update every reference and leave no stale suffixes (`-test`, `Legacy`, `Preferred`).
- Prefer short, clear names for locals and helpers. Export only what is used, and fail loudly on invalid states.

## Comments

Code should be self-documenting and not need explanatory comments.

- Do not add comments that describe what a line or block does.
- Reserve comments strictly for why something unexpected happens, where a reader would be surprised without context.

## Testing

- Test real behavior, not mocks. Avoid mocking unless isolating an external boundary requires it.
- Take expected values from an independent source (real fixtures, specs, or worked examples), never from the current code's output.
- Every test must be able to fail on a real regression. Do not duplicate implementation logic into tests or test what types and schemas already guarantee.
- Add few, high-value tests on critical paths in the repository's existing test style. Treat coverage as a map of missing scenarios, not a percentage target.
