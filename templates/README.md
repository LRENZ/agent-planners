# Ad-ops workflow templates

Each template is a repeatable job for an MCP client connected to Agent Planners: what it is for, the tools it uses (real tool names — the agent can read their arguments with `describe_tool`), the steps, the output, and what needs approval. Paste a template into your agent and fill in the brackets, or turn it into a skill with `internal__sync_skills` so your whole workspace can reuse it.

| Template | Changes anything? |
| :- | :- |
| [Weekly cross-channel report](weekly-report.md) | No — read-only |
| [Budget pacing alert](budget-pacing-alert.md) | Creates an alert rule (queued for approval) |
| [Creative fatigue check](creative-fatigue-check.md) | No — read-only |
| [Tracking audit](tracking-audit.md) | No — read-only |
| [UTM fix with a dry run](utm-fix-dry-run.md) | A Google Ads tracking change (dry run first, then queued for approval) |
| [Search-term hygiene](search-term-hygiene.md) | Negative keywords (queued for approval) |
| [Account health watch](account-health-watch.md) | Creates alert rules (queued for approval) |
| [Project plan seed](project-plan-seed.md) | Creates a project (queued for approval) |

Rules every template follows:

- Read before writing, and name the account and the date range behind every number.
- Never add amounts in different currencies together.
- Use `dryRun: true` where a tool offers it and show the before → after first.
- A change returns a `requestId` when it waits for a person; check it with `raw_request_status`.
