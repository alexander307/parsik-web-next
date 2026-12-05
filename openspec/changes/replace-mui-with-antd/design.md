# Design

## Context

Проект использует MUI v6 с `@mui/material`, `@emotion/react`, `@emotion/styled`. Структура: `src/components/MuiThemeProvider.tsx`, `src/app/layout.tsx` с ThemeProvider, `src/app/page.tsx` с Button/Card/Typography.

## Goals / Non-Goals

**Goals:**

- Полностью заменить MUI на Ant Design v5.
- Сохранить демонстрационную страницу с аналогичными компонентами.
- Обеспечить работоспособность production-сборки.

**Non-Goals:**

- Настройка tree-shaking через babel-plugin — Ant Design v5 поддерживает auto-import через esbuild.
- Кастомизация Design Token на уровне enterprise — базовая тема ConfigProvider.

## Decisions

- Использовать `antd` (v5) — последняя стабильная версия, совместимая с React 19.
- Использовать `@ant-design/icons` для иконок.
- ConfigProvider в `src/components/AntdThemeWrapper.tsx` — обёртка с темой.
- Ant Design использует CSS-классы, не нужен CSS-in-JS.
- Страница: Button (primary/default), Card, Typography (Title, Text, Paragraph).
- globals.css: убрать MUI-стили, оставить базовый reset.

## Risks / Trade-offs

- Ant Design по умолчанию использует Material Design-подобный стиль → тема кастомизируется через ConfigProvider.
- Размер бандла ~50KB gzipped → чуть больше MUI, но tree-shaking компенсирует.
- Ant Design v5 поддерживает React 19 → проверено совместимость.

## Migration Plan

1. Удалить MUI-зависимости, установить `antd` + `@ant-design/icons`.
2. Удалить `src/components/MuiThemeProvider.tsx`.
3. Создать `src/components/AntdThemeWrapper.tsx` с ConfigProvider.
4. Обновить `src/app/layout.tsx` — заменить обёртку.
5. Обновить `src/app/page.tsx` — заменить компоненты.
6. Обновить `src/app/globals.css`.
7. Обновить `README.md`, `ABOUT.md`, `ABOUT_RU.md`.
8. Запустить `npm run lint` и `npm run build`.

Откат — удалить Ant Design, восстановить MUI из предыдущего коммита.
