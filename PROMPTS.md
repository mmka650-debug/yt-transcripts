# Prompts from "Build Agent Teams within Claude Cowork in 17 min"

Source: https://youtu.be/A6RbawFHC80

These are the prompts demonstrated in the video, transcribed as spoken/typed. Each one is
also baked into the reusable plugin under
[`plugins/outbound-sales-process/`](plugins/outbound-sales-process/).

---

## 1. Lead qualification (ad-hoc prompt)

> I want to qualify these leads against my ICP criteria. My ICP criteria are that we only
> work with marketing agencies who provide SEO services and are based in the US. Please
> spin up **15 parallel sub-agents** that each research 10 leads in this list and make sure
> they're qualified leads. Based on the summaries you get back, you deliver an updated CSV
> sheet and add a column with the qualification status.

**Why it's worded this way:** explicitly saying "parallel sub-agents" (and how many leads
each handles) is what forces parallel execution. Without it, Claude may run sub-agents
sequentially or not at all.

→ Packaged as the **lead-qualification** skill + **lead-qualifier** agent.

---

## 2. Lead enrichment (ad-hoc prompt)

> Please spin up **10 parallel sub-agents** that enrich seven qualified leads each. They
> should find the lead's last LinkedIn post, the company size and the company description
> using the Apify scraper — specifically the LinkedIn scrapers — to get these details. And
> then you should add these data points to the CSV sheet so we can later use that data for
> personalized outreach.

**Note:** requires the **Apify MCP** connector (see `connectors/apify.md`). Best batch
size observed: 5–15 leads/tasks per sub-agent.

→ Packaged as the **lead-enrichment** skill + **lead-researcher** agent.

---

## 3. Save the workflow as a skill (one-liner)

> Please save this as a skill.

The built-in skill-creator captures the steps so you don't have to re-give the
instructions next time.

---

## 4. Build the whole plugin from a prompt

> Please create a new plugin that's called "Ben's outbound sales process." Inside of that
> plugin, I want to create one skill for the exact way we did the lead qualification and
> call it "Ben's lead qualification skill." Make sure to also create an `agent.md`, and the
> skill should refer to the `agent.md` instructions on what the agents need to do. Also,
> create a skill for the exact way we did the enrichment process and call it "Ben's
> enrichment skill." In that one, also make sure to create a separate `agent.md` for the
> enrichment process. In both of these skills, it should clearly be instructed to spin up
> **parallel batches of sub-agents** just like we did in the task above. All of these new
> documents and files should be stored in the same plugin.

---

## 5. Add a command that chains the skills

> Also, please create a `command.md` where I can trigger both of these skills in sequence
> when I trigger a slash command called **outbound-enrichment**. This command should ask
> the user for a CSV sheet with leads and it should then automatically use the lead
> qualification skill and the lead enrichment skill in sequence to deliver a fully enriched
> CSV to the user at the end.

→ Packaged as the **/outbound-enrichment** command. (The opening demo also shows a fuller
**/outbound-pipeline** command that adds an email-personalization stage.)

---

## 6. Export / share the plugin

> [If no "Install" button appears] ...just ask it to give you the plugin as a zip file.

Then: Plugins → `+` → **Upload plugin**, drag in the zip. Plugins can also be published to
GitHub for a versionable, shareable link.
