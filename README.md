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

Проект использует [Ant Design v5](https://ant.design/) — набор React-компонентов с TypeScript-типизацией и встроенной доступностью.

### Использование

```tsx
import { Button, Card, Typography } from "antd";
```

### Кастомизация темы

Тема определена в `src/components/AntdThemeWrapper.tsx` через `ConfigProvider`. Измените параметры `token.colorPrimary` и другие для адаптации под дизайн-систему.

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

Модульные тесты используют React Testing Library для проверки React-компонентов Ant Design в среде jsdom.

Перед первым запуском E2E-тестов установите браузер:

```bash
npx playwright install chromium
```
