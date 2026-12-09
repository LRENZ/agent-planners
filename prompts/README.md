# Prompts that work with Agent Planners

Paste any of these into Claude, Codex, Cursor, Antigravity or another MCP client connected to Agent Planners. They name the tools the agent is likely to use; the agent can always find another one with `search_tools` and read its arguments with `describe_tool`. Replace the words in brackets.

- [Read-only prompts](read-only.md) — reports and checks. They change nothing on any platform.
- [Prompts that propose changes](changes-that-wait-for-approval.md) — each change is **queued for approval**: it waits for a person in your workspace unless your connection was set to apply ordinary changes at once.

Tips:

- Start with `describe_permissions` and `list_accounts` so the agent knows which workspace and accounts it reaches.
- Name the account and the date range. "Last 7 days" means seven complete days; say so if you want today included.
- Ask for the source of every number (the account, the dates, the tool).
- For long, multi-platform work, hand it over with `create_task` and fetch the result with `get_task` — the task runs on Agent Planners' own agent and keeps a log.
