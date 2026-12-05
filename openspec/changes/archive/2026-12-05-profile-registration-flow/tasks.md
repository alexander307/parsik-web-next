# Tasks

## 1. Mock account storage and handlers

- [x] 1.1 Add validated, persistent storage for registered mock accounts separate from the active session; verify restore, invalid-data handling, and persistence with focused unit tests.
- [x] 1.2 Extend mock registration and login handlers to use built-in and persisted accounts, reject duplicate login/email, and normalize identifiers; verify success, conflicts, and repeat login with `npm run test:unit`.

## 2. Registration and redirect flow

- [x] 2.1 Implement `/register` with required `UserCreate` fields, validation, and visible duplicate/invalid-input errors; verify form behavior with unit tests.
- [x] 2.2 Establish a session after registration and redirect successful registration and login to `/dashboard`; verify registration, repeat login after reload, and login redirect with Playwright.
- [x] 2.3 Update README with registration fields and mock account persistence behavior; verify documentation checks with `npm run test:docs`.

## 3. Profile, header, and logout

- [x] 3.1 Update `/dashboard` heading to «Здесь будет личный кабинет пользователя» and keep the authenticated user's profile table; verify the heading and selected user's data in Playwright.
- [x] 3.2 Hide guest auth buttons for authenticated users, show a `/dashboard` link with full name (including middle name when available) or login fallback, and make logout clear the session and navigate to `/login`; verify both header states and logout in Playwright.
- [x] 3.3 Keep `/dashboard` protected and update ABOUT documentation for the final routes and auth UI; verify anonymous redirect and `npm run test:docs`.

## 4. Integration verification

- [x] 4.1 Run `npm run lint`, `npm run test:unit`, and `npm run test:e2e`; verify all registration, login, persistence, profile, and logout scenarios pass.

## Workflow follow-up

- Archive the change after implementation review and sync its delta specs.
