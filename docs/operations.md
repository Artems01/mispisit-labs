# Руководство по эксплуатации и сопровождению WordMaster

Документ предназначен для специалиста, который разворачивает, обновляет, обслуживает и восстанавливает веб-приложение **WordMaster** (`artems01/wordmaster:0.0.7`).

## 1. Развёртывание системы

Система запускается в Docker Compose (`docker-compose.yml`, имя проекта `mispisit-semin`) и включает сервисы:
- `app` — веб-приложение Node.js (`artems01/wordmaster:0.0.7`, порт `8080:8080`);
- `db` — СУБД PostgreSQL 16 с постоянным именованным томом `dbdata`;
- `backup` и `restore` — служебные сервисы резервного копирования и восстановления (профиль `tools`).

### Команды первичного запуска

```bash
git clone -b lab7 [https://github.com/Artems01/mispisit-labs](https://github.com/Artems01/mispisit-labs)
cd mispisit-labs
docker compose up -d
```