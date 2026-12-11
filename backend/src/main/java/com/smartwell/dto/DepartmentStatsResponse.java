package com.smartwell.dto;

public class DepartmentStatsResponse {
    private String department;
    private long suggestedCount;
    private long assignedCount;

    public DepartmentStatsResponse() {}
    public DepartmentStatsResponse(String department, long suggestedCount, long assignedCount) {
        this.department = department; this.suggestedCount = suggestedCount; this.assignedCount = assignedCount;
    }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public long getSuggestedCount() { return suggestedCount; }
    public void setSuggestedCount(long suggestedCount) { this.suggestedCount = suggestedCount; }
    public long getAssignedCount() { return assignedCount; }
    public void setAssignedCount(long assignedCount) { this.assignedCount = assignedCount; }
}