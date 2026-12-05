# Design

## Context

Проект использует Next.js 16, React 19, Ant Design v6. Текущая структура: `src/app/layout.tsx` без header/footer, `src/app/page.tsx` с inline-стилями. Зависимость `@ant-design/icons` уже установлена.

## Goals / Non-Goals

**Goals:**

- Создать общий Layout с Header и Footer.
- Header: иконка сайта слева, кнопки «Регистрация» и «Вход» справа.
- Footer: ссылка на страницу «Контакты», иконки Telegram и VK с tooltip.
- Использовать Ant Design компоненты (Header, Footer, Row, Col, Button, Tooltip, Space, Layout).
- Адаптивный дизайн для мобильных устройств.

**Non-Goals:**

- Реализация страниц регистрации/входа — только кнопки-заглушки.
- Реализация страницы контактов — только ссылка.
- Кастомизация CSS — использовать Ant Design компоненты и props.

## Decisions

- Использовать Ant Design `Layout` компонент как основу.
- Header: `Header` с `Row justify="space-between"` — Logo слева, Auth кнопки справа.
- Footer: `Footer` с `Row` — контакты слева, соцсети справа.
- Иконки соцсетей: `Tooltip` с `title` для отображения названия при наведении.
- Ссылка на контакты: `<Link href="/contacts">` — страница будет создана позже.
- Кнопки авторизации: `<Button>` — заглушки, без функциональности.
- Соцсети: Telegram (`@ant-design/icons` TelegramOutlined), VK (`VKOutlined`).
- Логотип: `AntDesignOutlined` или `ThunderboltOutlined` из `@ant-design/icons`.
- Адаптивность: `Col` с `xs`, `sm`, `md` breakpoints.

## Risks / Trade-offs

- Ссылка на `/contacts` будет 404 до создания страницы → использовать `passHref` и `legacyBehavior` для предотвращения предупреждений.
- Иконки соцсетей могут не отображаться без подключения иконок → `@ant-design/icons` уже установлен.
- Ant Design Header/Footer имеют встроенные стили → кастомизация через props `style`.

## Migration Plan

1. Создать `src/components/Layout.tsx` с Header и Footer.
2. Обновить `src/app/layout.tsx` — обернуть children в Layout.
3. Обновить `src/app/page.tsx` — убрать inline-стили.
4. Обновить `README.md` и `ABOUT.md` / `ABOUT_RU.md`.
5. Вызвать `bilingual-comments.agent.md` для добавления комментариев.
6. Запустить `npm run lint` и `npm run build`.

Откат — удалить `src/components/Layout.tsx`, откатить `layout.tsx` и `page.tsx`.
