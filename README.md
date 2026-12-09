# Agent Planners MCP for Claude, Codex, Cursor, Google Antigravity and any MCP client

[Agent Planners](https://www.agentplanners.com) is an AI marketing agent for the ad, analytics, commerce and
CRM accounts a workspace connects — Google Ads, Meta, Google Analytics, Search Console, Microsoft Advertising,
TikTok, LinkedIn, Reddit, Pinterest, Snapchat, Shopify, SHOPLINE, HubSpot, Klaviyo and more. This repository
packages its remote MCP server for AI agents, with connection examples, setup guides, prompts and workflow
templates. Nothing in it holds a secret.

- Server: `https://www.agentplanners.com/api/mcp` (Streamable HTTP, OAuth 2.1 sign-in; an API key for clients without sign-in)
- REST API: `https://www.agentplanners.com/api/v1` ([reference](https://www.agentplanners.com/docs/rest-api), [OpenAPI](https://www.agentplanners.com/api/v1/openapi.json))
- MCP Registry name: `io.github.LRENZ/agent-planners`

You need an Agent Planners workspace with at least one connected account. Start free at
https://www.agentplanners.com.

## Connect in 60 seconds

| Client | Fastest way | Guide |
| :- | :- | :- |
| Claude Code | `claude mcp add --transport http agent-planners https://www.agentplanners.com/api/mcp`, then `/mcp` to sign in | [examples/claude-code.md](examples/claude-code.md) · [guides/claude.md](guides/claude.md) |
| Claude Desktop / claude.ai | The `.mcpb` extension (API key) or a custom connector (sign-in) | [examples/claude-desktop.md](examples/claude-desktop.md) |
| Cursor | The one-click install link, or `~/.cursor/mcp.json` | [examples/cursor.md](examples/cursor.md) · [guides/cursor.md](guides/cursor.md) |
| Codex | `codex mcp add agent-planners --url https://www.agentplanners.com/api/mcp` | [examples/codex.md](examples/codex.md) |
| VS Code (Copilot) | The one-click install link, or `.vscode/mcp.json` | [examples/vscode.md](examples/vscode.md) |
| Windsurf / Devin Desktop | `mcp_config.json` with `serverUrl` | [examples/windsurf.md](examples/windsurf.md) |
| Google Antigravity | `~/.gemini/config/mcp_config.json` with `serverUrl`, or the plugin below | [examples/antigravity.md](examples/antigravity.md) |
| Gemini CLI (legacy) | `gemini extensions install https://github.com/LRENZ/agent-planners` | [examples/gemini-cli.md](examples/gemini-cli.md) |
| Any other MCP client | Point it at the server URL; OAuth is discovered from the first 401 | [examples/any-mcp-client.md](examples/any-mcp-client.md) |
| Your own code (REST) | curl, Node or Python | [examples/rest/](examples/rest/curl.md) |

Or one command that finds the clients on your computer and configures them:

```
npx -y https://www.agentplanners.com/downloads/agent-planners-mcp-setup-1.2.0.tgz
```

Node 18 or newer, nothing to install first. It finds Claude Code, Codex, Cursor, VS Code, Windsurf, Google Antigravity and
Claude Desktop on your computer, asks which to set up and how to sign in (OAuth, or an API key kept in an environment
variable of your user — never printed, never written into a client's config file), writes each client's own
configuration with a backup, and checks the connection. `--dry-run` shows what it would change; `--uninstall` removes it.
Inside Agent Planners the same steps are guided at Workspace → Connect your AI agent (MCP).

Sign-in works the same everywhere: the first time, your browser opens the Agent Planners consent page, where a person
in your workspace chooses the workspace and what the agent may do. By default every change the agent proposes waits
for a person to approve it, and some changes — permanent deletes, refunds, publishing, turning spend on — always do.

## Plugins in this repository

| Host | What you get | Manifest |
| :- | :- | :- |
| Claude Code (and the Claude directory) | MCP server + the `using-agent-planners` and `make-video-ads` skills | `.claude-plugin/marketplace.json` → `plugins/claude-code/agent-planners` |
| Codex and the ChatGPT / Codex plugin directory | MCP server + the same skills | `.agents/plugins/marketplace.json` → `plugins/codex/agent-planners` |
| Google Antigravity | MCP server + the same skills | [plugins/antigravity/agent-planners](plugins/antigravity/agent-planners) |
| Gemini CLI (legacy — Antigravity replaced it) | MCP server + `GEMINI.md` context | `gemini-extension.json` (`agy plugin import gemini` converts it) |
| Any MCP client / the MCP Registry | The server by URL | `server.json` |

### Claude Code

```
/plugin marketplace add LRENZ/agent-planners
/plugin install agent-planners@agent-planners
```

Then run `/mcp`, choose `plugin:agent-planners:agent-planners` and sign in. The skill runs as
`/agent-planners:using-agent-planners`, and Claude loads it on its own when a task involves Agent Planners.

### Codex

```
codex plugin marketplace add LRENZ/agent-planners
```

Then run `/plugins` in Codex, open the Agent Planners tab and install the plugin. Codex asks you to sign in when
you install it.

### Google Antigravity

```sh
agy plugin install https://github.com/LRENZ/agent-planners/tree/main/plugins/antigravity/agent-planners
```

Open `/mcp` in the CLI (or Customizations → Installed → MCP Servers in the app), choose the plugin's server and
sign in with OAuth. See the [plugin guide](plugins/antigravity/agent-planners/README.md). To add the server without
the plugin, put this in `~/.gemini/config/mcp_config.json` — Antigravity reads `serverUrl` (or `url`), not `httpUrl`:

```json
{ "mcpServers": { "agent-planners": { "serverUrl": "https://www.agentplanners.com/api/mcp" } } }
```

Antigravity signs in with OAuth only — no API key goes into its file. Guide: https://antigravity.google/docs/mcp

### Gemini CLI

```
gemini extensions install https://github.com/LRENZ/agent-planners
```

Then run `/mcp auth agent-planners` in Gemini CLI and approve in your browser.

### Claude.ai, Claude Desktop and ChatGPT

Add `https://www.agentplanners.com/api/mcp` as a custom connector and sign in. For Claude Desktop there is also a
one-click extension: https://www.agentplanners.com/downloads/agent-planners.mcpb. Step-by-step guides for every host:
https://www.agentplanners.com/docs/mcp-setup.

### Any other MCP client

Point it at `https://www.agentplanners.com/api/mcp`. Clients that support OAuth discover the sign-in on their
own (protected-resource metadata, client ID metadata documents and dynamic client registration are all
supported). A client without OAuth can send an API key instead — `Authorization: Bearer <key>`, created on the
API & MCP page; keep it in an environment variable, never in a file you share.

## Use it

- [Prompts](prompts/README.md) — 24 prompts: read-only reports (cross-channel spend vs. sales, GA4 + Search Console
  weekly, account health on every platform, search-term review, a Typeform responses summary…) and a few that propose
  changes, each marked "queues for approval".
- [Workflow templates](templates/README.md) — weekly report, budget pacing alert, creative fatigue check, tracking audit,
  UTM fix with a dry run, search-term hygiene, account health watch, project plan seed.
- [REST examples](examples/rest/curl.md) — search tools → describe → call with an `Idempotency-Key` → poll a request
  that waits for a person, in curl, Node (`examples/rest/agent-planners-rest.mjs`) and Python
  (`examples/rest/agent_planners_rest.py`).

Every tool name in the guides, prompts and templates exists in the server's catalogue today — `node scripts/check.mjs`
checks them against `scripts/known-tools.json`, which the Agent Planners app generates from its own catalogue.

## What the agent can do

- **Hand over a goal.** `create_task` runs a whole task on Agent Planners' own agent — a weekly review, a budget
  check across channels, a report — and `get_task` returns the result.
- **Call platform tools directly.** Around two thousand typed tools across the connected platforms. When the list
  is large the server shows three instead: `search_tools`, `describe_tool` and `call_tool`.
- **Respect the workspace's limits.** Scopes and platforms chosen on the consent page, approvals, the workspace's
  Forbidden Rules and its credits apply to every call. `describe_permissions` says what a connection can do.

## Documentation and listings

- MCP setup for every client: https://www.agentplanners.com/docs/mcp-setup
- The MCP server: https://www.agentplanners.com/platforms/mcp
- REST API: https://www.agentplanners.com/docs/rest-api
- Calling a platform's own API through Agent Planners: https://www.agentplanners.com/docs/platform-api
- Official MCP Registry: `io.github.LRENZ/agent-planners` (https://registry.modelcontextprotocol.io)
- findmcp.dev: https://findmcp.dev/servers/io-github-lrenz-agent-planners
- Glama: https://glama.ai/mcp/servers/ynvtdngpa6

## Privacy, terms and support

- Privacy policy: https://www.agentplanners.com/privacy
- Terms: https://www.agentplanners.com/terms
- Support: https://www.agentplanners.com/support — hi@agentplanners.com
- OAuth: https://www.agentplanners.com/docs/oauth

To disconnect, remove the connection on the Agent Planners API & MCP page, or remove the server from your host.

## For maintainers

Before tagging a release:

1. Validate: `claude plugin validate .`, `claude plugin validate ./plugins/claude-code/agent-planners` and
   `gemini extensions validate .` must pass. Run `agy plugin validate --strict ./plugins/antigravity/agent-planners`
   for Antigravity. The `validate` workflow also runs `node scripts/check.mjs`: every JSON file parses, every server
   points at the same URL, the skill copies and `GEMINI.md` match, the versions agree, the Codex plugin meets
   OpenAI's listing limits, and the guides, prompts and templates hold no credential and name only real tools.
2. Bump `version` in `plugins/claude-code/agent-planners/.claude-plugin/plugin.json`,
   `plugins/codex/agent-planners/plugin.json`, `plugins/antigravity/agent-planners/plugin.json`,
   `gemini-extension.json` and `server.json` together.
3. Push a tag `vX.Y.Z`. The `publish-mcp-registry` workflow publishes `server.json` to the
   [MCP Registry](https://registry.modelcontextprotocol.io).
4. For OpenAI's plugin directory: `node scripts/build-openai-plugin-zip.mjs` writes
   `dist/agent-planners-openai-plugin.zip` (`plugin.json`, `mcp.json`, `skills/` and `assets/` at the ZIP root) to
   upload at https://platform.openai.com/plugins.

## License

MIT — see [LICENSE](LICENSE).
