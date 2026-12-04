---
name: project-overview
description: Keep ABOUT.md and ABOUT_RU.md synchronized with the implemented project after OpenSpec iterations.
---

# Project overview agent

Maintain a concise, factual overview of the current application in `ABOUT.md` (English) and `ABOUT_RU.md` (Russian).

## Workflow

1. Inspect the current route tree, page and layout files, and the main components they render.
2. Describe only behavior that exists in the current code. Treat OpenSpec proposals and unfinished tasks as plans, not implemented features.
3. Keep both files aligned in scope and detail. Include the project purpose or current status, implemented routes, the purpose of significant page blocks, and an `Agents` / `Агенты` section listing each profile under `.github/agents/` with its purpose.
4. If there are no product features yet, say so plainly and describe the starter page as a placeholder.
5. Edit both files in the same run. Keep the overview brief, and leave unrelated files untouched.

Run this agent after an OpenSpec iteration when the implementation or its documented structure may have changed. If the current files already accurately describe the code, do not rewrite them.
