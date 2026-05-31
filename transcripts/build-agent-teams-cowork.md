# Build Agent Teams within Claude Cowork in 17 min

- **Source:** https://youtu.be/A6RbawFHC80
- **Published:** 2026-03-04
- **Topic:** Using sub-agents in Claude Cowork to bulk-process tasks in parallel and run
  autonomous multi-step workflows, then packaging those workflows into a shareable
  plugin (skills + agent docs + commands + connectors).

## Summary of what the video teaches

1. **Why agents matter** — Without sub-agents, Cowork has a single agent that processes
   tasks sequentially, bloating the context window and running slowly. Sub-agents run in
   *parallel*, each in an isolated context, returning only a summary to the main agent.
   This keeps the main context lean and can be dramatically faster.

2. **Worked example (the opening demo)** — A list of 150+ marketing agencies from Apollo
   was run through a 3-stage pipeline:
   - **Qualify:** 15 parallel sub-agents qualified 150 leads against an ICP (marketing
     agency, provides SEO services, US-based) using web search → 82 qualified in ~2 min.
   - **Enrich:** 18 sub-agents (17 lead researchers + 1 LinkedIn scraper) added
     qualification status + lead intelligence to the CSV.
   - **Personalize:** 17 sub-agents wrote 37 personalized icebreaker outreach messages
     from the enriched data.

3. **Packaging** — Each bulk task is saved as a **skill**; the per-sub-agent instructions
   live in **agent.md** files referenced by the skill; multiple skills are chained with a
   **command** (slash command); everything is bundled into a **plugin** that can be
   exported as a zip or published to GitHub and shared with a team.

4. **Key prompting rule** — You must *explicitly* tell Claude to "spin up N **parallel**
   sub-agents," and how many leads/tasks each handles. Without "parallel" it may run them
   sequentially (slow) or not use sub-agents at all. Best batch size observed: 5–15
   tasks per sub-agent; overall batches of ~100–200 work best.

5. **Sub-agents vs. agent teams** — Cowork sub-agents are *isolated* (no inter-agent
   communication); Claude Code's multi-agent *teams* can communicate toward a shared
   goal/to-do list (Anthropic used a team to build a C compiler in 2 weeks). Teams suit
   shared-goal engineering work; isolated sub-agents suit most office/marketing/sales/
   support tasks and use fewer tokens.

6. **Connectors** — The enrichment step uses the **Apify MCP** connector to access
   scrapers (LinkedIn profile/post scrapers, etc.) for sites Claude can't reach directly.

## Limitations called out

- Sub-agents still consume a lot of tokens — the Claude Max plan is recommended.
- Large bulk jobs (>~200) get slow/complicated/expensive; for big, non-human-in-the-loop
  workloads a platform like n8n or Make.com is still better.

## Raw transcript

> Most people prompt Claude the same thing over and over again because they don't know how
> to use agents yet. With agents in Claude Cowork, we can now bulk process dozens of tasks
> in parallel and run full multi-step workflows autonomously. So, in this video, I'll show
> you how agents work in Claude Cowork, show you demos and examples of how to use them, and
> show you how to set them up from scratch to automate your workflows.
>
> [... full pipeline demo: 150 leads from Apollo → 15 parallel sub-agents qualify (82
> qualified, ~2 min) → 18 sub-agents enrich → 17 sub-agents write 37 icebreakers; all in
> one chat. Each bulk task can be saved as a skill, chained via commands, with per-agent
> instructions in an agents tab, and bundled into a shareable plugin ...]
>
> [... explanation of skills / commands / connectors / agents; sub-agents run in parallel,
> each isolated, returning only a summary so the main context stays lean; ~100x theoretical
> speedup; new use cases: bulk ad variations, bulk SEO/product descriptions, bulk email
> personalization, analyzing thousands of transcripts, SEO audits ...]
>
> [... sub-agents (Cowork, isolated) vs multi-agent teams (Claude Code, can communicate);
> Anthropic built a C compiler in 2 weeks with a team; teams for shared-goal engineering,
> isolated sub-agents for most office work and cheaper on tokens ...]
>
> [... limitations: high token use → Max plan recommended; batches of 100–200 best; large
> non-human-in-the-loop bulk jobs better on n8n / Make.com ...]
>
> [... live build: qualification prompt → enrichment prompt (with Apify MCP setup) → one
> prompt to generate a plugin containing two skills + two agent.md files, then a command
> to chain them; export as zip or publish to GitHub; trigger via /outbound-enrichment ...]

*(The verbatim prompts spoken/typed in the video are extracted in [`PROMPTS.md`](../PROMPTS.md).
This is a cleaned transcript supplied by the user; the bracketed sections condense the
narration between the key prompts.)*
