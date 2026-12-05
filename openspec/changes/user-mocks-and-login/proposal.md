# Proposal

## Why

Приложению нужны тестовые данные для разработки и демонстрации. Мок-данные пользователей позволяют протестировать форму входа без подключения к реальному API. Страница входа — первый шаг к системе аутентификации.

## What Changes

- Создать `src/mocks/users.ts` с моковыми данными 3 пользователей на основе типов `UserCreate` и `UserResponse`.
- Создать страницу входа `/login` с формой, которая принимает логин, email или телефон.
- Добавить моки для MSW: `POST /auth/login` — имитация входа.
- Обновить `README.md` с данными тестовых пользователей.
- Обновить `ABOUT.md` / `ABOUT_RU.md` через `project-overview.agent.md`.

## Capabilities

### New Capabilities

- **Мок-данные пользователей** — 3 пользователя с полными данными (login, email, phone, name, birth_date и др.).
- **Страница входа** — форма с полем, которое принимает login/email/phone + пароль.

### Modified Capabilities

Нет.

## Impact

- `src/mocks/users.ts` — новый файл с моковыми данными.
- `src/app/login/page.tsx` — новая страница входа.
- `src/mocks/handlers.ts` — добавление мока для `/auth/login`.
- `README.md` — добавление данных тестовых пользователей.
- `ABOUT.md` / `ABOUT_RU.md` — обновление списка страниц.
