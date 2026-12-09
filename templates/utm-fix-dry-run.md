# UTM fix with a dry run

**For:** adding missing UTM parameters to Google Ads campaigns safely. **A tracking change: dry run first, then queued for approval.**

## Tools

- `google_ads__get_tracking` — the current tracking template, final URL suffix and custom parameters
- `google_ads__update_tracking` — edits them in bulk; `dryRun: true` lets Google validate the change and applies nothing

## Steps

1. `google_ads__get_tracking` on [account], level `campaign`, for the enabled campaigns.
2. List the campaigns whose final URL suffix has no `utm_source` / `utm_medium`.
3. Run `google_ads__update_tracking` with `level: "campaign"`, the campaign `ids`, `finalUrlSuffixSet: { "utm_source": "google", "utm_medium": "cpc" }` and `dryRun: true`. Existing parameters are kept; only the named ones are added or changed.
4. Show the before → after table. Only when the person says so, send the same call without `dryRun` and with an `idempotencyKey`. It waits for approval unless the connection applies changes at once.

## Output

The before → after table, then the `requestId` (or the applied result) and a read-back with `google_ads__get_tracking`.
