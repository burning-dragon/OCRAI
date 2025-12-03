package com.example.ocr.domain.storage;

import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Mono;

public interface DocumentMetadataRepository extends ReactiveCrudRepository<DocumentMetadata, Long> {

    Mono<DocumentMetadata> findByExternalId(String externalId);
}


