package com.smartwell.dto;

public class CountByLabelResponse {
    private String label;
    private long count;

    public CountByLabelResponse() {}
    public CountByLabelResponse(String label, long count) { this.label = label; this.count = count; }
    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }
    public long getCount() { return count; }
    public void setCount(long count) { this.count = count; }
}