# Weekly cross-channel report

**For:** a Monday summary of paid media and sales. **Changes nothing.**

## Tools

- `list_accounts` — which accounts exist
- `google_ads__query_campaigns`, `meta_ads__insights`, `bing_ads__report` (if connected) — spend, clicks, conversions by campaign
- `ga4__run_report` — sessions and key events by default channel group
- `shopify__sales_summary` — orders and revenue (if a store is connected)
- `internal__draft_report` (inside a task) or your client's own writing

## Steps

1. `list_accounts`; pick every connected ad account, the GA4 property and the store for [brand].
2. Read the last 7 complete days and the 7 days before, per account.
3. Per platform: spend, clicks, conversions, CPA, ROAS — in the account's own currency.
4. GA4: sessions and key events by channel; Shopify: orders, revenue, AOV.
5. Top 5 movers (largest change in spend or conversions), and anything odd (spend with no conversions, a tracking gap).

## Output

A one-screen summary, a table per platform, the movers, and a "needs attention" list. Every number names its account and dates.

## Run it every week

Ask the agent to create a schedule (`internal__create_schedule`, cron `0 9 * * 1`) with this template as the goal — the schedule waits for approval once.
