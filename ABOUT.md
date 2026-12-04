# Project overview

Empty Next.js project with no product-specific features yet.

## Pages

- `/` — minimal starter page displaying "Next.js is ready."

## Main blocks

- Root layout — provides the document metadata and shared page wrapper.
- Global styles — applies the minimal base styling.

## Agents

- `project-overview` — keeps this project overview synchronized with implemented routes and major application blocks.
- `test-author` — creates and updates tests based on implemented code and OpenSpec criteria without modifying application source code.
- `bilingual-comments` — adds and updates bilingual (Russian/English) comments in changed source files after each OpenSpec iteration without modifying application logic.
- `commit-agent` — creates a commit with an auto-generated message for the current opsx iteration; does not push to remote.
