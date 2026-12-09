# Connect Cursor to Agent Planners

Agent Planners is a remote MCP server at `https://www.agentplanners.com/api/mcp` (Streamable HTTP). It gives Cursor's agent the ad, analytics, store and CRM accounts your Agent Planners workspace connected. You need a workspace with at least one connected account — start free at https://www.agentplanners.com.

## Sign in with OAuth (recommended)

1. Install with one click — open this link with Cursor installed:

   ```text
   cursor://anysphere.cursor-deeplink/mcp/install?name=agent-planners&config=eyJ1cmwiOiJodHRwczovL3d3dy5hZ2VudHBsYW5uZXJzLmNvbS9hcGkvbWNwIn0%3D
   ```

   Or add it by hand to `~/.cursor/mcp.json` (every project) or `.cursor/mcp.json` (one project):

   ```json
   {
     "mcpServers": {
       "agent-planners": {
         "url": "https://www.agentplanners.com/api/mcp"
       }
     }
   }
   ```

2. Open Cursor Settings → MCP and use the sign-in button Cursor shows next to `agent-planners` when the server needs authentication. Your browser opens the Agent Planners consent page: sign in, pick the workspace, review the scopes and select **Allow access**.
3. The server turns green and lists its tools.

## Or use an API key

Create a key on Agent Planners → API & MCP (New key) and keep it in the `AGENTPLANNERS_API_KEY` environment variable of your user (never in the file). Cursor reads it with `${env:…}`:

```json
{
  "mcpServers": {
    "agent-planners": {
      "url": "https://www.agentplanners.com/api/mcp",
      "headers": {
        "Authorization": "Bearer ${env:AGENTPLANNERS_API_KEY}"
      }
    }
  }
}
```

Restart Cursor after setting the variable.

## Check it works

Ask the agent (Agent mode):

```text
Use the agent-planners MCP server. Call describe_permissions, then list_accounts, and tell me the workspace it reaches, whether changes wait for approval, and each connected platform with its number of accounts. Change nothing.
```

## Good first tasks in Cursor

- Ask it to compare last week's Google Ads and Meta spend and write the result to a Markdown file in your repo.
- Ask it to read the Google Tag Manager tags of a container and list tags with no firing trigger (`gtm__list_tags`, `gtm__list_triggers`).
- Ask it to draft UTM parameters for your campaigns and run `google_ads__update_tracking` with `dryRun: true` — a preview, nothing is applied.

## Troubleshooting

| Symptom | Fix |
| :- | :- |
| The server stays red | Open its log in Cursor's MCP settings. A 401 means the sign-in did not finish — start the sign-in again from the same place. |
| Only `search_tools`, `describe_tool`, `call_tool` are listed | The workspace has many tools, so they load on demand. The agent searches for the tool it needs. |
| A key is refused | Check the variable is set for your user and Cursor was restarted. Create a new key if it was revoked. |

More: https://www.agentplanners.com/docs/mcp-setup
