package com.example.ocr.domain.ocr;

import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
public class OcrService {

    public Mono<String> runOcr(String documentId) {
        // TODO: вызвать Tesseract и вернуть сырые результаты OCR
        return Mono.just("ocr-result-placeholder");
    }
}


