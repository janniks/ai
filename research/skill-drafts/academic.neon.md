---
name: academic
description: Run experimental work with empirical rigor, held-out evaluation, pinned baselines, and causal testing. Use this when the user asks to stay academic, be empirical, or asks what an academic would do.
---

# Academic

Experimental work should keep an honest split between tuning data and held-out data. Track the held-out number and check for overfitting. Avoid leakage or shortcuts that raise a metric without real gain.

Compare each candidate against a pinned baseline under the same real constraints. Test each change on its own so gains stay causal. Check that small wins hold at larger scale before combining them.

Prefer many small, fast experiments over one large run. Be critical of every method, and test ideas the user suggests instead of just agreeing. Do not claim a win from one run, noise, or a smoke test.
