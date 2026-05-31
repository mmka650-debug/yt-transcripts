---
name: lead-enrichment
description: Enrich qualified leads with intelligence (last LinkedIn post, company size, company description) using parallel sub-agents and the Apify LinkedIn scrapers. Use after lead-qualification, or whenever a list of leads needs extra data points added for later personalized outreach.
---

# Lead Enrichment

Enrich qualified leads **in parallel** with the data points needed for personalized
outreach, and append them to the CSV.

## Prerequisite: Apify MCP connector

Enrichment relies on the **Apify MCP** connector for LinkedIn (and other hard-to-scrape
sites). See [`connectors/apify.md`](../../connectors/apify.md) for setup. At minimum,
enable a **LinkedIn profile/company scraper** and a **LinkedIn post scraper**.

## Data points to collect (edit for your needs)

For each lead:

- **Last LinkedIn post** — most recent post text (so it can be used as a personalization
  hook). Empty if none.
- **Company size** — employee count / range.
- **Company description** — short company overview.

## Process

1. **Read the input.** Take the (ideally already-qualified) CSV. Work only on
   `qualification_status = qualified` rows unless told otherwise. Count them (`N`).
2. **Plan the batches.** Aim for **5–15 leads per sub-agent** (~7 is a good default).
   For ~70 qualified leads that's ~10 sub-agents of ~7 leads each.
3. **Spin up PARALLEL sub-agents.** Launch the batches **in parallel**. Each sub-agent
   follows [`agents/lead-researcher.md`](../../agents/lead-researcher.md): it uses the
   **Apify LinkedIn scrapers** to fetch the data points and returns a compact per-lead
   summary. Only summaries flow back to the main context.
4. **Aggregate.** Append the new columns to the CSV:
   `last_linkedin_post`, `company_size`, `company_description`.
5. **Deliver.** Output the enriched CSV. This data feeds the **email-personalization**
   skill.

## Output format

The input CSV plus appended columns: `last_linkedin_post`, `company_size`,
`company_description`.

## Prompt that produced this skill (for reference)

> Please spin up 10 parallel sub-agents that enrich seven qualified leads each. They should
> find the lead's last LinkedIn post, the company size and the company description using the
> Apify scraper... add these data points to the CSV sheet.
