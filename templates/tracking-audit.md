# Tracking audit

**For:** making sure conversions are counted once, everywhere. **Changes nothing.**

## Tools

- `google_ads__diagnose_conversion_actions` — Google Ads conversion actions that record nothing, double count or are misconfigured
- `ga4__list_key_events` — the property's key events
- `gtm__list_tags`, `gtm__list_triggers`, `gtm__list_versions` — what the container fires and what is live
- `google_ads__get_tracking` — tracking templates and final URL suffixes

## Steps

1. `google_ads__diagnose_conversion_actions` on [Google Ads account] for the last 30 days.
2. `ga4__list_key_events` on [GA4 property]; match them to the Google Ads actions by name and source.
3. `gtm__list_tags` and `gtm__list_triggers` on [container]: paused tags, tags with no firing trigger, two GA4 configuration tags, conversion tags without a consent check. `gtm__list_versions`: is the workspace ahead of the live version?
4. `google_ads__get_tracking` at level campaign: campaigns with no UTM parameters.

## Output

One table per system and a short list of fixes in priority order. Fixes in Tag Manager stay in a draft workspace; publishing waits for a person.
