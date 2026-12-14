# Partner trial reporting

Use https://webmailagent.com/?utm_source=linkedin&utm_medium=influencer&utm_campaign=sejal_trial for LinkedIn.

In GA4 Traffic acquisition filter Session campaign to `sejal_trial` and select
`mailagent_key_requested` under Event count. Sessions and CTA clicks can
include repeat visits. Browser blocking may prevent collection.

Run `node scripts/campaign-report.mjs` with a read-only DATABASE_URL for the
target database. This reports distinct new teams, those that created an inbox,
and those currently on Pro. Inbox creation does not prove a completed test.
No individual emails or tokens are printed.

The direct landing → key form path carries only the allowlisted tags. The
verification token retains attribution across devices. Indirect navigation
can lose tags. Forwarded links and self-reported campaign values can inflate
counts. Audit writes are best effort and subject to retention. Use the counts
as estimates, never as a basis for automatic payouts.
