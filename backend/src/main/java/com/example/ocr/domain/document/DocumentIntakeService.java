package com.example.ocr.domain.document;

import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
public class DocumentIntakeService {

    public Mono<String> acceptSingleDocument() {
        // TODO: реализовать прием файла, валидацию и регистрацию документа
        return Mono.just("document-id-placeholder");
    }
}


