package com.smartwell.dto;

import com.smartwell.entity.Category;
import com.smartwell.entity.Priority;
import com.smartwell.entity.RequestStatus;
import java.time.Instant;
import java.util.List;

public class SupportRequestResponse {
    private Long id;
    private String referenceNumber;
    private Long studentId;
    private String studentName;
    private String subject;
    private String description;
    private Category category;
    private DepartmentResponse suggestedDepartment;
    private DepartmentResponse assignedDepartment;
    private Priority priority;
    private RequestStatus status;
    private boolean humanReviewRequired;
    private Instant createdAt;
    private Instant updatedAt;
    private List<RequestUpdateResponse> updates;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getReferenceNumber() { return referenceNumber; }
    public void setReferenceNumber(String referenceNumber) { this.referenceNumber = referenceNumber; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }
    public DepartmentResponse getSuggestedDepartment() { return suggestedDepartment; }
    public void setSuggestedDepartment(DepartmentResponse suggestedDepartment) { this.suggestedDepartment = suggestedDepartment; }
    public DepartmentResponse getAssignedDepartment() { return assignedDepartment; }
    public void setAssignedDepartment(DepartmentResponse assignedDepartment) { this.assignedDepartment = assignedDepartment; }
    public Priority getPriority() { return priority; }
    public void setPriority(Priority priority) { this.priority = priority; }
    public RequestStatus getStatus() { return status; }
    public void setStatus(RequestStatus status) { this.status = status; }
    public boolean isHumanReviewRequired() { return humanReviewRequired; }
    public void setHumanReviewRequired(boolean humanReviewRequired) { this.humanReviewRequired = humanReviewRequired; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public List<RequestUpdateResponse> getUpdates() { return updates; }
    public void setUpdates(List<RequestUpdateResponse> updates) { this.updates = updates; }
}