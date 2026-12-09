# Connect Claude to Agent Planners

Agent Planners is a remote MCP server at `https://www.agentplanners.com/api/mcp` (Streamable HTTP). It gives Claude the ad, analytics, store and CRM accounts your Agent Planners workspace connected. You need a workspace with at least one connected account — start free at https://www.agentplanners.com.

Sign-in (OAuth) is the first choice everywhere: nothing to copy, and you choose the workspace and what Claude may do on the consent page. Use an API key only where a client has no sign-in.

## Claude Code

1. Add the server:

   ```sh
   claude mcp add --transport http agent-planners https://www.agentplanners.com/api/mcp
   ```

2. In Claude Code run `/mcp`, choose `agent-planners` and sign in. Your browser opens the Agent Planners consent page: sign in, pick the workspace, review the scopes and select **Allow access**.
3. `claude mcp list` should show `agent-planners` as connected.

Or install the plugin, which adds the server and two skills (`using-agent-planners`, `make-video-ads`):

```text
/plugin marketplace add LRENZ/agent-planners
/plugin install agent-planners@agent-planners
```

**With an API key instead** (a machine with no browser, CI): create a key on Agent Planners → API & MCP (New key), keep it in the `AGENTPLANNERS_API_KEY` environment variable of your user, then:

```sh
claude mcp add --transport http agent-planners https://www.agentplanners.com/api/mcp \
  --header "Authorization: Bearer $AGENTPLANNERS_API_KEY"
```

Never paste the key into a chat. `claude mcp get` prints headers, so do not run it for a server added with a key.

## Claude Desktop

- **The extension (an API key, no sign-in):** download https://www.agentplanners.com/downloads/agent-planners.mcpb, open it with Claude Desktop and select **Install**, then paste the key when Claude Desktop asks — it keeps it in your system keychain.
- **The custom connector (sign-in, no key):** Customize → Connectors → **Add custom connector**, name it Agent Planners, URL `https://www.agentplanners.com/api/mcp`, Authentication **Sign in now**, then **Connect** and approve on the consent page.

Use one of the two, not both, or the tools appear twice.

## claude.ai and the Claude mobile apps

Use the custom connector above (https://claude.ai/customize/connectors). On a Team or Enterprise plan an Owner adds it under Organization settings → Connectors; each member then connects their own account.

## Check it works

Start a new chat and paste:

```text
Use the Agent Planners connector. Call describe_permissions, then list_accounts, and tell me in a few lines: the workspace this connection reaches, its scopes, whether its changes apply at once or wait for approval, and each connected platform with its number of accounts. Change nothing.
```

## What happens when Claude asks for a change

By default every change waits for a person in the workspace to approve it (the answer carries a review link), and permanent deletes, publishing, access changes and turning spend on always do over a connector like this one. Reads run at once. The workspace's Forbidden Rules and credits apply to every call.

## Troubleshooting

| Symptom | Fix |
| :- | :- |
| `401` with "Needs authentication" | Run `/mcp` (Claude Code) or **Connect** on the connector and finish the sign-in in the browser. |
| The tools list shows only `search_tools`, `describe_tool`, `call_tool` | The workspace has many tools, so they load on demand. Ask Claude to search for the tool it needs. |
| Two copies of every tool | The connector and the extension (or two connectors) are both on. Keep one. |
| "not one of this key's platforms" | The connection was narrowed to some platforms on the consent page or on API & MCP. Reconnect, or widen it there. |

More: https://www.agentplanners.com/docs/mcp-setup
