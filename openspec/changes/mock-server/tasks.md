# Tasks

## 1. Установка и структура

- [x] 1.1 Добавить `msw` как dev-зависимость; проверить установку через `npm install --save-dev msw`.
- [x] 1.2 Создать каталог `src/mocks/` с файлами `browser.ts`, `node.ts`, `handlers.ts`, `index.ts`; проверить структуру.

## 2. Реализация моков

- [x] 2.1 Создать стартовые обработчики в `handlers.ts` (GET /api/health, GET /api/mock/data, POST /api/mock/data); проверить синтаксис.
- [x] 2.2 Создать `browser.ts` для инициализации MSW в браузере и `node.ts` для Node.js; проверить экспорт.
- [x] 2.3 Создать `index.ts` с условным экспортом для разработки; проверить.

## 3. Интеграция с Next.js

- [x] 2.4 Добавить условный импорт моков в `src/app/layout.tsx` (только в development); проверить, что production-сборка не включает моки.
- [x] 2.5 Добавить команду `dev:mock` в `package.json`; проверить запуск `npm run dev:mock`.

## 4. Документация

- [x] 2.6 Обновить `README.md` с инструкцией по запуску `dev:mock`; проверить команды.

## 5. Проверки

- [x] 3.1 Вызвать `bilingual-comments.agent.md` для добавления комментариев в изменённые файлы; выполнить `npm run lint`.
- [x] 3.2 Вызвать `project-overview.agent.md` для обновления `ABOUT.md` и `ABOUT_RU.md`; выполнить `npm run build`.
