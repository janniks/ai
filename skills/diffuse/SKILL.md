---
name: diffuse
description: Turn general feedback into rules and diffuse them forward across unseen work so the user does not repeat comments. Use when the user says to diffuse feedback, apply the same note, or not repeat comments.
disable-model-invocation: true
---

# Diffuse

Use this during iterative loops where the user gives feedback across a list of items, such as reviews, drafts, specs, UI passes, or code changes. Treat each general comment as a fix here and a rule to diffuse forward. Infer the general intent behind the comment, check the remaining work the user has not seen yet for those same cases, and apply fixes ahead when possible so the user does not have to repeat themselves.

Keep local exceptions local. Apply ahead only changes the user would clearly want, and ask or note when unsure.

Keep rules active across the whole loop so the same issue does not return. Briefly note which rules changed an item. Avoid writing rules into shared project files unless the user asks.
