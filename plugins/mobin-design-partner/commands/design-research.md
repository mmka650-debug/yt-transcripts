---
description: Full design-research workflow — build a Mobin mood board, analyze what works, then generate an original concept. Chains moodboard-builder, design-analysis, and concept-generator.
argument-hint: [app-type] [screen] (e.g. "fitness signup")
---

# /design-research

Run the end-to-end design-research workflow for a given app type and screen.

## Steps

1. **Gather inputs.** If not provided as arguments, ask for: app type/category, the target
   screen or flow, how many examples (default 10), and the device frame for the final
   concept (default iPhone 16).
2. **Mood board** — invoke **moodboard-builder**: pull N Mobin references for that screen
   and lay them out in a Figma mood board.
3. **Analysis** — invoke **design-analysis**: rate what works best and why, name the
   winning pattern, add cross-domain (other-category) inspiration, and write it all into
   Figma, organized.
4. **Concept** — invoke **concept-generator**: build an original concept mockup in the
   chosen frame, applying the winning patterns + common Mobin practices, with rationale.
5. **Hand off** the Figma file (or inline output) and a short summary of the recommended
   direction.

Requires the **Mobin MCP** connector; **Figma MCP** optional (without it, output is
inline). See `connectors/`.
