# Project overview

Next.js application with App Router, TypeScript, MUI v6, and OpenSpec-based development workflow.

## Pages

- `/` — starter page with MUI component demo (Button, Card, Typography).
- `/login` — login form accepting login, email, or phone + password; mocked with MSW.

## Main blocks

- Root layout — provides document metadata, shared page wrapper, MUI ThemeProvider, and AppLayout.
- Global styles — minimal base styling; MUI CssBaseline covers most settings.
- Common layout — shared `Layout` component with Header (logo + auth buttons) and Footer (contacts + social media icons); applied to all pages.
- Mock server — intercepts network requests in the browser via MSW Service Worker for local API simulation; activated with `npm run dev:mock`.
- UI library — MUI v6 provides ready-made components (Button, Card, Typography, TextField, etc.) with TypeScript support and built-in accessibility.
- User mocks — `src/mocks/users.ts` contains 3 test users with full data for login form testing.
- API types — `src/types/api.ts` generated from OpenAPI spec; includes UserCreate, UserUpdate, UserPatch, UserResponse, validation errors, and endpoint types.
- API client — `src/lib/api-client.ts` provides typed functions for all API endpoints.
- Unit testing — React Testing Library + jsdom for testing MUI components; configured via Vitest with `tests/unit/`.

## Agents

- `project-overview` — keeps this project overview synchronized with implemented routes and major application blocks.
- `test-author` — creates and updates tests based on implemented code and OpenSpec criteria without modifying application source code.
- `bilingual-comments` — adds and updates bilingual (Russian/English) comments in changed source files after each OpenSpec iteration without modifying application logic.
- `commit-agent` — creates a commit with an auto-generated message for the current opsx iteration; does not push to remote.
- `opsx-change-tracker` — detects changes made outside the opsx cycle and updates `ABOUT.md` / `ABOUT_RU.md` accordingly; does not modify application code or create commits.
- `api-type-syncer` — checks API availability at `127.0.0.1:8000` and updates TypeScript types in `src/types/api.ts` from the live OpenAPI spec; does not modify application logic.
