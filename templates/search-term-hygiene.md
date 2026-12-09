# Search-term hygiene

**For:** cutting wasted Google Ads spend on irrelevant searches. **Adds negative keywords — queued for approval.**

## Tools

- `google_ads__query_search_terms` — the actual searches that triggered ads
- `google_ads__mutate_negative_keywords` — adds negatives to a campaign (`terms: [{ text, matchType }]`)

## Steps

1. `google_ads__query_search_terms` on [account] for the last 30 days (`minCostMicros` to skip tiny spend).
2. Group the terms by intent. Flag terms with spend and zero conversions that do not match what the campaign sells.
3. Show the proposed negatives per campaign with match type and the spend they would have saved.
4. After the person confirms, call `google_ads__mutate_negative_keywords` per campaign. It waits for approval.

## Output

A table: term, campaign, cost, clicks, conversions, proposed negative and match type — then the `requestId` of each change.
