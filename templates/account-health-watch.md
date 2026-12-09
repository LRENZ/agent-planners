# Account health watch

**For:** hearing about a suspended account, a verification request or disapproved ads the day it happens. **Creates alert rules — queued for approval.**

## Tools

- `google_ads__get_account_health`, `meta_ads__get_account_health`, `bing_ads__get_account_health`, `tiktok_ads__get_account_health`, `linkedin_ads__get_account_health` — today's status, verification, billing and policy findings
- `internal__create_alert_rule` — status rules: `account_suspended`, `verification_required`, `disapproved_ads`, `account_issue`
- `internal__list_alert_rules`

## Steps

1. Read the health of every connected ad account and report anything that is not healthy.
2. `internal__list_alert_rules` to skip accounts that already have status rules.
3. For each remaining account, propose `internal__create_alert_rule` with metric `account_suspended` (and `verification_required` where the platform offers it), comparator `gt`, threshold `0`.

## Output

A health table now, and one rule per account so the next problem arrives by email.
