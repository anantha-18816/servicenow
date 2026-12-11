package com.smartwell.dto;

import com.smartwell.entity.RequestStatus;
import java.time.Instant;

public class RequestUpdateResponse {
    private Long id;
    private RequestStatus previousStatus;
    private RequestStatus newStatus;
    private String comment;
    private String updatedBy;
    private Instant createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public RequestStatus getPreviousStatus() { return previousStatus; }
    public void setPreviousStatus(RequestStatus previousStatus) { this.previousStatus = previousStatus; }
    public RequestStatus getNewStatus() { return newStatus; }
    public void setNewStatus(RequestStatus newStatus) { this.newStatus = newStatus; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
    public String getUpdatedBy() { return updatedBy; }
    public void setUpdatedBy(String updatedBy) { this.updatedBy = updatedBy; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}