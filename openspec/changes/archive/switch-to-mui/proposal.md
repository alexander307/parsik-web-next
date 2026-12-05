# Proposal

## Why

Ant Design v6 несовместим с Next.js 16 `cacheComponents: true` — использует `Date.now()` внутри компонентов, что вызывает ошибки prerender. MUI v6 с пакетом `@mui/material-nextjs` полностью совместим с Next.js App Router и позволяет включить `cacheComponents: true`, что даёт partial prefetching и улучшение производительности.

## What Changes

- Удалить `antd` и `@ant-design/icons`, установить `@mui/material`, `@emotion/react`, `@emotion/styled`, `@mui/icons-material`, `@mui/material-nextjs`.
- Удалить `src/components/AntdThemeWrapper.tsx`.
- Создать `src/components/MuiThemeProvider.tsx` с `MuiProvider` из `@mui/material-nextjs`.
- Обновить `src/components/Layout.tsx` — заменить Ant Design компоненты на MUI.
- Обновить `src/app/page.tsx` — заменить Ant Design компоненты на MUI.
- Обновить `src/app/layout.tsx` — использовать MuiThemeProvider.
- Обновить `src/app/globals.css` — убрать CSSBaseline-стили, добавить MUI reset.
- Обновить `tests/unit/antd-demo.test.tsx` — заменить на MUI-тесты.
- Обновить `README.md`, `ABOUT.md`, `ABOUT_RU.md`.

## Capabilities

### Modified Capabilities

- **UI-библиотека** — заменена с Ant Design v5 на MUI v6.

### New Capabilities

- **Next.js совместимость** — `cacheComponents: true` и `partialPrefetching: true` включены.

## Impact

- `package.json`: удаление antd, добавление MUI + @mui/material-nextjs.
- Удаление `src/components/AntdThemeWrapper.tsx`.
- Создание `src/components/MuiThemeProvider.tsx`.
- Обновление `src/components/Layout.tsx`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`.
- Обновление `tests/unit/antd-demo.test.tsx`.
- Обновление документации.
