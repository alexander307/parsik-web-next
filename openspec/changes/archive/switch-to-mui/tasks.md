# Tasks

## 1. Замена зависимостей

- [x] 1.1 Удалить `antd` и `@ant-design/icons`, установить `@mui/material`, `@emotion/react`, `@emotion/styled`, `@mui/icons-material`, `@mui/material-nextjs`; проверить установку.

## 2. Замена компонентов

- [x] 2.1 Удалить `src/components/AntdThemeWrapper.tsx`.
- [x] 2.2 Создать `src/components/MuiThemeProvider.tsx` с MuiProvider; проверить.
- [x] 2.3 Обновить `src/components/Layout.tsx` — заменить Ant Design на MUI; проверить.
- [x] 2.4 Обновить `src/app/layout.tsx` — заменить AntdThemeWrapper на MuiThemeProvider; проверить.
- [x] 2.5 Обновить `src/app/page.tsx` — заменить Ant Design на MUI; проверить.
- [x] 2.6 Обновить `src/app/globals.css`; проверить.

## 3. Обновление тестов

- [x] 3.1 Обновить `tests/unit/antd-demo.test.tsx` — заменить Ant Design на MUI; проверить.

## 4. Включение cacheComponents

- [x] 4.1 Обновить `next.config.ts` — включить `cacheComponents: true` и `partialPrefetching: true`; проверить.

## 5. Документация

- [x] 5.1 Обновить `README.md` — заменить Ant Design на MUI; проверить.
- [x] 5.2 Обновить `ABOUT.md` и `ABOUT_RU.md` через `project-overview.agent.md`; проверить.

## 6. Проверки

- [x] 6.1 Выполнить `npm run lint`.
- [x] 6.2 Выполнить `npm run build`; проверить успешное завершение.
