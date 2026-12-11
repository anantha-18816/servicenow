package com.smartwell.controller;

import com.smartwell.dto.CreateRequestDto;
import com.smartwell.dto.SupportRequestResponse;
import com.smartwell.security.UserPrincipal;
import com.smartwell.service.SupportRequestService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class RequestController {

    private final SupportRequestService requestService;

    public RequestController(SupportRequestService requestService) {
        this.requestService = requestService;
    }

    @PostMapping("/requests")
    public ResponseEntity<SupportRequestResponse> create(@Valid @RequestBody CreateRequestDto dto,
                                                         @AuthenticationPrincipal UserPrincipal principal) {
        SupportRequestResponse created = requestService.createRequest(dto, principal);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/requests/{id}")
    public ResponseEntity<SupportRequestResponse> getById(@PathVariable Long id,
                                                         @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(requestService.getById(id, principal));
    }

    @GetMapping("/requests/reference/{referenceNumber}")
    public ResponseEntity<SupportRequestResponse> getByReference(@PathVariable String referenceNumber,
                                                                 @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(requestService.getByReference(referenceNumber, principal));
    }

    @GetMapping("/students/{studentId}/requests")
    public ResponseEntity<List<SupportRequestResponse>> getByStudent(@PathVariable Long studentId,
                                                                     @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(requestService.getByStudent(studentId, principal));
    }
}