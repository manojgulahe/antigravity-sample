# Chapter 6: Data Analysis and Dashboard Prompts

These are the exact prompts to paste into your Antigravity TUI (`agy`) to clean visitor logs, interact with databases, and build local dashboards.

## 1. Clean and Segment Visitor Logs
Prompt the agent to process the raw CSV logs, deduplicate them, and classify referrer channels:
```text
Clean our website visitor traffic logs in @traffic_logs.csv. Create a clean file named clean_traffic_logs.csv, remove all duplicate IP/page entries, and add a "channel" column to classify each referrer (Direct, GitHub, Google, or Social/Other).
```

---

## 2. Ingest Logs into Google Cloud BigQuery
Prompt the agent to upload the cleaned logs to the cloud:
```text
Upload the cleaned logs from @clean_traffic_logs.csv to a new table named visitor_analytics in our Google Cloud BigQuery project.
```

---

## 3. Query BigQuery metrics
Prompt the agent to run database queries on the uploaded records:
```text
Query the BigQuery table visitor_analytics to find the count of unique visits coming from GitHub referrers.
```

---

## 4. Build a Branded Flask Dashboard TUI
Prompt the agent to locate brand logo assets and build a Flask metrics viewer:
```text
Create a Flask web dashboard that reads @clean_traffic_logs.csv. Render a styled grid showing the visitor counts and referrer breakdowns. Use our brand logo SVG and colors from the website directory.
```
*(Note: If the agent reports a port conflict on default port 5000, ask it to configure the Flask server to run on port 5001.)*
