## 4. Форматы данных

### 4.1. Конфигурация документа (JSON-схема)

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

### 4.2. Результат распознавания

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


