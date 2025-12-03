package com.example.ocr.domain.configuration;

import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
public class ConfigurationService {

    public Flux<String> listConfigurationIds() {
        // TODO: заменить на вызов репозитория и возврат DTO
        return Flux.empty();
    }

    public Mono<Void> createConfigurationPlaceholder() {
        // TODO: сохранить конфигурацию документа
        return Mono.empty();
    }
}


