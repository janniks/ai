---
name: git-key
description: Hand over git actions that require a hardware security key instead of retrying or bypassing signing. Use this when the user mentions a security key, hardware key, or YubiKey, says only they can commit, push, or pull, or when git signing or auth fails or hangs.
---

# Git Key

Git actions that sign or authenticate require a hardware security key that only the user can touch. That includes commits, amends, merges, rebases, cherry-picks, pushes, pulls, and fetches. You can still read git history, edit files, and stage changes.

Stop as soon as a key touch, signature, or authentication is needed. Hand the git action over to the user instead of retrying or working around it.

Commit unsigned only when the user asks for it in this conversation. When unsigned commits exist, state which ones need re-signing before pushing.

Do not change remotes, auth options, credentials, or signing config to unblock a command. Do not inspect the user's keys or signing setup unless asked.
