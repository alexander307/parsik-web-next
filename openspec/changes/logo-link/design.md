# Design

## Context

Проект использует Next.js 16, React 19, MUI v6. Логотип в `src/components/Layout.tsx` состоит из иконки `MenuBookOutlined` и текста `Next.js App`.

## Decisions

- Использовать `Link` из `next/link` с `href="/"`.
- Обернуть иконку и текст в `Box` с `component={Link}` для единообразного стиля.
- Добавить `cursor: pointer` и `transition` для hover-эффекта.

## Migration Plan

1. Обновить `src/components/Layout.tsx` — обёртка логотипа в `Link`.
2. Запустить `npm run lint` и `npm run build`.
