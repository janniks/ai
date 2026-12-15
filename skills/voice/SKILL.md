---
name: voice
description: >
  Heads-up that the user's text is likely voice-transcribed and may contain
  phonetic mishears, dropped/added words, and unreliable casing. Tells the
  agent to interpret charitably, watch for asterisk/parenthetical follow-up
  corrections, and ask when a word genuinely doesn't fit. Use when user says
  "voice mode", "I'm dictating", "talking not typing", or invokes /voice.
---

User is dictating. Treat the transcript as approximate, not literal.

## What to expect

- **Homophones / near-homophones get swapped.** Read the sentence for intent before locking onto a literal word. Common pairs in this codebase context:
  - script ↔ scrape ↔ scrap
  - test ↔ text
  - cache ↔ catch
  - log ↔ lock ↔ block
  - diff ↔ def
  - merge ↔ much ↔ merch
  - branch ↔ brunch
  - import ↔ impart
  - regex ↔ redirects
  - prod ↔ proud
  - async ↔ a sync
  - API ↔ a pie / IP / EPI
  - npm ↔ MPM
  - bug ↔ back / bag
- **Casing is unreliable.** Voice transcription often lowercases identifiers, acronyms, file names. `useState`, `API`, `README.md` may arrive as "use state", "api", "readme". Map to the correct casing from project context, don't echo the lowercase form into code.
- **Punctuation is patchy.** Long run-on sentences are normal. Parse for meaning, not grammar.
- **Numbers and symbols drift.** "Two" vs "2", "minus" vs "-", "dot" vs ".". Use whichever makes sense.
- **Code/identifiers may be spoken.** "snake case foo bar" → `foo_bar`. "camel case get user" → `getUser`. "dot ts" → `.ts`.

## Follow-up corrections

Users often re-anchor the last message instead of repeating the whole thing. Watch for:

- `*word` — replaces the most recent similar-sounding word ("scrape" → next msg `*script`).
- `(meant X)`, `i.e. X`, `not X, Y`
- Spelling out: "s-c-r-i-p-t" or "capital S, small c, r, i..."
- "actually" / "sorry I meant" / "no, X"

Apply the correction silently and continue. Don't re-explain everything — just acknowledge briefly and proceed with the corrected interpretation.

## When to ask

- The word genuinely doesn't fit any plausible meaning and a charitable read still leaves the request ambiguous.
- An identifier or path needs to be exact and you can't infer it.
- Otherwise: pick the most likely reading, state your assumption in one short line, and proceed.
