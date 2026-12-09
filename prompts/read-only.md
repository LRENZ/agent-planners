# Read-only prompts

These read data and write a report. They change nothing on any platform. Each one names the tools the agent will most likely call; if a tool is not connected in your workspace, the agent says so.

## Start here

1. **What can you reach?**
   > Call `describe_permissions` and `list_accounts`. Tell me the workspace, whether changes wait for approval, and each connected platform with its number of accounts. Change nothing.

2. **Account health on every platform**
   > Check the health of every connected ad account with each platform's account-health tool (for example `google_ads__get_account_health`, `meta_ads__get_account_health`, `bing_ads__get_account_health`). One table: platform, account, status, anything that needs attention (suspension, verification, billing, disapproved ads). Change nothing.

## Performance

3. **Cross-channel spend vs. sales**
   > For the last 7 complete days, read spend by campaign from Google Ads (`google_ads__query_campaigns`) and Meta (`meta_ads__insights`, level campaign), and orders and revenue from Shopify (`shopify__sales_summary`). Report spend per platform in each account's own currency (never add currencies together), total revenue, and blended ROAS per currency. Name the account and dates behind every number.

4. **GA4 + Search Console weekly**
   > Compare the last 7 complete days with the 7 before: sessions, engaged sessions and key events by default channel group from GA4 (`ga4__run_report`), and clicks, impressions, CTR and average position from Search Console (`gsc__query_search_analytics`). List the 10 queries that gained and lost the most clicks.

5. **Budget pacing this month**
   > For [Google Ads account], run `google_ads__query_budget_pacing` for this month. Which campaigns are under or over pace, what is the projected month-end spend, and what daily run-rate would land on budget?

6. **Search-term review**
   > Read the search terms of [Google Ads account] for the last 30 days (`google_ads__query_search_terms`). Group them by intent, flag terms with spend and no conversions, and suggest negative keywords with match types — as a list only, change nothing.

7. **Creative fatigue on Meta**
   > Run `meta_ads__query_creative_fatigue` on [Meta ad account] for the last 14 days. Which ads are FATIGUED or on WATCH, and what signals (CTR decay, frequency, CPM rise) put them there?

8. **Ad policy check**
   > List disapproved or limited ads with the policy reason on Google Ads (`google_ads__query_ad_policy`) and Meta (`meta_ads__query_ad_policy`) for [accounts].

9. **What changed in the account?**
   > Read the change history of [Google Ads account] for the last 14 days (`google_ads__query_change_history`) and summarise who changed what, grouped by campaign.

## Tracking and measurement

10. **Conversion tracking audit**
    > For [Google Ads account], run `google_ads__diagnose_conversion_actions` and compare its conversion actions with the key events in [GA4 property] (`ga4__list_key_events`). Which actions record nothing, double count, or have no GA4 counterpart?

11. **Tag Manager review**
    > List the tags and triggers in the default workspace of [GTM container] (`gtm__list_tags`, `gtm__list_triggers`) and the live version (`gtm__list_versions`). Flag paused tags, tags with no firing trigger and duplicate GA4 configuration tags.

12. **Current tracking templates and UTM suffixes**
    > Read the tracking template, final URL suffix and custom parameters of every enabled campaign in [Google Ads account] (`google_ads__get_tracking`, level campaign). Which campaigns have no UTM source or medium?

## CRM, email, forms and research

13. **Which channels bring deals**
    > From HubSpot, break new contacts of the last 90 days down by original source (`hubspot__contact_source_breakdown`) and deals by source (`hubspot__deal_attribution`). Which channels bring contacts that become deals?

14. **Email results**
    > Summarise Klaviyo campaign and flow results for the last 30 days (`klaviyo__campaign_report`, `klaviyo__flow_report`): sends, open and click rates, revenue. Rates are fractions — show them as percentages.

15. **Typeform responses summary**
    > List my Typeform forms (`typeform__list_forms`). For [form], give the completed, partial and started counts for the last 30 days (`typeform__response_counts`), then summarise the answers to the multiple-choice questions (`typeform__list_responses`). No respondent names or emails.

16. **Landing page behaviour**
    > For [Clarity project], show the pages with the most rage clicks, dead clicks and quick backs in the last 3 days (`clarity__page_insights`). Which of them get paid traffic?

17. **Market research**
    > Search the web (`internal__web_search`) for [competitor] product launches and pricing changes in the last 30 days, with a source link for every claim.

## Hand over the whole job

18. **A weekly review as a task**
    > Start a task with `create_task`: "Read-only weekly performance review of all connected ad accounts: spend, conversions, CPA and ROAS vs. the previous week, the 5 biggest movers, and anything that needs attention." Poll `get_task` until it is completed and show me the report.
