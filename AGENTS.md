# AGENTS.md

## Стек и запуск
- **Стек:** Node.js 22, Express `5.1.0`, Knex `3.1.0`, `pg` `8.13.1`, PostgreSQL 16, Docker Compose.
- **Запуск:** `docker compose up -d`, адрес в браузере — `http://localhost:8080`.
- **Сборка образа:** `docker buildx build --platform linux/amd64 -t artems01/wordmaster:0.0.7 --push .`
- **Проверка:** пошаговый ручной сценарий из `docs/testing.md` на чистой базе данных.

## Структура проекта
- `server.js` — маршруты, валидация, логика работы с БД и рендеринг страниц.
- `migrations/` — миграции схемы БД Knex (`words`, `word_notifications`).
- `public/` — статические файлы стилей (`style.css`).
- `docs/` — документация (`user-guide.md`, `operations.md`, `development.md`, `testing.md`, `images/`).
- `docker-compose.yml`, `Dockerfile`, `package.json` — конфигурация сервисов, сборки образа и зависимостей.

## Правила работы
- Изменения схемы БД оформляются только новой миграцией в `migrations/`; существующие файлы миграций не изменять.
- Теги уже опубликованных Docker-образов (`0.0.1`–`0.0.6` и далее) не перезаписывать.
- Не добавлять каталог `backup/`, дампы БД и секреты/пароли в репозиторий и образ приложения.
- При изменении функциональности или структуры проекта обновлять `CHANGELOG.md`, `README.md` и соответствующие файлы в `docs/`, а также проверять изменения по `docs/testing.md`.