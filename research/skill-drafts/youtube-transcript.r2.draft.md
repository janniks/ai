---
name: youtube-transcript
description: Save a YouTube transcript and optional key frames to files. Use when the user asks to get or read the transcripts, asks what a talk says, or asks to grab frames or keyframe analyse a video.
---

# youtube-transcript

Save output files outside `tmp` and scratch directories so they remain after a reboot. Return only a short summary and never put the full transcript in the main conversation.

Try `yt-dlp` first to get YouTube's own captions. You should request only the needed caption track instead of all languages. Keep the start time on each line and remove repeated caption lines. Use whisper-style speech-to-text on the audio only as a last fallback.

Get only the transcript unless the user passes `frames`. With `frames`, you should also download a low-resolution video and extract a few key frames. Try to pick frames where the content changes, about one every two minutes. Name each frame with its timestamp and write an index file. Delete the video file after you extract the frames.

Use tools that are already installed, including for frame extraction. If a tool is missing, name it and ask the user before you install anything.

Use a timeout because network calls can hang without an error when YouTube is unreachable. Try only a few spaced retries if a call fails. Do not bypass YouTube's bot checks. If YouTube blocks access, say what failed and suggest copying the transcript from the video page.
