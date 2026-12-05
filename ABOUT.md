# Project overview

Empty Next.js project with no product-specific features yet.

## Pages

- `/` — minimal starter page displaying "Next.js is ready."

## Main blocks

- Root layout — provides the document metadata, shared page wrapper, and Ant Design ConfigProvider.
- Global styles — applies the minimal base styling; Ant Design covers most settings.
- Mock server — intercepts network requests in the browser via MSW Service Worker for local API simulation; activated with `npm run dev:mock`.
- UI library — Ant Design v5 provides ready-made components (Button, Card, Typography, etc.) with TypeScript support and built-in accessibility.
- Unit testing — React Testing Library + jsdom for testing Ant Design components; configured via Vitest with `tests/unit/`.

## Agents

- `project-overview` — keeps this project overview synchronized with implemented routes and major application blocks.
- `test-author` — creates and updates tests based on implemented code and OpenSpec criteria without modifying application source code.
- `bilingual-comments` — adds and updates bilingual (Russian/English) comments in changed source files after each OpenSpec iteration without modifying application logic.
- `commit-agent` — creates a commit with an auto-generated message for the current opsx iteration; does not push to remote.
