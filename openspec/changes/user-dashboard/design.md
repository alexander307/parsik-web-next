# Design

## Context

Проект использует Next.js 16, React 19, MUI v6. Есть страница входа `/login`.

## Decisions

- Страница `/dashboard` — клиентский компонент.
- Использовать моковые данные пользователя из `src/mocks/users.ts`.
- MUI Table с полями: Логин, Email, Телефон, Имя, Фамилия.
- Сообщение "Этот раздел пока в работе" над таблицей.
- Кнопки в хидере: "Регистрация" → `/register`, "Вход" → `/login`.

## Migration Plan

1. Создать `src/app/dashboard/page.tsx` с таблицей данных пользователя.
2. Обновить `src/components/Layout.tsx` — ссылки на `/login` и `/register`.
3. Запустить `npm run lint` и `npm run build`.
