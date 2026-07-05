# Chapter 5: Automated Audio Transcription and Content Generation

This folder contains the target vlog recording `screencast.wav` and the output transcription metadata. 

In this workflow, you do not need to manually configure virtual environments or write transcription scripts. The Antigravity agent (`agy`) automates the entire pipeline.

## Execution Guide

### 1. Start the Antigravity Agent
Navigate to this directory in your terminal and launch `agy`:
```bash
agy
```

---

### 2. Prompt the Agent to Transcribe
Type the following prompt directly into the TUI prompt box:
```text
Transcribe @screencast.wav and save the output as transcript.txt.
```

The agent executes the following steps autonomously:
1.  **Dependency Checks**: It scans your local system to see if `ffmpeg` and `whisper` are installed.
2.  **Environment Setup**: It configures an isolated virtual environment using the Python **UV** package manager.
3.  **Scripting & Execution**: It writes a Python script (`transcribe_vlog.py`) to handle the file inputs, executes the script inside the sandbox, and writes the output back to `transcript.txt`.
4.  **Sandbox Approval**: You will see a confirmation prompt in the terminal to allow the `WriteFile` and `ExecuteCommand` actions. Press `Ctrl+S` (or `Alt+J`) to inspect the diff, then select **Allow**.

---

### 3. Generate Blog Graphics
To generate stylized vector graphics for the blog post:
1.  Install the Nanobanana plugin:
    ```text
    /plugin add nanobanana
    ```
2.  Instruct the agent:
    ```text
    Write a markdown blog post based on @transcript.txt. Grab key frames from @podcast.mp4, run them through Nanobanana to generate stylized graphics, and link them.
    ```
