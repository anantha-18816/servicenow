package com.smartwell.controller;

import com.smartwell.dto.AdminSummaryResponse;
import com.smartwell.dto.CountByLabelResponse;
import com.smartwell.dto.DepartmentStatsResponse;
import com.smartwell.service.AdminAnalyticsService;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/dashboard")
public class AdminAnalyticsController {

    private final AdminAnalyticsService analyticsService;

    public AdminAnalyticsController(AdminAnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/summary")
    public ResponseEntity<AdminSummaryResponse> summary() {
        return ResponseEntity.ok(analyticsService.getSummary());
    }

    @GetMapping("/categories")
    public ResponseEntity<List<CountByLabelResponse>> categories() {
        return ResponseEntity.ok(analyticsService.getCategoryCounts());
    }

    @GetMapping("/departments")
    public ResponseEntity<List<DepartmentStatsResponse>> departments() {
        return ResponseEntity.ok(analyticsService.getDepartmentCounts());
    }

    @GetMapping("/priorities")
    public ResponseEntity<List<CountByLabelResponse>> priorities() {
        return ResponseEntity.ok(analyticsService.getPriorityCounts());
    }
}