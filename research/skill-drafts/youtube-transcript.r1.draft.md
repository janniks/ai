---
name: youtube-transcript
description: Get a YouTube transcript and grab key frames when asked. Use this to read transcripts, find what a talk says, or frame analyse a video.
---

# youtube-transcript

A subagent should handle this work so it does not pollute the main context. It writes the output to files and returns only a short report. Do not put those files in tmp or scratch directories that disappear on reboot.

Use tools that are already installed. Do not auto-install anything. If a tool is missing, name it and prompt the user first.

Prefer `yt-dlp` to fetch YouTube captions. You should request only the needed caption track rather than every language. Keep the start time on each line and remove repeated caption lines. If captions are unavailable, fall back to whisper-style speech-to-text on the audio.

Without the `frames` parameter, fetch only the transcript. With `frames`, also download the video at low resolution. Try to extract a few frames where the content changes. About one frame every two minutes is a good target. You should name each frame with its timestamp and write an index. Delete the video afterwards.

Network calls can hang without an error when YouTube is unreachable, so use a timeout. If a fetch fails, try only a few spaced retries. Do not bypass bot checks. If access stays blocked, say what failed and suggest copying the transcript from the video page.
