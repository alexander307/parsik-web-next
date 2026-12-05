# Proposal

## Why

Текущее приложение не имеет общей структуры страниц — каждая страница рендерится без header и footer. При разработке новых страниц потребуется единый layout для обеспечения единообразного интерфейса: шапка с логотипом и кнопками авторизации, подвал с контактами и соцсетями.

## What Changes

- Создать `src/components/Layout.tsx` — общий layout с Ant Design Header и Footer.
- Header: слева — иконка сайта, справа — кнопки «Регистрация» и «Вход».
- Footer: ссылка на страницу «Контакты», иконки соцсетей (Telegram, VK) с tooltip при наведении.
- Обновить `src/app/layout.tsx` — обернуть children в Layout.
- Обновить `src/app/page.tsx` — убрать inline-стили, использовать Layout.
- Обновить `README.md` и `ABOUT.md` / `ABOUT_RU.md`.

## Capabilities

### New Capabilities

- **Общий layout** — единая структура страниц с header (логотип + авторизация) и footer (контакты + соцсети).
- **Адаптивный дизайн** — Header и Footer используют Ant Design Grid для адаптивности.

### Modified Capabilities

Нет.

## Impact

- `src/components/Layout.tsx` — новый файл layout.
- `src/app/layout.tsx` — обёртка children в Layout.
- `src/app/page.tsx` — упрощение с использованием Layout.
- `README.md`, `ABOUT.md`, `ABOUT_RU.md` — обновление документации.
