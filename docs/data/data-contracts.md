## Data Contracts

### Конфигурация документа

```json
{
  "documentType": {
    "id": "string",
    "name": "string",
    "code": "string",
    "description": "string"
  },
  "regions": [
    {
      "id": "string",
      "name": "string",
      "type": "TEXT|NUMBER|DATE|AMOUNT",
      "coordinates": {
        "x": "number",
        "y": "number",
        "width": "number",
        "height": "number"
      },
      "validation": {
        "required": "boolean",
        "regex": "string",
        "minLength": "number",
        "maxLength": "number"
      },
      "postProcessing": {
        "regexExtract": "string",
        "regexReplace": ["pattern", "replacement"]
      }
    }
  ],
  "version": "string",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Результат распознавания

```json
{
  "documentId": "string",
  "documentType": "string",
  "status": "PROCESSING|COMPLETED|FAILED",
  "processedAt": "timestamp",
  "results": [
    {
      "regionId": "string",
      "regionName": "string",
      "value": "string",
      "confidence": "number",
      "validationStatus": "VALID|INVALID|WARNING"
    }
  ],
  "originalFileUrl": "string",
  "processedFileUrl": "string",
  "error": "string"
}
```

### Форматы сообщений брокера (пример JSON)

```json
{
  "eventType": "DOCUMENT_SUBMITTED",
  "documentId": "uuid",
  "documentType": "string",
  "fileKey": "s3://bucket/path/file.pdf",
  "metadata": {
    "sourceSystem": "string",
    "priority": "HIGH|NORMAL|LOW"
  },
  "callbackUrl": "https://.../webhook" 
}
```

```json
{
  "eventType": "DOCUMENT_PROCESSED",
  "documentId": "uuid",
  "status": "COMPLETED|FAILED",
  "resultsRef": "https://.../result",
  "error": "string|null",
  "timestamp": "timestamp"
}
```


