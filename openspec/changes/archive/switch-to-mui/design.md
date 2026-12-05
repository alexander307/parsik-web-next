# Design

## Context

Проект использует Ant Design v6, Next.js 16, React 19. `cacheComponents` и `partialPrefetching` отключены из-за несовместимости Ant Design. MUI v6 с `@mui/material-nextjs` решает эту проблему.

## Goals / Non-Goals

**Goals:**

- Заменить Ant Design на MUI v6.
- Включить `cacheComponents: true` и `partialPrefetching: true`.
- Сохранить структуру Layout (Header + Footer) с теми же элементами.
- Обновить unit-тесты для MUI.

**Non-Goals:**

- Миграция на Tailwind CSS.
- Миграция на shadcn/ui.
- Изменение структуры Layout (Header/Footer остаются).

## Decisions

- Использовать `@mui/material` (v6) — совместим с React 19.
- Использовать `@mui/material-nextjs` — `MuiProvider` для Next.js App Router.
- Использовать `@mui/icons-material` для иконок.
- Layout: MUI `AppBar` (Header) + `Toolbar` + `Box` + `Container` + `AppBar` (Footer).
- Иконки: `MenuBookOutlined` (логотип), `Telegram` (TelegramFilled), `VK` (кастомная SVG).
- Тема: MUI `createTheme` с `colorPrimary: "#1976d2"`.
- CSS: `GlobalStyles` из `@mui/material` для базового сброса.
- Unit-тесты: заменить Ant Design компоненты на MUI в `tests/unit/antd-demo.test.tsx`.

## Risks / Trade-offs

- MUI добавляет ~40KB gzipped → приемлемо для большинства проектов.
- Emotion CSS-in-JS → конфликт с SSR решён через `@mui/material-nextjs`.
- Размер бандла чуть больше Ant Design → tree-shaking компенсирует.

## Migration Plan

1. Удалить antd, установить MUI + @mui/material-nextjs.
2. Удалить AntdThemeWrapper.tsx.
3. Создать MuiThemeProvider.tsx с MuiProvider.
4. Обновить Layout.tsx — MUI AppBar, Toolbar, Button, Typography, Container.
5. Обновить page.tsx — MUI компоненты.
6. Обновить layout.tsx — MuiThemeProvider.
7. Обновить globals.css — GlobalStyles.
8. Обновить unit-тесты — MUI компоненты.
9. Обновить README.md, ABOUT.md, ABOUT_RU.md.
10. Включить cacheComponents и partialPrefetching в next.config.ts.
11. Запустить `npm run lint` и `npm run build`.

Откат — удалить MUI, восстановить Ant Design из предыдущего коммита.
