---
name: youtube-transcript
description: Gets a YouTube transcript and extracts key frames when asked.
---

# youtube-transcript

A subagent handles this work to avoid filling the main context. It writes output to files that survive reboot, outside tmp or scratch directories. It returns only a short report.

The subagent uses already installed tools and does not auto-install. When a tool is missing, it names the tool and prompts the user.

`yt-dlp` is the preferred tool for fetching YouTube captions. The subagent requests only the needed caption track. It keeps the start time on each line and removes repeated caption lines. When captions are unavailable, it falls back to whisper-style speech-to-text on the audio.

The subagent downloads the video at low resolution only with the `frames` parameter. It extracts frames where the content changes, targeting about one frame every two minutes. It names each frame with its timestamp and writes an index. It deletes the video afterwards.

Network calls can hang when YouTube is unreachable, so the subagent uses a timeout. If a fetch fails, it makes only a few spaced retries. It does not bypass bot checks. If access stays blocked, it says what failed and suggests copying the transcript from the video page.
