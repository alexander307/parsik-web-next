# Design

## Context

Проект использует Next.js 16, React 19, MUI v6. Уже есть мок-сервер на базе MSW в `src/mocks/`. Типы пользователей определены в `src/types/api.ts`.

## Goals / Non-Goals

**Goals:**

- Создать 3 моковых пользователя с полными данными.
- Создать страницу входа `/login` с формой авторизации.
- Форма принимает login, email или телефон + пароль.
- Добавить моки MSW для `POST /auth/login`.
- Записать данные пользователей в README.md.

**Non-Goals:**

- Реализация реальной аутентификации — только моки.
- Страница регистрации — только вход.
- Валидация на бэкенде — только клиентская валидация.

## Decisions

- Моки в `src/mocks/users.ts` — массив объектов `UserResponse` с полными данными.
- Страница входа: `src/app/login/page.tsx` — MUI `TextField`, `Button`, `Card`.
- Поле входа: один `TextField` с `label="Логин / Email / Телефон"`.
- Валидация: проверка email-формата, телефона, длины пароля.
- Мок MSW: `POST /auth/login` — возвращает `UserResponse` при успехе, 401 при ошибке.
- Данные пользователей в README.md — таблица с login, email, phone, password.

## Risks / Trade-offs

- Моки в `src/mocks/` — только для разработки, не попадают в production.
- Пароли в README.md — только для тестирования, не использовать в production.

## Migration Plan

1. Создать `src/mocks/users.ts` с 3 пользователями.
2. Создать страницу `/login` с формой авторизации.
3. Добавить моки MSW для `/auth/login`.
4. Обновить `README.md` с данными пользователей.
5. Вызвать `bilingual-comments.agent.md` для добавления комментариев.
6. Запустить `npm run lint` и `npm run build`.

Откат — удалить файлы моков и страницу входа.
