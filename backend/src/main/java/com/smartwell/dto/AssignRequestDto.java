package com.smartwell.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class AssignRequestDto {

    @NotNull(message = "departmentId is required")
    private Long departmentId;

    @Size(max = 2000, message = "comment must be at most 2000 characters")
    private String comment;

    public Long getDepartmentId() { return departmentId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}