# Chapter 2: Figma Design Token Integration (MCP)

This folder contains the Model Context Protocol (MCP) mapping to connect Figma layouts to your CLI.

## Integration Guide

### 1. Retrieve a Figma Personal Access Token
1. Go to your **Figma Account Settings** $\rightarrow$ **Personal access tokens**.
2. Click **Generate new token**, copy the generated value, and save it securely.
3. Open your Figma design file and copy the file ID from the browser URL (e.g. `https://www.figma.com/file/<FILE_ID>/name`).

---

### 2. Configure `mcp_config.json`
1. Copy the `mcp_config.json` template from this directory.
2. Place the file at your plugin or global configurations path (typically `~/.gemini/antigravity-cli/mcp_config.json`).
3. Replace the placeholder values with your personal Figma access token and file ID.

---

### 3. Verify tool connectivity inside TUI
Launch `agy` and verify that the Figma server is connected:

1. List active MCP servers:
   ```text
   /mcp
   ```
2. Describe available tools:
   ```text
   /mcp desc
   ```
3. Test a mock style import query:
   ```text
   Read styles from figma and write to src/styles/theme.css
   ```
4. Press `Ctrl+S` (or use `Alt+J` to review approvals) to verify the CSS styles diff before accepting the tool write.
