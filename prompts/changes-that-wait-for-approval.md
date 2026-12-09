# Prompts that propose changes

Every change below is **queued for approval**: the agent's call returns a `requestId` and a review link, and nothing is applied until a person in your workspace approves it — unless an admin set your connection to apply ordinary changes at once. Over Claude, Codex, Cursor and other AI hosts, permanent deletes, publishing, access changes and turning spend on wait for a person in every case. Poll with `raw_request_status`, or check API & MCP → Write approvals.

Ask for a dry run first where the tool has one: it shows the before → after and applies nothing.

1. **Fix UTM suffixes (dry run first)** — queues for approval
   > Read the final URL suffix of every enabled campaign in [Google Ads account] (`google_ads__get_tracking`). For campaigns with no `utm_source`, propose `utm_source=google&utm_medium=cpc&utm_campaign=[campaign name]` and run `google_ads__update_tracking` with `dryRun: true`. Show me the before → after table; only after I say so, send it without `dryRun`.

2. **Add negative keywords from the search-term review** — queues for approval
   > From the search terms of [campaign] in the last 30 days (`google_ads__query_search_terms`), pick the terms with spend and no conversions that are clearly irrelevant, show me the list, and after I confirm add them as exact-match negatives with `google_ads__mutate_negative_keywords`.

3. **Pause what is not working** — queues for approval
   > In [Google Ads account], find enabled campaigns that spent more than [amount] in the last 14 days with zero conversions (`google_ads__query_campaigns`). Show them, then propose pausing them with `google_ads__mutate_campaign_status`.

4. **An alert instead of a daily check** — queues for approval
   > Create an alert rule with `internal__create_alert_rule` that emails me when CPA on [Google Ads account] is above [amount] for 2 days in a row, and another that emails me if any of my ad accounts is suspended or needs verification (`account_suspended`, `verification_required`).

5. **A weekly report on a schedule** — queues for approval
   > Create a schedule with `internal__create_schedule`: every Monday at 09:00 [time zone], "Read-only weekly cross-channel report: spend, conversions, CPA and ROAS by platform vs. the previous week, top 5 movers", emailed to [address].

6. **Plan a launch as a project** — queues for approval
   > Create a project with `projects__create` for the [product] launch from [start date] to [end date] on [platforms], budget [amount], KPI [target CPA or ROAS]. Generate a plan with `projects__generate_plan` and show it to me before anything is activated.
