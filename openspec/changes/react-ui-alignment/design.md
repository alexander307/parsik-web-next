# Design

## Context

Проект использует Next.js 16, React 19.3.1, Ant Design v6. Тестовая инфраструктура: Vitest 4 (среда node) + Playwright (E2E). Отсутствует поддержка тестирования React-компонентов.

## Цели / Не-цели

**Цели:**

- Подтвердить наличие React и React DOM.
- Добавить React Testing Library для тестирования React-компонентов.
- Настроить Vitest для работы с jsdom (рендеринг React-компонентов).
- Создать начальный unit-тест для демонстрации работы с Ant Design.

**Не-цели:**

- Замена Vitest на Jest — Vitest совместим с testing-library.
- Добавление snapshot-тестов — фокус на поведенческих тестах.
- Тестирование SSR/hydration — только клиентские компоненты.

## Решения

- Использовать `@testing-library/react` (v16, совместим с React 19) — стандарт для тестирования React-компонентов.
- Использовать `@testing-library/jest-dom` — matchers для проверки DOM-состояния (toContain, toBeVisible и др.).
- Использовать `jsdom` (v25, совместим с Vitest 4) — среда для рендеринга React-компонентов.
- Обновить `vitest.config.ts` с `environment: "jsdom"` для unit-тестов.
- Создать начальный тест в `tests/unit/antd-demo.test.ts` — тестирование Button и Card из Ant Design.

## Риски / Компромиссы

- jsdom не является полноценным браузером → некоторые CSS-фичи Ant Design могут работать иначе.
- Размер бандла тестовых зависимостей ~100KB — только dev-зависимости, не влияет на production.

## План миграции

1. Установить `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`.
2. Обновить `vitest.config.ts` с `environment: "jsdom"`.
3. Создать начальный unit-тест для Ant Design компонентов.
4. Обновить `README.md` с информацией о тестировании.
5. Обновить `ABOUT.md` / `ABOUT_RU.md` через `project-overview.agent.md`.
6. Запустить `npm run lint` и `npm run build`.

Откат — удалить тестовые зависимости, откатить `vitest.config.ts`.
