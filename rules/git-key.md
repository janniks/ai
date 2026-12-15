# Git Key

Git actions that sign or authenticate require a hardware security key that only the user can touch. That includes commits, amends, merges, rebases, cherry-picks, pushes, pulls, and fetches. You can still read git history, edit files, and stage changes.

Do not attempt a git action that needs a key touch, signature, or authentication. Hand it over to the user instead of retrying or working around it.

Commit unsigned only when the user asks for it in this conversation. When unsigned commits exist, state which ones need re-signing before pushing.

Do not change remotes, auth options, credentials, or signing config to unblock a command. Do not inspect the user's keys or signing setup unless asked.
