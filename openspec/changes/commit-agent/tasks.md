# Tasks

## 1. Профиль агента

- [x] 1.1 Создать `.github/agents/commit-agent.agent.md` с рабочим процессом (сбор status/diff/log, генерация сообщения, git add/commit/status), правилами безопасности (no push, no force, no amend except hook failure, no secrets) и форматом сообщения; проверить корректность frontmatter и инструкций.

## 2. Интеграция

- [x] 2.1 Обновить `AGENTS.md` с инструкцией вызова commit-agent; проверить наличие секции.

## 3. Синхронизация

- [x] 3.1 Вызвать `project-overview.agent.md` для обновления `ABOUT.md` и `ABOUT_RU.md` с новым агентом; проверить синхронизацию.
