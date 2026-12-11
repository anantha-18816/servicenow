package com.smartwell.service;

import com.smartwell.dto.AssignRequestDto;
import com.smartwell.dto.CreateRequestDto;
import com.smartwell.dto.DepartmentResponse;
import com.smartwell.dto.RequestUpdateResponse;
import com.smartwell.dto.SupportRequestResponse;
import com.smartwell.dto.UpdateStatusDto;
import com.smartwell.entity.Category;
import com.smartwell.entity.Department;
import com.smartwell.entity.RequestStatus;
import com.smartwell.entity.RequestUpdate;
import com.smartwell.entity.SupportRequest;
import com.smartwell.entity.User;
import com.smartwell.exception.BadRequestException;
import com.smartwell.exception.ForbiddenException;
import com.smartwell.exception.ResourceNotFoundException;
import com.smartwell.repository.RequestUpdateRepository;
import com.smartwell.repository.SupportRequestRepository;
import com.smartwell.repository.UserRepository;
import com.smartwell.security.UserPrincipal;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SupportRequestService {

    private final SupportRequestRepository requestRepository;
    private final RequestUpdateRepository updateRepository;
    private final UserRepository userRepository;
    private final DepartmentService departmentService;
    private final ReferenceNumberService referenceNumberService;
    private final TriageService triageService;

    public SupportRequestService(SupportRequestRepository requestRepository,
                                 RequestUpdateRepository updateRepository,
                                 UserRepository userRepository,
                                 DepartmentService departmentService,
                                 ReferenceNumberService referenceNumberService,
                                 TriageService triageService) {
        this.requestRepository = requestRepository;
        this.updateRepository = updateRepository;
        this.userRepository = userRepository;
        this.departmentService = departmentService;
        this.referenceNumberService = referenceNumberService;
        this.triageService = triageService;
    }

    @Transactional
    public SupportRequestResponse createRequest(CreateRequestDto dto, UserPrincipal principal) {
        User student = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        TriageResult triage = triageService.evaluate(dto.getSubject(), dto.getDescription(), dto.getCategory());

        SupportRequest request = new SupportRequest();
        request.setReferenceNumber(referenceNumberService.generate());
        request.setStudent(student);
        request.setSubject(dto.getSubject().trim());
        request.setDescription(dto.getDescription().trim());
        request.setCategory(dto.getCategory());
        request.setSuggestedDepartment(triage.getSuggestedDepartment());
        request.setPriority(triage.getPriority());
        request.setStatus(RequestStatus.SUBMITTED);
        request.setHumanReviewRequired(triage.isHumanReviewRequired());

        SupportRequest saved = requestRepository.save(request);

        RequestUpdate initial = new RequestUpdate();
        initial.setSupportRequest(saved);
        initial.setPreviousStatus(null);
        initial.setNewStatus(RequestStatus.SUBMITTED);
        initial.setComment("Request submitted.");
        updateRepository.save(initial);

        RequestUpdate triageUpdate = new RequestUpdate();
        triageUpdate.setSupportRequest(saved);
        triageUpdate.setPreviousStatus(RequestStatus.SUBMITTED);
        triageUpdate.setNewStatus(RequestStatus.SUBMITTED);
        triageUpdate.setComment("Triage assessment: " + triage.getExplanation());
        updateRepository.save(triageUpdate);

        return toResponse(saved, true);
    }

    @Transactional(readOnly = true)
    public SupportRequestResponse getById(Long id, UserPrincipal principal) {
        SupportRequest request = requestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Support request not found: " + id));
        assertCanView(request, principal);
        return toResponse(request, true);
    }

    @Transactional(readOnly = true)
    public SupportRequestResponse getByReference(String referenceNumber, UserPrincipal principal) {
        SupportRequest request = requestRepository.findByReferenceNumber(referenceNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Support request not found: " + referenceNumber));
        assertCanView(request, principal);
        return toResponse(request, true);
    }

    @Transactional(readOnly = true)
    public List<SupportRequestResponse> getByStudent(Long studentId, UserPrincipal principal) {
        if (principal.getRole() == com.smartwell.entity.Role.STUDENT && !principal.getId().equals(studentId)) {
            throw new ForbiddenException("Access denied");
        }
        if (!userRepository.existsById(studentId)) {
            throw new ResourceNotFoundException("Student not found: " + studentId);
        }
        return requestRepository.findByStudentIdOrderByCreatedAtDesc(studentId).stream()
                .map(r -> toResponse(r, false))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<SupportRequestResponse> getForStaff(RequestStatus status, Category category) {
        return requestRepository.findForStaff(status, category).stream()
                .map(r -> toResponse(r, false))
                .collect(Collectors.toList());
    }

    @Transactional
    public SupportRequestResponse assignDepartment(Long requestId, AssignRequestDto dto, UserPrincipal principal) {
        SupportRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Support request not found: " + requestId));
        Department department = departmentService.getActiveById(dto.getDepartmentId());
        User staff = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Staff user not found"));

        RequestStatus previous = request.getStatus();
        request.setAssignedDepartment(department);
        if (request.getStatus() == RequestStatus.SUBMITTED || request.getStatus() == RequestStatus.UNDER_REVIEW) {
            request.setStatus(RequestStatus.ASSIGNED);
        }
        SupportRequest saved = requestRepository.save(request);

        RequestUpdate update = new RequestUpdate();
        update.setSupportRequest(saved);
        update.setUpdatedBy(staff);
        update.setPreviousStatus(previous);
        update.setNewStatus(saved.getStatus());
        update.setComment(buildComment("Assigned to department: " + department.getName(), dto.getComment()));
        updateRepository.save(update);

        return toResponse(saved, true);
    }

    @Transactional
    public SupportRequestResponse updateStatus(Long requestId, UpdateStatusDto dto, UserPrincipal principal) {
        SupportRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Support request not found: " + requestId));
        if (dto.getStatus() == null) {
            throw new BadRequestException("status is required");
        }
        User staff = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Staff user not found"));
        RequestStatus previous = request.getStatus();
        request.setStatus(dto.getStatus());
        SupportRequest saved = requestRepository.save(request);

        RequestUpdate update = new RequestUpdate();
        update.setSupportRequest(saved);
        update.setUpdatedBy(staff);
        update.setPreviousStatus(previous);
        update.setNewStatus(dto.getStatus());
        update.setComment(dto.getComment() != null && !dto.getComment().isBlank() ? dto.getComment().trim() : "Status updated.");
        updateRepository.save(update);

        return toResponse(saved, true);
    }

    private void assertCanView(SupportRequest request, UserPrincipal principal) {
        if (principal.getRole() == com.smartwell.entity.Role.STUDENT) {
            if (!request.getStudent().getId().equals(principal.getId())) {
                throw new ForbiddenException("Access denied");
            }
        }
        // STAFF and ADMIN can view
    }

    private String buildComment(String base, String extra) {
        if (extra == null || extra.isBlank()) return base;
        return base + " | " + extra.trim();
    }

    public SupportRequestResponse toResponse(SupportRequest r, boolean includeUpdates) {
        SupportRequestResponse dto = new SupportRequestResponse();
        dto.setId(r.getId());
        dto.setReferenceNumber(r.getReferenceNumber());
        dto.setStudentId(r.getStudent().getId());
        dto.setStudentName(r.getStudent().getFullName());
        dto.setSubject(r.getSubject());
        dto.setDescription(r.getDescription());
        dto.setCategory(r.getCategory());
        dto.setSuggestedDepartment(toDept(r.getSuggestedDepartment()));
        dto.setAssignedDepartment(toDept(r.getAssignedDepartment()));
        dto.setPriority(r.getPriority());
        dto.setStatus(r.getStatus());
        dto.setHumanReviewRequired(r.isHumanReviewRequired());
        dto.setCreatedAt(r.getCreatedAt());
        dto.setUpdatedAt(r.getUpdatedAt());
        if (includeUpdates) {
            List<RequestUpdate> updates = updateRepository.findBySupportRequestIdOrderByCreatedAtDesc(r.getId());
            dto.setUpdates(updates.stream().map(this::toUpdateResponse).collect(Collectors.toList()));
        }
        return dto;
    }

    private RequestUpdateResponse toUpdateResponse(RequestUpdate u) {
        RequestUpdateResponse dto = new RequestUpdateResponse();
        dto.setId(u.getId());
        dto.setPreviousStatus(u.getPreviousStatus());
        dto.setNewStatus(u.getNewStatus());
        dto.setComment(u.getComment());
        dto.setUpdatedBy(u.getUpdatedBy() != null ? u.getUpdatedBy().getFullName() : "System");
        dto.setCreatedAt(u.getCreatedAt());
        return dto;
    }

    private DepartmentResponse toDept(Department d) {
        if (d == null) return null;
        return new DepartmentResponse(d.getId(), d.getName(), d.getDescription(), d.isActive());
    }
}