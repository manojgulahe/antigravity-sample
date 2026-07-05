# Chapter 1: Getting Started with Antigravity CLI

This folder contains the starting configurations to bootstrap your terminal workspace for **ManojGArc**.

## Setup Guide

### 1. Install the CLI (`agy`)
Open your terminal and run the command matching your operating system:

*   **macOS / Linux**:
    ```bash
    curl -fsSL https://antigravity.google/cli/install.sh | bash
    ```
*   **Windows (PowerShell)**:
    ```powershell
    irm https://antigravity.google/cli/install.ps1 | iex
    ```
*   **Windows (Command Prompt)**:
    ```cmd
    curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd
    ```

---

### 2. Google Authentication
Initialize the login flow inside your TUI:
1. Run:
   ```bash
   agy
   ```
2. Select **Login with Google** and complete the OAuth flow in the browser.
3. Verify your connection inside the CLI:
   ```text
   /model
   ```

---

### 3. Initialize Context (GEMINI.md)
When starting in a fresh folder, we configure the agent's boundaries:
1. Create a `GEMINI.md` file in the root of your project using the template provided in this directory.
2. Alternatively, run the following command inside `agy` to let the agent auto-detect your project settings:
   ```text
   /init
   ```
3. Verify that the context files are loaded correctly by running:
   ```text
   /memory show
   ```
