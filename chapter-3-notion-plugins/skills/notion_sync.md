# notion_sync Skill - /notion-sync

This skill synchronizes user project status and blog ideas from a Notion Workspace to local Markdown files.

## Command Definition
- **Command**: `/notion-sync`
- **Description**: Query the Notion workspace database for recent developer portfolio logs and write the entries locally as markdown files.

## Prompt Blueprint
```text
Query the Notion database named "ManojGArc Logs" using the notion-mcp-server.
Fetch all pages where the "Status" is "Ready for Release" or "Draft".
For each entry:
1. Parse the page title and content block.
2. If the entry is a blog draft, write it to "src/content/blog/<title-kebab-case>.md".
3. If the entry is a project update, append it to the project list in "src/content/projects.json".
4. Prompt the user before writing any local file updates.
```
