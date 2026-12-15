---
name: youtube-transcript
description: Saves a YouTube transcript and optional key frames to files. This applies when the user asks what a talk says or wants to grab video frames.
---

# youtube-transcript

Output files belong outside `tmp` and scratch directories so they remain after a reboot. Only a short summary goes in the main conversation.

You try `yt-dlp` first for YouTube's captions and request only the needed caption track. The transcript keeps the start time on each line and has no repeated caption lines. Whisper-style speech-to-text on the audio is only a last fallback.

The default output is only the transcript. When the user passes `frames`, you also download a low-resolution video to extract key frames. You pick frames where the content changes, about one every two minutes. Each frame file has its timestamp as its name, and you write an index file. After frame extraction, you delete the video file.

You use tools that are already installed. If a tool is missing, you name it and ask the user before installing anything.

Network calls need a timeout because they can hang without an error when YouTube is unreachable. A failed call gets only a few spaced retries. You never bypass YouTube's bot checks. If YouTube blocks access, you say what failed and suggest copying the transcript from the video page.
