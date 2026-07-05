# Chapter 3: Customizing Workflows with Notion Plugins and Custom Skills

This folder outlines how to sync bio details and project logs from your Notion workspace to local Markdown files using custom commands.

## Setup Guide

### 1. Install the Notion Plugin
Run the plugin installer command:
```bash
agy plugin add notion
```
On the next startup of `agy`, complete the browser OAuth redirect to authorize your Notion workspace databases.

---

### 2. Register your custom Skill
1. Create a `skills/` directory inside your local Antigravity settings folder (typically `~/.gemini/antigravity-cli/skills/`).
2. Copy the `notion_sync.md` file from this directory and drop it into that `skills/` folder.
3. The next time you run `agy`, the CLI will register the Skill as an active slash command.

---

### 3. Run the Synchronization
Type the command in the CLI:
```text
/notion-sync
```
The agent executes the Notion workspace tools, fetches your bio updates and draft logs, and writes them to your local project directories. Review the diffs in the sandbox overlay before writing.
