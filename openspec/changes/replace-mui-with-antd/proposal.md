# Proposal

## Why

Текущая UI-библиотека — MUI v6. Необходимо заменить её на Ant Design для получения 80+ enterprise-компонентов, встроенной поддержки таблиц с сортировкой/фильтрацией и более корпоративного дизайна.

## What Changes

- Удалить MUI-зависимости: `@mui/material`, `@emotion/react`, `@emotion/styled`, `@mui/icons-material`.
- Добавить Ant Design: `antd`, `@ant-design/icons`.
- Заменить `src/components/MuiThemeProvider.tsx` на `src/components/AntdThemeWrapper.tsx` с Ant Design ConfigProvider.
- Обновить `src/app/layout.tsx` — заменить MuiThemeProvider на AntdThemeWrapper.
- Обновить `src/app/page.tsx` — заменить MUI-компоненты на Ant Design (Button, Card, Typography).
- Обновить `src/app/globals.css` — убрать CSSBaseline-стили, добавить анти-стили.
- Обновить `README.md` — заменить MUI на Ant Design.
- Обновить `ABOUT.md` / `ABOUT_RU.md` через `project-overview.agent.md`.

## Capabilities

### Modified Capabilities

- **UI-библиотека** — заменена с MUI v6 на Ant Design v5.

### New Capabilities

Нет.

## Impact

- `package.json`: удаление MUI-зависимостей, добавление `antd` + `@ant-design/icons`.
- Удаление `src/components/MuiThemeProvider.tsx`.
- Создание `src/components/AntdThemeWrapper.tsx`.
- Обновление `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`.
- Обновление `README.md`, `ABOUT.md`, `ABOUT_RU.md`.
