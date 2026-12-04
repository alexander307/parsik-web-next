# Next.js App

Минимальное приложение на Next.js с App Router и TypeScript.

## Разработка

```bash
npm install
npm run dev
```

Откройте http://localhost:3000.

## Проверки и production

```bash
npm run lint
npm run build
npm start
```

## Тесты

```bash
npm run test          # линтер → unit → docs → E2E
npm run test:unit     # модульные тесты (допускает пустой набор)
npm run test:docs     # документационные проверки
npm run test:e2e      # браузерные E2E-тесты (Chromium, production-сборка)
```

Перед первым запуском E2E-тестов установите браузер:

```bash
npx playwright install chromium
```
