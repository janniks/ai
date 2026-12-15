---
name: naming
status: wip
description: Choose plain, domain-accurate names or propose a few candidates with reasons. Use when the user asks for a better name, naming ideas, synonyms, says naming is bad, or asks for no jargon.
---

# Naming

A name should say what the thing is or does in plain domain words. Balance brevity and clarity: keep names short enough to scan, yet specific enough that a reader never has to guess. If a name needs a sentence of explanation, choose another name.

Name real domain concepts and user-visible outcomes, not invented abstractions. Mirror the names already used by the domain, contract, protocol, or upstream interface, and do not coin names for groupings that do not exist. Use one word per concept across code, UI, and docs; when two words compete, pick one and rename the rest.

Avoid invented jargon, metaphors, internal codenames, and suffixes that leak process state (such as `-test`, `Legacy`, or `Preferred`). Avoid short cryptic abbreviations or import aliases outside a few-line scope. Start functions with a clear verb from the repository's prefix set, include units or denominations in value names when helpful, and name boolean flags for the active state (disabling with `--no-`).

User-facing labels should describe what the user sees or gets rather than implementation details.

When a public, exported, or user-facing name is new or disputed, propose a few candidates with a brief reason for each and one clear pick before using it. When renaming, update every reference across code, tests, file names, docs, and messages, then search for leftovers.

## Examples

- **Too cryptic → clear and concise:** `bare` → `stripDecimals` (names the action without turning into a sentence).
- **Invented jargon → plain word:** `promoted` → `added` or `created` (no new concept needed).
- **Implementation detail → user outcome:** `one HTML file` → `review link` (describes what the user gets).
- **Ambiguous concept → specific domain name:** `draft` or `attachDraftPriceReview` → name the concrete object and action, or use the existing upstream term.
- **Safety units:** `amount` → `amountMicroStx` or `timeoutMs` (unit in the name prevents unit bugs).
