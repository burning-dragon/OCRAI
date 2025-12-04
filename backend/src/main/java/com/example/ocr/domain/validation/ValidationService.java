package com.example.ocr.domain.validation;

import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
public class ValidationService {

    public Mono<String> validate(String documentId) {
        // TODO: проверить обязательные поля, типы и пользовательские правила
        return Mono.just("validation-result-placeholder");
    }
}


