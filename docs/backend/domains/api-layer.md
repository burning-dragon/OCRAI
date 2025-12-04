## Домен: API и интеграционный слой

### Назначение
Предоставить внешним и внутренним клиентам единый реактивный REST API, а также обеспечить публикацию/прием сообщений через брокер.

### Основные функции
- Реализация REST эндпоинтов `/api/v1/documents/*` и `/api/v1/configurations/*`.
- Авторизация/аутентификация (JWT/OAuth2), rate limiting, аудит.
- Сериализация/десериализация данных по схемам из `docs/data/data-contracts.md`.
- Интеграция с Kafka/RabbitMQ (producers/consumers, DLQ, ретраи).

### Архитектура
- Spring WebFlux controllers + service layer (reactive).
- Валидация входных DTO, глобальная обработка ошибок.
- Наблюдаемость: логирование, трассировка (OpenTelemetry), метрики.

### Взаимодействия
- Направляет запросы в домены `document-intake`, `configuration-management`, `workflow-orchestration`.
- Получает результаты из `persistence-and-storage` для выдачи клиентам.
- Публикует события `DOCUMENT_SUBMITTED` и `DOCUMENT_PROCESSED`.

### Требования безопасности
- TLS 1.3, защитa от инъекций.
- Логирование действий пользователей.
- Возможность интеграции с внешними IAM/IDP.


