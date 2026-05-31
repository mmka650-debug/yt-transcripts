# Mobin MCP connector

**Mobin** is the world's largest UI/UX reference library — 600k+ real screens from top
apps and websites, browsable by app, screen, UI element, and full **flows** (e.g. an entire
onboarding flow). The MCP gives Claude direct search access to all of it.

## Setup

1. **Paid Mobin plan required.** Sign up / upgrade at https://mobin.com.
2. Setup reference page: https://mobin.com/mcp (works with Claude Code, Cursor, Codex, v0,
   and others).
3. **In Claude:** **Customize → Connectors → `+` (Add custom connector)**.
   - **Name:** `mobin`
   - **Server URL:** `api.mobin.com/mcp`
   - Click **Add**, then **Connect**, then **authenticate** when prompted.
4. Verify with: *"connect the Mobin MCP and tell me all the things I can use it for."*

## What it can do

- Find **UI patterns** (e.g. "find me some fitness onboarding flows").
- **Compare designs** across different apps.
- **Gather references** for a feature you're designing.
- **Target a specific platform** (iOS app, web app, website/landing page).
- **Search** the library and return **inline previews**.

## Pairs with Figma

When the **Figma MCP** is also connected (see `figma.md`), Claude can drop the references,
analysis, and concepts straight into a Figma file. Without Figma, references just appear
inline in the chat.
