# Chapter 7: Systems Design Learning Companion Prompts

These are the exact prompts to paste into your Antigravity TUI (`agy`) to chunk textbooks, summarize chapters, and compile interactive web test platforms.

## 1. Summarize PDF Chapter-by-Chapter (Chunking)
Prompt the agent to process the PDF in page segments to avoid context limits:
```text
Open the document @architecture_guide.pdf. Read the text chapter-by-chapter, extracting and summarizing page ranges in chunks of 25 pages, and write the output outline into summaries.md.
```

---

## 2. Compile a Comprehensive Study Guide
Prompt the agent to write a structured outline and summary review:
```text
Write a markdown study guide using @summaries.md. Outline the critical patterns, list core glossary definitions, and write a "Check Your Understanding" review section.
```

---

## 3. Code an Interactive HTML Quiz App
Prompt the agent to build the self-contained JavaScript-driven test application:
```text
Write an interactive HTML practice test page based on our study guide. Include multiple-choice questions about Go concurrency channels and distributed consensus. Add instant JavaScript button feedbacks that display the correct answer and a theoretical explanation when clicked. Save the page as practice_test.html.
```
