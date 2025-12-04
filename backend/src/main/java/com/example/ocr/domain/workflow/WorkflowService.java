package com.example.ocr.domain.workflow;

import com.example.ocr.domain.extraction.DataExtractionService;
import com.example.ocr.domain.ocr.OcrService;
import com.example.ocr.domain.preprocessing.PreprocessingService;
import com.example.ocr.domain.validation.ValidationService;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
public class WorkflowService {

    private final PreprocessingService preprocessingService;
    private final OcrService ocrService;
    private final DataExtractionService dataExtractionService;
    private final ValidationService validationService;

    public WorkflowService(PreprocessingService preprocessingService,
                           OcrService ocrService,
                           DataExtractionService dataExtractionService,
                           ValidationService validationService) {
        this.preprocessingService = preprocessingService;
        this.ocrService = ocrService;
        this.dataExtractionService = dataExtractionService;
        this.validationService = validationService;
    }

    public Mono<String> getDocumentStatus(String documentId) {
        // TODO: прочитать статус из хранилища/очереди
        return Mono.just("PROCESSING");
    }

    public Mono<String> getDocumentResult(String documentId) {
        // TODO: прочитать результат из хранилища
        return Mono.just("result-placeholder");
    }

    public Mono<Void> runPipeline(String documentId) {
        // очень упрощенный реактивный пайплайн по доменам
        return preprocessingService.preprocess(documentId)
                .then(ocrService.runOcr(documentId))
                .flatMap(ignored -> dataExtractionService.extractStructuredData(documentId))
                .flatMap(ignored -> validationService.validate(documentId))
                .then();
    }
}


