---
description: Qualify a lead list against the ICP, then enrich the qualified leads — chains the lead-qualification and lead-enrichment skills with parallel sub-agents.
argument-hint: [path-to-leads.csv]
---

# /outbound-enrichment

Run the two-stage enrichment workflow on a lead list, end to end, using **parallel
sub-agents** at each stage.

## Steps

1. **Get the input.** If a CSV path was provided as an argument, use it. Otherwise, **ask
   the user for a CSV sheet with leads** before doing anything else.
2. **Qualify.** Invoke the **lead-qualification** skill. Spin up parallel batches of
   sub-agents (5–15 leads each) to qualify every lead against the ICP. Append
   `qualification_status` and `qualification_reason`.
3. **Enrich.** Invoke the **lead-enrichment** skill on the `qualified` rows. Spin up
   parallel sub-agents (~7 leads each) using the Apify LinkedIn scrapers to add
   `last_linkedin_post`, `company_size`, `company_description`.
4. **Deliver.** Hand the user a single, fully enriched CSV plus a tally
   (e.g. "82/150 qualified, 82 enriched").

Always run sub-agents **in parallel**, never sequentially.
