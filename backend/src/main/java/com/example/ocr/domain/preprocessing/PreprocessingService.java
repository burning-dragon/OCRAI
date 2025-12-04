package com.example.ocr.domain.preprocessing;

import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
public class PreprocessingService {

    public Mono<Void> preprocess(String documentId) {
        // TODO: реализовать пайплайн предобработки изображения
        return Mono.empty();
    }
}


