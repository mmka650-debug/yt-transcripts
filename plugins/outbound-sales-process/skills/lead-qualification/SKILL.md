---
name: lead-qualification
description: Qualify a list of leads against an Ideal Customer Profile (ICP) using parallel sub-agents. Use whenever you are given a CSV or list of companies that must be filtered against ICP criteria (industry, services offered, location, size, etc.) and the result needs a qualification status per lead.
---

# Lead Qualification

Qualify a raw lead list against the ICP **in parallel** and return an updated CSV with a
qualification verdict and reason for every lead.

## ICP criteria (edit these for your business)

A lead qualifies only if **all** of the following are true:

1. **Industry/type:** the company is a marketing agency.
2. **Service:** the company provides **SEO services**.
3. **Location:** the company is **based in the US**.

> Update this list to match your own ICP. Keep each criterion objective and checkable via
> web search so a sub-agent can verify it.

## Process

1. **Read the input.** Accept a CSV (or list) of leads. Confirm the company-name and
   website/domain columns. Count the total number of leads (`N`).
2. **Plan the batches.** Aim for **5–15 leads per sub-agent**. For ~150 leads that means
   ~15 sub-agents of ~10 leads each. Never exceed ~200 leads in one run — split larger
   lists into multiple runs.
3. **Spin up PARALLEL sub-agents.** Launch the batches **in parallel, not sequentially**
   (this is essential — sequential runs are far slower). Each sub-agent follows the
   instructions in [`agents/lead-qualifier.md`](../../agents/lead-qualifier.md): it uses
   web search to verify each of its leads against every ICP criterion and returns a compact
   summary (qualified yes/no + one-line reason per lead). **Do not** dump full research
   back into the main context — only the summaries.
4. **Aggregate.** Collect the summaries and append two columns to the CSV:
   - `qualification_status` — `qualified` or `not_qualified`
   - `qualification_reason` — short justification (which criteria passed/failed)
5. **Deliver.** Output the updated CSV and a one-line tally
   (e.g. "82 of 150 leads qualified").

## Output format

The original CSV, unchanged, plus two appended columns: `qualification_status`,
`qualification_reason`.

## Prompt that produced this skill (for reference)

> I want to qualify these leads against my ICP criteria... Please spin up 15 parallel
> sub-agents that each research 10 leads in this list... deliver an updated CSV sheet and
> add a column with the qualification status.
