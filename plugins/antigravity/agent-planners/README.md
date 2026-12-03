# Agent Planners for Google Antigravity

Compare advertising spend, site traffic and store sales across accounts connected to your Agent Planners workspace. For example, ask for Google Ads and Meta spend by currency last week, then compare traffic and Shopify sales for the same dates.

## Install and connect

1. Sign in to [Agent Planners](https://www.agentplanners.com) and connect the accounts you want to analyze.
2. Install this plugin from its GitHub subdirectory:

   ```sh
   agy plugin install https://github.com/LRENZ/agent-planners/tree/main/plugins/antigravity/agent-planners
   ```

3. Open `/mcp` in the Antigravity CLI or open **Customizations → Installed → MCP Servers** in the app. Select the plugin's marketing server, choose **Authenticate**, and approve the workspace and scopes in your browser.
4. Ask “Which accounts can I read, and which changes need approval?” The assistant can use `describe_permissions` to check access before calling a platform tool.

## Included skills

- `/using-agent-planners` helps you find a platform tool, request a report and retrieve it when ready.
- `/make-video-ads` guides creative research and production. Rendering locally needs local media tools. Upload and publishing steps depend on your workspace permissions.

The plugin connects to the hosted MCP endpoint over HTTPS. Tool availability depends on the connected accounts and granted scopes. Workspace credits apply to metered calls. Proposed changes require human approval by default, and higher-risk operations always require approval.

[Setup guide](https://www.agentplanners.com/docs/mcp-setup) · [Privacy](https://www.agentplanners.com/privacy) · [Support](https://www.agentplanners.com/support)
