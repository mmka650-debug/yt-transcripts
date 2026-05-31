# outbound-sales-process (Claude Cowork plugin)

A parallel sub-agent outbound sales pipeline, recreated from the video
**["Build Agent Teams within Claude Cowork in 17 min"](https://youtu.be/A6RbawFHC80)**.

It qualifies, enriches, and personalizes leads at scale by spinning up **parallel
sub-agents** — each working in isolation and returning only summaries, so the main context
stays lean and the work runs fast.

## What's inside

```
outbound-sales-process/
├── .claude-plugin/plugin.json   # plugin manifest
├── skills/
│   ├── lead-qualification/SKILL.md     # filter leads against ICP
│   ├── lead-enrichment/SKILL.md        # add LinkedIn post / size / description (Apify)
│   └── email-personalization/SKILL.md  # write icebreakers from enriched data
├── agents/
│   ├── lead-qualifier.md        # sub-agent: qualify a batch of leads
│   ├── lead-researcher.md       # sub-agent: enrich a batch via Apify scrapers
│   └── email-personalizer.md    # sub-agent: write icebreakers
├── commands/
│   ├── outbound-enrichment.md   # /outbound-enrichment  (qualify → enrich)
│   └── outbound-pipeline.md     # /outbound-pipeline     (qualify → enrich → personalize)
└── connectors/
    └── apify.md                 # Apify MCP setup for LinkedIn scraping
```

## How the pieces relate

- **Skills** = a repeatable way of doing one bulk task. Each skill tells Claude to spin up
  **parallel** sub-agents and points at the matching **agent** file for per-sub-agent
  instructions.
- **Agents** = the instructions a single sub-agent follows on its small batch, returning
  only a compact summary.
- **Commands** = slash commands that chain skills in sequence into a full workflow.
- **Connector** = Apify MCP, giving sub-agents LinkedIn (and other) scrapers.

## Usage

1. Install the plugin (Plugins → `+` → Upload plugin, or publish to GitHub for a shareable
   link).
2. Set up the **Apify** connector (`connectors/apify.md`) if you'll enrich.
3. Run a command:
   - `/outbound-enrichment leads.csv` — qualify, then enrich.
   - `/outbound-pipeline leads.csv` — qualify, enrich, then personalize.
   (Or just ask in plain language — the skills trigger on matching tasks.)

## Customize

- Edit the **ICP criteria** in `skills/lead-qualification/SKILL.md` and
  `agents/lead-qualifier.md`.
- Edit the **data points** in `skills/lead-enrichment/SKILL.md` and
  `agents/lead-researcher.md`.
- Edit the **voice/rules** in `skills/email-personalization/SKILL.md` and
  `agents/email-personalizer.md`.

## The one rule that makes it work

Always tell Claude to spin up **parallel** sub-agents and how many leads each handles
(5–15 is the sweet spot; keep total runs ≤ ~200). Omitting "parallel" makes it run
sequentially — or skip sub-agents entirely.
