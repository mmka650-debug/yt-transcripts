---
description: Full outbound pipeline — qualify, enrich, then personalize a lead list. Chains all three skills with parallel sub-agents (the workflow from the video's opening demo).
argument-hint: [path-to-leads.csv]
---

# /outbound-pipeline

Run the complete three-stage outbound workflow on a lead list using **parallel
sub-agents** at every stage.

## Steps

1. **Get the input.** Use the CSV path if provided, otherwise **ask the user for a leads
   CSV**.
2. **Qualify** — invoke **lead-qualification** (parallel sub-agents, 5–15 leads each).
   Append `qualification_status`, `qualification_reason`.
3. **Enrich** — invoke **lead-enrichment** on qualified rows (parallel sub-agents via Apify
   LinkedIn scrapers). Append `last_linkedin_post`, `company_size`, `company_description`.
4. **Personalize** — invoke **email-personalization** on enriched rows (parallel
   sub-agents). Append `icebreaker`.
5. **Deliver** — one final CSV + tally (e.g. "82/150 qualified, 82 enriched, 37
   icebreakers written").

Always run sub-agents **in parallel**, never sequentially. Keep batches ≤ ~200 leads per
run; split larger lists.
