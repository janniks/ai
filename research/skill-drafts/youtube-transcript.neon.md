---
name: youtube-transcript
status: wip
description: Get a YouTube video transcript into project files, plus key frames when asked. Use when the user asks for a youtube transcript, what a talk says, or to grab video frames.
---

# YouTube transcript

All output and intermediate files belong in durable, gitignored project files, never in tmp or scratch directories. Follow the repository's existing layout, or ask when unclear. Keep the full transcript out of the main conversation and return only a short summary.

Prefer `yt-dlp` first to fetch YouTube's own captions directly in one call instead of running extra metadata or probe requests first. Request only the original language track (such as `en-orig` rather than `en` on multi-dub videos, avoiding auto-translated tracks that trigger 429s). Each line should keep its start time, with repeated caption lines removed. Speech-to-text on the audio is only a last fallback.

Check first which tools are already installed (such as `yt-dlp`, `ffmpeg`, `python3`, and `curl`), and never auto-install anything. If `yt-dlp` is missing, stop, name it, tell the user how to install it for their system (e.g., Homebrew on macOS, apt, or pip/uv), and prompt the user first instead of scraping pages with `curl`.

Network calls need a timeout because they can hang silently when YouTube is unreachable. Limit failed calls to a few spaced retries across the whole task, and never bypass bot checks or switch to raw `curl`, spoofed headers, or alternate fetch tools after a 429 or block. If access stays blocked, state what failed and suggest copying the transcript from the video page.

## Parameters

- **"frames"**: Default is transcript only. When **"frames"** is requested, also download a low-resolution video and extract key frames. Pick a few frames where content changes, about one every two minutes. Name each frame with its timestamp, write an index, and delete the video afterwards.
