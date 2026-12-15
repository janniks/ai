---
name: deps
status: deferred
description: Clear a vulnerability advisory or bring dependencies up to date with the smallest clean change while keeping supply-chain guards intact. Use this when the user asks to fix a CVE, handle vulns or audit findings, update all deps, or bump dependencies.
---

# Deps

Understand how a flagged risk affects this project's actual use before changing anything. Prefer a real upgrade over an override. When an override is unavoidable, keep it narrow and explain why.

Keep the project's supply-chain guards intact, and relax one only when the user explicitly asks. Never accept a risk, force past a warning, or bypass a safety check to make an install succeed.

Do not install a new dependency or run an uninstalled tool without asking. Never set or guess a registry login or publishing identity.

End with a manifest and lock file that a clean install from scratch would reproduce. Stick to the project's one package manager and one lock file. Avoid bundling a config rewrite or migration into a dependency bump. In a full update pass, do not leave stragglers behind.
