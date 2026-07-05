# Chapter 7: Systems Design Learning Companion

This folder contains a sample PDF handbook `architecture_guide.pdf` to practice document parsing.

In this workflow, the Antigravity agent (`agy`) automates reading the document in segments to respect context limits and codes a frontend quiz page.

## Study & Quiz Guide

### 1. Ingest and Summarize (Chunking)
Open `agy` in this directory and type:
```text
Open the document @architecture_guide.pdf. Read the text chapter-by-chapter, extracting and summarizing page ranges in chunks of 25 pages, and write the output outline into summaries.md.
```
The agent reads the PDF, splits pages into chunks, processes the text chapter-by-chapter, and drafts `summaries.md` autonomously. Approve the file action inside the TUI sandbox (`Ctrl+S` or `Alt+J`).

---

### 2. Generate the Quiz Application
Instruct the agent to write a standalone learning application based on the summaries:
```text
Write an interactive HTML practice test page based on our study guide. Include multiple-choice questions about Go concurrency channels and distributed consensus. Add instant JavaScript button feedbacks that display the correct answer and a theoretical explanation when clicked. Save the page as practice_test.html.
```
The agent generates the HTML/CSS/JS page. Approve the write.

---

### 3. Open the Quiz
To test your knowledge, run:
```bash
open practice_test.html
```
The page will open in your web browser, allowing you to select answers and view detailed systems design explanations.
