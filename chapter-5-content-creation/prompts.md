# Chapter 5: Audio Vlog Content Generation Prompts

These are the exact prompts to paste into your Antigravity TUI (`agy`) to execute the transcription and marketing workflows autonomously.

## 1. Transcribe the Audio Vlog
Prompt the agent to inspect the local file and generate a timestamped transcription:
```text
Transcribe @screencast.wav and save the output as transcript.txt.
```

---

## 2. Extract Key Highlight Clips
Prompt the agent to use `ffmpeg` to slice a segment based on the transcript timestamps:
```text
Read @transcript.txt, find the section discussing Figma MCP, and cut that segment from @screencast.wav using ffmpeg. Save it as figma_highlight.wav.
```

---

## 3. Draft Blog Post and Stylize Graphics
Prompt the agent to write the markdown and use the Nanobanana plugin:
```text
Write a markdown blog post based on @transcript.txt. Take screenshots of our ManojGArc portfolio grid, run them through Nanobanana to generate stylized graphics, and link them in the post.
```

---

## 4. Draft Social Media Copy
Prompt the agent to generate developer-friendly social copy:
```text
Draft three social media posts promoting @blog.md using highlights from @transcript.txt. Include tags.
```
