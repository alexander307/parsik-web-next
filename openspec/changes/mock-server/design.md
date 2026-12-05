# Design

## Context

Проект — минимальное Next.js-приложение без бэкенда. При разработке новых функций потребуется мок-сервер для имитации API-эндпоинтов.

## Goals / Non-Goals

**Goals:**

- Предоставить мок-сервер, работающий на уровне браузера (Service Worker), чтобы не менять код приложения.
- Поддержать отдельную команду `dev:mock` для запуска разработки с моками.
- Добавить стартовый набор моков для типичных REST-эндпоинтов.

**Non-Goals:**

- Реализация полноценного бэкенда — только моки.
- Мок-сервер для SSR/production — работает только в режиме `dev:mock`.
- Поддержка GraphQL, WebSocket и других протоколов на начальном этапе.

## Decisions

- Использовать `msw` (Mock Service Worker) — стандарт де-факто для мокирования сетевых запросов в React/Next.js приложениях. Работает на уровне браузера, не требует изменений в коде приложения.
- Структура моков:
  - `src/mocks/browser.ts` — инициализация MSW в браузере (Service Worker).
  - `src/mocks/node.ts` — инициализация MSW в Node.js (для тестов).
  - `src/mocks/handlers.ts` — список обработчиков моков.
  - `src/mocks/index.ts` — экспорт для импорта в `src/app/layout.tsx`.
- Интеграция с Next.js: в `src/app/layout.tsx` импортировать `src/mocks/index.ts` при условии `process.env.NODE_ENV === 'development'`.
- Команда `dev:mock`: `next dev` с флагом, включающим моки. Можно использовать `cross-env` или просто `next dev` — MSW активируется через импорт в layout.
- Стартовые моки:
  - `GET /api/health` → `{ status: "ok" }`
  - `GET /api/mock/data` → `{ items: [] }`
  - `POST /api/mock/data` → `{ id: "1", ... }`
- CSS-файлы не обрабатываются双语-агентом (уже есть правило).

## Risks / Trade-offs

- MSW требует Service Worker → работает только в браузере, не в SSR. Это ожидаемо, так как моки нужны для клиентской разработки.
- Моки могут рассинхронизироваться с реальным бэкендом → моки помечены как временные, при появлении бэкенда их нужно отключить.
- MSW v2 использует `@mswjs/http-handler` → совместим с Next.js 16 и React 19.

## Migration Plan

1. Установить `msw` как dev-зависимость.
2. Создать структуру `src/mocks/` с browser/node/handlers.
3. Добавить стартовые моки в `handlers.ts`.
4. Интегрировать моки в `src/app/layout.tsx` через условный импорт.
5. Добавить команду `dev:mock` в `package.json`.
6. Обновить `README.md` с инструкцией.
7. Вызвать `bilingual-comments.agent.md` для добавления комментариев.
8. Вызвать `project-overview.agent.md` для обновления ABOUT.
9. Запустить `npm run lint` и `npm run build`.

Откат — удалить `msw` из `package.json`, удалить `src/mocks/`, убрать импорт из `layout.tsx`, удалить команду `dev:mock`.
