# Project overview

Next.js application with App Router, TypeScript, MUI v6, and OpenSpec-based development workflow.

## Pages

- `/` — developer portfolio/resume page with links to the resume, a table of mock users and passwords, a technology list, and placeholder links to other-framework projects.
- `/register` — registration form for login, email, first name, last name, and password. It validates required fields and lengths, submits `POST /auth/register`, rejects duplicate login/email values, creates a mock account, establishes the authenticated session, and redirects to `/dashboard` after success.
- `/login` — login form accepting a login, email, or phone and password. It validates required fields and password length, submits `POST /auth/login`, displays an error for invalid credentials, and redirects to `/dashboard` after success.
- `/dashboard` — protected account page that redirects unauthenticated users to `/login`. It displays the heading "здесь будет личный кабинет пользователя" and the authenticated mock user's profile fields.

## Main blocks

- Root layout — provides document metadata, MUI ThemeProvider, the browser MSW setup, mock authentication context, and the shared `AppLayout`.
- Global styles — minimal base styling; MUI CssBaseline covers most settings.
- Common layout — shared `Layout` component with a logo, registration/login or authenticated profile/logout controls, and a footer with a contacts link and social icons.
- Authenticated header — when signed in, the header links to `/dashboard` using the user's first, middle, and last names when both name fields are present, or the login as a fallback. Logout clears the session and navigates to `/login`.
- Mock authentication — `MockAuthProvider` restores a validated mock user from `localStorage` under `mock-auth-user`, supports login/logout, and exposes the session to the layout and dashboard.
- Mock account persistence — registered accounts are stored in `localStorage` under `mock-accounts-v1`, while the active mock session is stored under `mock-auth-user`. Registration and login use the combined built-in and persisted account catalog.
- Mock server — MSW intercepts `POST /auth/register`, `POST /auth/login`, and other local demo requests in the browser. Login matches a mock user's login, email, or phone and password.
- UI library — MUI v6 provides ready-made components (Button, Card, Typography, TextField, etc.) with TypeScript support and built-in accessibility.
- User mocks — `src/mocks/users.ts` contains 3 test users with profile data for login and dashboard rendering.
- API types — `src/types/api.ts` generated from OpenAPI spec; includes UserCreate, UserUpdate, UserPatch, UserResponse, validation errors, and endpoint types.
- API client — `src/lib/api-client.ts` provides typed functions for all API endpoints.
- Unit testing — React Testing Library + jsdom for testing MUI components; configured via Vitest with `tests/unit/`.

## Agents

- `project-overview` — keeps this project overview synchronized with implemented routes and major application blocks.
- `test-author` — creates and updates tests based on implemented code and OpenSpec criteria without modifying application source code.
- `bilingual-comments` — adds and updates bilingual (Russian/English) comments in changed source files after each OpenSpec iteration without modifying application logic.
- `commit-agent` — creates a commit with an auto-generated message for the current opsx iteration; does not push to remote.
- `opsx-change-tracker` — detects changes made outside the opsx cycle and updates `ABOUT.md` / `ABOUT_RU.md` accordingly; does not modify application code or create commits.
- `api-type-syncer` — checks API availability at `127.0.0.1:8000` and updates TypeScript types in `src/types/api.ts` from the live OpenAPI spec; stops on the first error and reports the root cause; does not modify application logic.
