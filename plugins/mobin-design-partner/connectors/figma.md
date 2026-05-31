# Figma MCP connector

Connecting Figma lets Claude build the mood board, write its analysis, and generate concept
mockups **directly into a Figma file**, instead of only returning references in the chat.

## Setup

Connect a Figma MCP server the same way as any custom connector:
**Customize → Connectors → `+` (Add custom connector)**, then provide your Figma MCP
server URL and authenticate. (Use Figma's official MCP / Dev Mode MCP server, or a
third-party Figma MCP of your choice.)

## What this plugin uses it for

- **Create a Figma file / frames** for the mood board (`moodboard-builder`).
- **Write analysis and feedback** as organized notes/labels in Figma (`design-analysis`).
- **Generate concept mockups** in a chosen device frame, e.g. iPhone 16
  (`concept-generator`).
- **Export an existing design** out of Figma to critique it, and optionally mock up a
  revised version side-by-side (`design-critique`).

## Optional

If Figma is **not** connected, every skill still works — references and analysis just come
back inline in the chat instead of being placed in a Figma file.
