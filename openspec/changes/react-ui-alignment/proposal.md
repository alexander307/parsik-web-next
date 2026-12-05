# Proposal

## Why

React уже установлен в проекте (v19.3.1), но отсутствуют инструменты для тестирования React-компонентов, работающих с Ant Design. Без React Testing Library невозможно писать unit-тесты для компонентов, использующих Ant Design UI-элементы.

## Что

- Подтвердить наличие React и React DOM (уже установлены: 19.3.1).
- Добавить `@testing-library/react` и `@testing-library/jest-dom` для тестирования React-компонентов.
- Добавить `jsdom` как среду для unit-тестов (вместо node).
- Обновить `vitest.config.ts` для поддержки jsdom.
- Создать начальный unit-тест для демонстрации работы с Ant Design компонентами.
- Обновить `README.md` с информацией о тестировании React-компонентов.
- Обновить `ABOUT.md` / `ABOUT_RU.md` через `project-overview.agent.md`.

## Возможности

### Новые возможности

- **Тестирование React-компонентов** — React Testing Library + jest-dom matchers для тестирования компонентов Ant Design.

### Изменённые возможности

Нет.

## Влияние

- `package.json`: новые dev-зависимости `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`.
- `vitest.config.ts`: обновление конфигурации для jsdom.
- `tests/unit/`: начальный unit-тест для демонстрации.
- `README.md`: обновление секции тестов.
- `ABOUT.md` / `ABOUT_RU.md`: обновление списка блоков.
