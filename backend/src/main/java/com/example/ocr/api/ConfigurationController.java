package com.example.ocr.api;

import com.example.ocr.domain.configuration.ConfigurationService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping(path = "/api/v1/configurations", produces = MediaType.APPLICATION_JSON_VALUE)
public class ConfigurationController {

    private final ConfigurationService configurationService;

    public ConfigurationController(ConfigurationService configurationService) {
        this.configurationService = configurationService;
    }

    @GetMapping
    public Flux<String> listConfigurations() {
        // заглушка: далее заменить на DTO и реальную модель
        return configurationService.listConfigurationIds();
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public Mono<Void> createConfiguration() {
        // заглушка: далее добавить тело запроса и валидацию
        return configurationService.createConfigurationPlaceholder();
    }
}


