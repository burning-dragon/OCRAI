package com.example.ocr.api;

import com.example.ocr.domain.document.DocumentIntakeService;
import com.example.ocr.domain.workflow.WorkflowService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping(path = "/api/v1/documents", produces = MediaType.APPLICATION_JSON_VALUE)
public class DocumentController {

    private final DocumentIntakeService documentIntakeService;
    private final WorkflowService workflowService;

    public DocumentController(DocumentIntakeService documentIntakeService,
                              WorkflowService workflowService) {
        this.documentIntakeService = documentIntakeService;
        this.workflowService = workflowService;
    }

    @PostMapping(path = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Mono<String> uploadSingle() {
        // заглушка: далее добавить прием файла и метаданных
        return documentIntakeService.acceptSingleDocument();
    }

    @GetMapping("/{id}/status")
    public Mono<String> getStatus(@PathVariable String id) {
        return workflowService.getDocumentStatus(id);
    }

    @GetMapping("/{id}/result")
    public Mono<String> getResult(@PathVariable String id) {
        return workflowService.getDocumentResult(id);
    }
}


