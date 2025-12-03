package com.example.ocr.domain.extraction;

import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
public class DataExtractionService {

    public Mono<String> extractStructuredData(String documentId) {
        // TODO: применить области конфигурации и постобработку к OCR-результатам
        return Mono.just("extraction-result-placeholder");
    }
}


