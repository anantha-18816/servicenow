package com.smartwell.dto;

public class AdminSummaryResponse {
    private long totalRequests;
    private long submittedRequests;
    private long underReviewRequests;
    private long assignedRequests;
    private long inProgressRequests;
    private long resolvedRequests;
    private long cancelledRequests;
    private long highPriorityRequests;
    private long urgentPriorityRequests;
    private long humanReviewRequiredCount;

    public long getTotalRequests() { return totalRequests; }
    public void setTotalRequests(long totalRequests) { this.totalRequests = totalRequests; }
    public long getSubmittedRequests() { return submittedRequests; }
    public void setSubmittedRequests(long submittedRequests) { this.submittedRequests = submittedRequests; }
    public long getUnderReviewRequests() { return underReviewRequests; }
    public void setUnderReviewRequests(long underReviewRequests) { this.underReviewRequests = underReviewRequests; }
    public long getAssignedRequests() { return assignedRequests; }
    public void setAssignedRequests(long assignedRequests) { this.assignedRequests = assignedRequests; }
    public long getInProgressRequests() { return inProgressRequests; }
    public void setInProgressRequests(long inProgressRequests) { this.inProgressRequests = inProgressRequests; }
    public long getResolvedRequests() { return resolvedRequests; }
    public void setResolvedRequests(long resolvedRequests) { this.resolvedRequests = resolvedRequests; }
    public long getCancelledRequests() { return cancelledRequests; }
    public void setCancelledRequests(long cancelledRequests) { this.cancelledRequests = cancelledRequests; }
    public long getHighPriorityRequests() { return highPriorityRequests; }
    public void setHighPriorityRequests(long highPriorityRequests) { this.highPriorityRequests = highPriorityRequests; }
    public long getUrgentPriorityRequests() { return urgentPriorityRequests; }
    public void setUrgentPriorityRequests(long urgentPriorityRequests) { this.urgentPriorityRequests = urgentPriorityRequests; }
    public long getHumanReviewRequiredCount() { return humanReviewRequiredCount; }
    public void setHumanReviewRequiredCount(long humanReviewRequiredCount) { this.humanReviewRequiredCount = humanReviewRequiredCount; }
}