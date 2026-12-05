# Tasks

## 1. Замена зависимостей

- [x] 1.1 Удалить MUI-зависимости, установить `antd` и `@ant-design/icons`; проверить установку.

## 2. Замена компонентов

- [x] 2.1 Удалить `src/components/MuiThemeProvider.tsx`.
- [x] 2.2 Создать `src/components/AntdThemeWrapper.tsx` с ConfigProvider; проверить.
- [x] 2.3 Обновить `src/app/layout.tsx` — заменить MuiThemeProvider на AntdThemeWrapper; проверить.
- [x] 2.4 Обновить `src/app/page.tsx` — заменить MUI-компоненты на Ant Design; проверить.
- [x] 2.5 Обновить `src/app/globals.css`; проверить.

## 3. Документация

- [x] 3.1 Обновить `README.md` — заменить MUI на Ant Design; проверить.
- [x] 3.2 Обновить `ABOUT.md` и `ABOUT_RU.md` через `project-overview.agent.md`; проверить.

## 4. Проверки

- [x] 4.1 Выполнить `npm run lint`.
- [x] 4.2 Выполнить `npm run build`; проверить успешное завершение.
