# Chapter 6: Data Analysis and Dashboard Generation

This folder contains the raw visitor logs `traffic_logs.csv` to practice data engineering.

In this workflow, the Antigravity agent (`agy`) writes all log clean scripts, runs cloud integrations, and packages local Flask dashboard servers.

## Ingestion & Dashboard Guide

### 1. Ingest and Clean the Logs
Open `agy` in this directory and run:
```text
Clean our website visitor traffic logs in @traffic_logs.csv. Create a clean file named clean_traffic_logs.csv, remove all duplicate IP/page entries, and add a "channel" column to classify each referrer (Direct, GitHub, Google, or Social/Other).
```
The agent writes the python script, sets up a virtual environment via UV, deduplicates records, and saves the output to `clean_traffic_logs.csv` autonomously. Approve the file action inside the TUI sandbox (`Ctrl+S` or `Alt+J`).

---

### 2. Connect and Query BigQuery
Authenticate your Google Cloud CLI on your host, then prompt the agent:
```text
Upload the cleaned logs from @clean_traffic_logs.csv to a new table named visitor_analytics in our Google Cloud BigQuery project.
```
The agent maps schema fields and uploads the dataset. Query it by prompting:
```text
Query the BigQuery table visitor_analytics to find the count of unique visits coming from GitHub referrers.
```

---

### 3. Launch the Branded Flask Dashboard
To create and launch a local web viewer, map your branding directory (e.g. `/dir add ../website`) and prompt:
```text
Create a Flask web dashboard that reads @clean_traffic_logs.csv. Render a styled grid showing the visitor counts and referrer breakdowns. Use our brand logo SVG and colors from the website directory.
```
The agent scaffolds the HTML template, handles port settings, and starts the server. Access the dashboard at `http://127.0.0.1:5001/` (or whichever port the agent allocates).
