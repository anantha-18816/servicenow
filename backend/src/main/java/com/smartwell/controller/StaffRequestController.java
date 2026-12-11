package com.smartwell.controller;

import com.smartwell.dto.AssignRequestDto;
import com.smartwell.dto.SupportRequestResponse;
import com.smartwell.dto.UpdateStatusDto;
import com.smartwell.entity.Category;
import com.smartwell.entity.RequestStatus;
import com.smartwell.security.UserPrincipal;
import com.smartwell.service.SupportRequestService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/staff/requests")
public class StaffRequestController {

    private final SupportRequestService requestService;

    public StaffRequestController(SupportRequestService requestService) {
        this.requestService = requestService;
    }

    @GetMapping
    public ResponseEntity<List<SupportRequestResponse>> list(
            @RequestParam(required = false) RequestStatus status,
            @RequestParam(required = false) Category category) {
        return ResponseEntity.ok(requestService.getForStaff(status, category));
    }

    @PatchMapping("/{id}/assignment")
    public ResponseEntity<SupportRequestResponse> assign(@PathVariable Long id,
                                                         @Valid @RequestBody AssignRequestDto dto,
                                                         @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(requestService.assignDepartment(id, dto, principal));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<SupportRequestResponse> updateStatus(@PathVariable Long id,
                                                               @Valid @RequestBody UpdateStatusDto dto,
                                                               @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(requestService.updateStatus(id, dto, principal));
    }
}