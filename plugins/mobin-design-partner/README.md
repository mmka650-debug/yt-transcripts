# mobin-design-partner (Claude Code / Cowork plugin)

Turn Claude into a **design research partner, strategist, and critic** by connecting the
**Mobin** UI library (600k+ real screens) and **Figma** via MCP. Recreated from a video on
connecting Mobin to Claude Code.

## What's inside

```
mobin-design-partner/
├── .claude-plugin/plugin.json
├── skills/
│   ├── moodboard-builder/SKILL.md   # gather N Mobin refs → Figma mood board
│   ├── design-analysis/SKILL.md     # what works & why + cross-domain inspiration → Figma
│   ├── concept-generator/SKILL.md   # original concept mockup (e.g. iPhone 16 frame)
│   └── design-critique/SKILL.md     # critique your design vs Mobin premium examples
├── commands/
│   ├── design-research.md           # /design-research  (moodboard → analysis → concept)
│   └── design-critique.md           # /design-critique  (roast my design)
└── connectors/
    ├── mobin.md                     # Mobin MCP setup (paid plan, api.mobin.com/mcp)
    └── figma.md                     # Figma MCP setup (optional but recommended)
```

## Setup

1. **Connect Mobin** — `connectors/mobin.md` (paid Mobin plan; Customize → Connectors → `+`
   → custom connector → URL `api.mobin.com/mcp` → Connect → authenticate).
2. **Connect Figma** — `connectors/figma.md` (optional; without it, output comes back
   inline instead of being placed in a Figma file).
3. Sanity check: *"connect the Mobin MCP and tell me all the things I can use it for."*

## Usage

**Research a screen** (mood board → analysis → original concept):
```
/design-research fitness signup
```
**Critique your own design** against premium Mobin examples:
```
/design-critique  (then export/paste your design)
```
Or just ask in plain language — the skills trigger on matching design tasks.

## Two workflows, from the video

- **Workflow A — research & concept:** mood board of 10 fitness signup screens → "what
  works best and why" + non-fitness inspiration → an original iPhone-16 concept built on
  tried-and-tested patterns.
- **Workflow B — critique:** export a landing page → detailed, per-section critique against
  Mobin's premium landing pages, with better references and an offer to mock up a revised
  hero side-by-side.

The pattern: Claude does the research and collates references + analysis into one place
(Figma); you, the designer, decide what to keep.
