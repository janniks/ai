**1. Where time is wasted and how to fix review**
- Reading 2,000–4,000 word briefs to produce 150-word skills wastes attention at a 20:1 ratio. Across 55 skills, that is over 100,000 words of intermediate prose.
- Reviewing briefs instead of drafts makes the developer edit twice: once on the spec, once on the skill.
- Diffusing general comments across unreviewed briefs fails when briefs stay bloated, forcing repeated feedback.
- Fix review for the remaining ~22 skills: stop showing full briefs. Show a draft skill, 3–5 raw quotes, and at most 3 yes/no open questions.
- Run a cleanup pass first to strip process steps, filler, and cross-skill links so the developer only makes scope calls.

**2. Pipeline critique and simpler alternative**
- The four-stage split is overbuilt. The notes file only exists because the brief is too noisy and mixes in rejected content, which the pilot proved hurts the writer.
- Simpler pipeline: **Mine → Draft → Human edit → Finalize.**
- The miner saves raw quotes, counts, and a one-line intent to disk as archive only. The writer turns top quotes and shared rules into a draft with open questions. The developer edits the short draft directly.
- What is lost: catching rare edge cases in long histories, separating scope choices from draft wording, and logging rejected ideas. Keep archived quotes and a one-line exclusion note per skill to keep most of that value.

**3. Running the feedback loop so each point is said once**
- Review drafts in waves of 5–8 skills, not one by one or all 55 at once.
- After each wave, sort every comment into three buckets: global rule, vocabulary/banned-word list, or skill-only fix.
- Add 2–3 approved skills to the writer prompt as golden examples. Concrete examples teach tone far better than abstract rules.
- Re-run or lint the next wave with the updated rules before the developer sees it. If a comment repeats in the next wave, fix the prompt or examples, not just the draft.

**4. Writer instruction**
Pair this with 2–3 approved skills as examples and the skill's extracted phrases and quotes:

> Write one Markdown skill with `name` and `description` front matter and a body under 120 words.
> State intent and boundaries, never step-by-step process. Cover one thing. Never name other skills. Omit anything uncertain.
> Use short, dry, plain sentences or tight bullets. Avoid filler and hedging ("should", "try to", "make sure", "consider"). Every sentence must change agent behavior; cut anything obvious.
> Reuse the developer's nouns, verbs, and short phrases from the quotes, not whole sentences. Match their directness. Keep wording soft: describe the desired posture rather than issuing rigid commands.

**5. Automated quality checks**
- **Static linter:** enforce a word cap, valid front matter, zero mentions of other skill names, and zero banned hedges or process markers ("should", "try to", numbered steps).
- **Voice and copy check:** flag verbatim n-grams over 6 words copied from quotes, while verifying that key developer terms from the skill's quotes appear.
- **Trigger evaluation:** run historical prompts against all 55 `name` + `description` pairs to catch missed triggers, false triggers, and skill collisions.
- **Behavioral A/B check:** replay past prompts where the developer corrected the agent, comparing outputs with and without the skill.
- **Rule-checker model:** run a cheap pass against the global rules to reject bloated drafts before human review.

**6. First three changes**
1. Skip brief review for the remaining ~22 skills; go straight from mined quotes to short drafts plus binary questions.
2. Add a strict word cap, banned-word list, and 2–3 approved golden skills to the writer prompt, then review in waves of 5–8.
3. Build the static linter and trigger-collision test now so bad drafts and overlapping descriptions fail before reaching the developer.
