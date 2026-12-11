package com.smartwell.dto;

import com.smartwell.entity.RequestStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class UpdateStatusDto {

    @NotNull(message = "status is required")
    private RequestStatus status;

    @Size(max = 2000, message = "comment must be at most 2000 characters")
    private String comment;

    public RequestStatus getStatus() { return status; }
    public void setStatus(RequestStatus status) { this.status = status; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}