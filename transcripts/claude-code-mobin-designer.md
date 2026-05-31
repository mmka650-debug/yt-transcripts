# Turn Claude Code into a Master Designer & Strategist (Mobin MCP)

- **Source:** (second video supplied by the user)
- **Topic:** Connecting **Mobin** (the world's largest UI/UX reference library, 600k+
  screens) to Claude Code via MCP — plus a **Figma** MCP — to turn Claude into a design
  research partner, strategist, and design critic.

## Summary of what the video teaches

1. **What Mobin is** — A huge searchable collection of real UIs from top apps/websites
   (Booking.com, Duolingo, Disney+, Tesla, Strava, Gym Shark, Peloton, Tonal...). You can
   browse whole apps, individual screens, UI elements, and full **flows** (e.g. an entire
   onboarding flow). Great for seeing "what works" and building mood boards. Flows are
   especially reusable: two fitness apps may differ visually but share similar flows.

2. **Connect the Mobin MCP** — Requires a **paid Mobin plan**. In Claude: **Customize →
   Connectors → `+` → Add custom connector**, name it **mobin**, server URL
   **`api.mobin.com/mcp`**, **Connect**, then **authenticate**. (Setup page:
   `mobin.com/mcp`; works with Claude Code, Cursor, Codex, v0, etc.) Then ask: *"connect
   the Mobin MCP and tell me all the things I can use it for."* It can: find UI patterns,
   compare designs across apps, gather references for a feature, target a specific platform
   (iOS/web), search, and return inline previews.

3. **Workflow A — Research / mood board / concept:**
   - Generate a **mood board** in Figma from N Mobin examples of a specific screen
     (e.g. 10 fitness-app signup screens). (Figma MCP also connected, so output goes
     straight into a Figma file; without it, references just come into the chat.)
   - Ask Claude (as a designer) **what works best and why**, and to pull **cross-domain
     inspiration** (non-fitness apps with similar signup/welcome screens).
   - Have it **write its analysis + feedback into Figma**, organized. (Example verdicts:
     Strava — real people not models, high-contrast orange CTA; Gym Shark — strong brand
     voice, single clear CTA; Peloton — dark cinematic, three social sign-ins, low
     friction. Winning pattern: "show people, not mascots; reduce friction without going
     cold." Non-fitness lesson: restraint / minimalism, or a sense of urgency.)
   - **Generate an original concept** from the examples + analysis, in a chosen frame
     (iPhone 16). A tried-and-tested flow → a solid starting mockup.

4. **Workflow B — Design critique ("roast"):**
   - Export your own design (e.g. a course landing page) from Figma into Claude Code and
     ask for a **detailed critique compared against Mobin's premium examples**, with better
     reference examples per section. Example feedback: cohesive on-trend color, but hero
     undersized; "one tier below premium due to layout/proportions/pacing, not taste."
     Per-section notes (hero sizing/voice, headline color/size, trailer feels
     disconnected) each backed by Mobin references. It can even offer to mock up a revised
     hero side-by-side in Figma.

5. **The point** — Claude becomes your design partner/strategist: it does the research,
   collates references into one place (Figma), and gives analysis/critique; you, the
   designer, review and decide what to keep.

## Raw transcript

> In today's video, I'm going to show you guys how to turn Claude Code into a master
> designer and a strategist. To do this, we are going to be connecting Mobin using an MCP...
>
> [... Mobin overview: 600k+ UIs from top apps; browse apps, screens, UI elements, and full
> flows; search by category; great for inspiration and mood boards ...]
>
> [... connect the Mobin MCP at mobin.com/mcp (paid plan); Claude → Customize → Connectors →
> + → Add custom connector → name "mobin", URL api.mobin.com/mcp → Connect → authenticate;
> ask it what it can do: find UI patterns, compare designs, gather references, target
> platform, search, inline previews ...]
>
> [... "I'm working on a fitness app. Generate me a Figma file with 10 different examples of
> different apps from Mobin and their initial signup screen. Make me a mood board." (Figma
> MCP also connected, so it builds the Figma file directly) ...]
>
> [... "Can you tell me what seems to work best between all of these and why?" + ask for
> non-fitness inspiration and welcome screens; "Add this into Figma with your feedback of
> what works and what doesn't. Add your analysis and organize accordingly." → verdicts on
> Strava / Gym Shark / Peloton; winning pattern: show people not mascots, reduce friction
> without going cold; non-fitness = restraint / urgency ...]
>
> [... "Generate me our own concept for our own one now, using these examples and other
> common practices from Mobin. Also use our analysis of what works best. Use iPhone 16
> frame." → an original welcome-screen mockup built automatically ...]
>
> [... critique workflow: export the Future Designer course landing page from Figma → "Give
> me detailed feedback on my course landing page. Use comparisons from Mobin's library of
> landing pages. Find me better examples for sections and overall critique my design in line
> with the premium designs that are on Mobin." → cohesive color but undersized hero, "one
> tier below premium," per-section references; offers a side-by-side revised hero in Figma ...]

*(The verbatim prompts are extracted in [`PROMPTS.md`](../PROMPTS.md). Bracketed sections
condense narration between the key prompts; this transcript was supplied by the user.)*
