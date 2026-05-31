---
name: moodboard-builder
description: Gather UI references from Mobin for a specific app type and screen, and assemble them into a Figma mood board. Use when the user wants design inspiration for a particular screen/flow (e.g. "10 fitness-app signup screens as a mood board").
---

# Mood Board Builder

Pull real-world UI references from **Mobin** and lay them out as a **mood board in Figma**.

## Prerequisites

- **Mobin MCP** connected (see `connectors/mobin.md`).
- **Figma MCP** connected (see `connectors/figma.md`) to place the board in Figma;
  otherwise references are returned inline in the chat.

## Inputs

Ask for (or infer from the request):
- **App type / category** — e.g. fitness, finance, travel.
- **Target screen or flow** — e.g. initial signup screen, onboarding flow, welcome screen.
- **Count** — how many examples (default 10).
- **Platform** — iOS app, web app, or website (optional).

## Process

1. **Search Mobin** for the requested screen across the app type (and platform, if given).
   Prefer high-quality, well-known apps. Capture inline previews.
2. **Select the best N** distinct examples (variety of approaches, not near-duplicates).
   Note each example's source app.
3. **Build the Figma mood board:** create a file/frame and lay the N references out in a
   clean grid, each labeled with its source app. (No Figma → return the labeled previews
   inline.)
4. **Hand off** the file/board and list the apps included.

## Output

A Figma mood board (or inline gallery) of N labeled screen references for the requested app
type and screen.

## Prompt that produced this skill (for reference)

> I'm working on a fitness app. Generate me a Figma file with 10 different examples of
> different apps from Mobin and their initial signup screen. Make me a mood board.
