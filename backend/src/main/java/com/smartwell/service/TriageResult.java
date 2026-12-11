package com.smartwell.service;

import com.smartwell.entity.Department;
import com.smartwell.entity.Priority;

public class TriageResult {
    private final Department suggestedDepartment;
    private final Priority priority;
    private final boolean humanReviewRequired;
    private final String explanation;

    public TriageResult(Department suggestedDepartment, Priority priority, boolean humanReviewRequired, String explanation) {
        this.suggestedDepartment = suggestedDepartment;
        this.priority = priority;
        this.humanReviewRequired = humanReviewRequired;
        this.explanation = explanation;
    }

    public Department getSuggestedDepartment() { return suggestedDepartment; }
    public Priority getPriority() { return priority; }
    public boolean isHumanReviewRequired() { return humanReviewRequired; }
    public String getExplanation() { return explanation; }
}