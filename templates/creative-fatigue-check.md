# Creative fatigue check

**For:** finding Meta ads that are wearing out before performance drops. **Changes nothing.**

## Tools

- `meta_ads__query_creative_fatigue` — a 0–100 fatigue score per ad from CTR decay, frequency and CPM rise (FRESH / WATCH / FATIGUED)
- `meta_ads__insights` — the ad's own numbers for context

## Steps

1. Run `meta_ads__query_creative_fatigue` on [ad account] with `days: 14` (narrow with `campaignId` or `adsetId` if asked).
2. For each FATIGUED or WATCH ad: frequency, CTR now vs. at the start, CPM change, spend in the window.
3. Suggest what to do (new creative, wider audience, lower frequency) — as recommendations only.

## Output

A ranked table (ad, score, status, signals, spend) and the recommendations. Pausing or replacing an ad is a separate request that waits for approval.
