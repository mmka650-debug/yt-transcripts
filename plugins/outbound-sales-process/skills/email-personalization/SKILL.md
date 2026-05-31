---
name: email-personalization
description: Write personalized outreach icebreaker messages from enriched lead data using parallel sub-agents. Use after lead-enrichment, when each lead has intelligence (last LinkedIn post, company size, description) that should be turned into a tailored first-touch message.
---

# Email Personalization

Turn enriched lead data into a personalized **icebreaker** per lead, **in parallel**, and
append it to the CSV. (This is the third stage of the full outbound pipeline shown in the
video's opening demo.)

## Inputs

An enriched CSV containing at least `last_linkedin_post`, `company_size`,
`company_description` (produced by the **lead-enrichment** skill).

## Personalization guidance (edit for your voice)

- Lead with a specific, genuine hook from the lead's data — preferably their
  **last LinkedIn post**, otherwise the company description.
- 1–2 sentences, conversational, no fluff, no generic flattery.
- End with a soft, relevant transition (not a hard pitch).
- Never invent facts; if a lead has thin data, write a lighter, company-level opener.

## Process

1. **Read the enriched CSV.** Work on rows that have enrichment data. Count them (`N`).
2. **Plan the batches.** ~5–15 leads per sub-agent.
3. **Spin up PARALLEL sub-agents.** Each follows
   [`agents/email-personalizer.md`](../../agents/email-personalizer.md) and returns one
   icebreaker per assigned lead.
4. **Aggregate.** Append an `icebreaker` column to the CSV.
5. **Deliver.** Output the final CSV with personalized messages and a tally
   (e.g. "wrote 37 icebreaker messages").

## Output format

The enriched CSV plus an appended `icebreaker` column.
