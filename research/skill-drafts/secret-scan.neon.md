---
name: secret-scan
status: wip
description: Scan files and full git history for secrets or sensitive data before publishing a repository. Use this when the user asks to scan history, check for anything leakable or sensitive, or check a repo before making it public.
---

# Secret Scan

Scan the working tree and every commit across all branches. Look for secrets, personal or sensitive data, and anything else that should not ship publicly. Check CI workflows for secret access exposed to untrusted pull requests.

Report findings for the user to decide instead of fixing them silently. Never print a found secret in full.

Do not rewrite git history, delete history, or force-push unless the user approves it for this case. If the user approves scrubbing history, make a full backup first. Keep local copies of media or work by ignoring them instead of deleting them.
