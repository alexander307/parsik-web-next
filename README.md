# Next.js App

Минимальное приложение на Next.js с App Router и TypeScript.

## Разработка

```bash
npm install
npm run dev
```

Откройте http://localhost:3000.

### Мок-сервер

Для разработки с мокированными API-эндпоинтами:

```bash
npm run dev:mock
```

Мок-сервер на базе MSW перехватывает запросы в браузере и подменяет ответы моковыми данными. Стартовые моки: `GET /api/health`, `GET /api/mock/data`, `POST /api/mock/data`.

## UI-библиотека

Проект использует [MUI v6](https://mui.com/) — набор React-компонентов с TypeScript-типизацией и встроенной доступностью.

### Использование

```tsx
import { Button, Card, Typography } from "@mui/material";
```

### Кастомизация темы

Тема определена в `src/components/MuiThemeProvider.tsx` через `createTheme`. Измените параметры `palette`, `typography` и другие для адаптации под дизайн-систему.

## Структура страниц

Проект использует общий `Layout` (`src/components/Layout.tsx`) для всех страниц:

- **Header** — логотип слева, кнопки «Регистрация» и «Вход» справа.
- **Footer** — ссылка на страницу «Контакты», иконки соцсетей (Telegram, VK) с tooltip при наведении.

## Проверки и production

```bash
npm run lint
npm run build
npm start
```

## Тесты

```bash
npm run test          # линтер → unit → docs → E2E
npm run test:unit     # модульные тесты (React Testing Library + jsdom)
npm run test:docs     # документационные проверки
npm run test:e2e      # браузерные E2E-тесты (Chromium, production-сборка)
```

Модульные тесты используют React Testing Library для проверки React-компонентов MUI в среде jsdom.

Перед первым запуском E2E-тестов установите браузер:

```bash
npx playwright install chromium
```
