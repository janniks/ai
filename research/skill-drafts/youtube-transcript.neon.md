---
name: youtube-transcript
description: Get a YouTube video transcript into project files, plus key frames when asked. Use when the user asks for a youtube transcript, what a talk says, or to grab video frames.
---

# YouTube transcript

Output belongs in durable, gitignored project files, never in tmp or scratch directories. Follow the repository's existing layout, or ask when unclear. Keep the full transcript out of the main conversation and return only a short summary.

Prefer `yt-dlp` first to fetch YouTube's own captions, and request only the needed track. Each line should keep its start time, with repeated caption lines removed. Speech-to-text on the audio is only a last fallback.

The default is the transcript only. With the `frames` parameter, also download a low-resolution video and extract key frames. Pick a few frames where content changes, about one every two minutes. Name each frame with its timestamp, write an index, and delete the video afterwards.

Extract transcripts and frames with tools that are already installed, and never auto-install anything. If a tool is missing, name it and prompt the user first.

Network calls need a timeout because they can hang silently when YouTube is unreachable. Limit failed calls to a few spaced retries, and never bypass bot checks. If access stays blocked, state what failed and suggest copying the transcript from the video page.
