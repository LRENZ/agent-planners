# Budget pacing alert

**For:** knowing early when a Google Ads account will over- or under-spend this month. **Creates an alert rule — queued for approval.**

## Tools

- `google_ads__query_budget_pacing` — month-to-date spend vs. budget, projected month-end, run-rate needed
- `internal__create_alert_rule` — a standing rule that emails when a metric crosses a line
- `internal__list_alert_rules` — check it is not already there

## Steps

1. Run `google_ads__query_budget_pacing` for [account] this month (pass `monthlyBudget` if the account has no account-level budget).
2. Show campaigns UNDER / ON_PACE / OVER and the run-rate needed to land on budget.
3. `internal__list_alert_rules` — skip if a cost rule already exists for the account.
4. Propose `internal__create_alert_rule` with metric `cost`, comparator `gt`, threshold = [daily budget × 1.2], `consecutiveDays: 2`, on [account]. It waits for approval.

## Output

The pacing table and the proposed rule (its id once approved). Thresholds are in the account's own currency.
