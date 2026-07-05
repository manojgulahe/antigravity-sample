# Chapter 4: Coding and Debugging inside the Sandbox

This directory contains the React component `ProjectGrid.jsx` and its Vitest test suite `ProjectGrid.test.jsx` for the **ManojGArc** showcase.

Instead of writing code manually or running local CLI tools, you prompt the Antigravity agent (`agy`) to execute these tasks autonomously in the terminal sandbox.

## Prompts to Practice

Start `agy` in this folder, then run the following prompts:

### 1. Build the Showcase Component
Tell the agent to read the requirements and write the component:
```text
Write a React component named ProjectGrid in src/components/ProjectGrid.jsx that lists projects and lets the user search and filter by category tags.
```

---

### 2. Scaffold and Run the Unit Tests
Prompt the agent to check the component code against test assertions:
```text
Create the test suite in tests/ProjectGrid.test.jsx and run the vitest unit tests in the sandbox. If tests fail, fix the component.
```
*Note: If the test runner goes into an interactive watch mode, you can use the keyboard shortcut `Alt+J` to jump focus to the subagent shell and type `q` to quit.*

---

### 3. Check out Git Branches & Commit
Ask the agent to manage your version control:
```text
Check out a new branch named feature/project-grid, commit the updates, and write a conventional git commit message.
```

---

### 4. Setup automated Pull Request Reviews
Add pull request workflows using the built-in command:
```text
Set up a Github Action to review our pull requests using Antigravity CLI.
```
*(Or type `/setup-github` directly into the CLI)*
