Описание протокола и шаблонов для оркестрации задач через Claude Code

1) Архитектура
- Папка tasks/ содержит задачи в формате JSON. Каждая задача — отдельный файл с полями: id, title, description, language, files, tests, timeoutSeconds.
- claude_orchestrator.js читает все задачи и посылает их в локальный endpoint Claude (CLAUDE_ENDPOINT). Ответ сохраняется рядом с задачей как <task>.result.json.

2) Переменные окружения
- CLAUDE_ENDPOINT — URL локального Claude Code API для отправки задач.
- CLAUDE_API_KEY — ключ доступа (если требуется).

3) Пример task (tasks/example_project/task.example.json)
- Описывает цель, входные требования и простой тест (HTTP запрос).

4) Как использовать
- Установи зависимости: npm install axios
- Экспортируй переменные окружения: export CLAUDE_ENDPOINT=http://127.0.0.1:8080/v1/claude
- Запусти: node claude_orchestrator.js

5) Дальше
- Можно расширить: очередь задач, webhook обратного вызова, интеграция с git (создавать PR), автоматические тесты и rollback.

Если хочешь, я добавлю: package.json, шаблон CI (GitHub Actions) и пример интеграции с git (коммит/PR).