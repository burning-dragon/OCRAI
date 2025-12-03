## Backend Structure

Backend-домены выделены по основным этапам жизненного цикла документа и системным сервисам. Каждый домен описан в `docs/backend/domains/` и получает собственный план реализации.

| Домен | Ответственность | Детали |
| --- | --- | --- |
| Конфигурации документов | CRUD конфигураций, версии, кэширование | `domains/configuration-management.md` |
| Прием документов | API/ingest, загрузка файлов, валидация | `domains/document-intake.md` |
| Предобработка | Очистка изображений, ориентация, deskew | `domains/preprocessing-pipeline.md` |
| OCR-движок | Вызов Tesseract, настройка моделей, шардирование | `domains/ocr-execution.md` |
| Извлечение данных | Применение областей, постобработка, правила | `domains/data-extraction.md` |
| Валидация и качество | Проверки типов, отчетность, статусы | `domains/validation-and-quality.md` |
| Оркестрация | Статусы задач, workflow, брокер | `domains/workflow-orchestration.md` |
| Хранилища и БД | PostgreSQL схемы, S3-хранилище, версии файлов | `domains/persistence-and-storage.md` |
| API & интеграции | REST/WebFlux, сообщения, аутентификация | `domains/api-layer.md` |

Дополнительно см. `processing-core.md` для общего обзора сервисов обработки.


