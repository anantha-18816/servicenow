package com.smartwell.service;

import com.smartwell.dto.AdminSummaryResponse;
import com.smartwell.dto.CountByLabelResponse;
import com.smartwell.dto.DepartmentStatsResponse;
import com.smartwell.entity.Category;
import com.smartwell.entity.Priority;
import com.smartwell.entity.RequestStatus;
import com.smartwell.repository.DepartmentRepository;
import com.smartwell.repository.SupportRequestRepository;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminAnalyticsService {

    private final SupportRequestRepository requestRepository;
    private final DepartmentRepository departmentRepository;

    public AdminAnalyticsService(SupportRequestRepository requestRepository, DepartmentRepository departmentRepository) {
        this.requestRepository = requestRepository;
        this.departmentRepository = departmentRepository;
    }

    @Transactional(readOnly = true)
    public AdminSummaryResponse getSummary() {
        AdminSummaryResponse r = new AdminSummaryResponse();
        r.setTotalRequests(requestRepository.count());
        r.setSubmittedRequests(requestRepository.countByStatus(RequestStatus.SUBMITTED));
        r.setUnderReviewRequests(requestRepository.countByStatus(RequestStatus.UNDER_REVIEW));
        r.setAssignedRequests(requestRepository.countByStatus(RequestStatus.ASSIGNED));
        r.setInProgressRequests(requestRepository.countByStatus(RequestStatus.IN_PROGRESS));
        r.setResolvedRequests(requestRepository.countByStatus(RequestStatus.RESOLVED));
        r.setCancelledRequests(requestRepository.countByStatus(RequestStatus.CANCELLED));
        r.setHighPriorityRequests(requestRepository.countByPriority(Priority.HIGH));
        r.setUrgentPriorityRequests(requestRepository.countByPriority(Priority.URGENT));
        r.setHumanReviewRequiredCount(requestRepository.countByHumanReviewRequiredTrue());
        return r;
    }

    @Transactional(readOnly = true)
    public List<CountByLabelResponse> getCategoryCounts() {
        Map<String, Long> map = new LinkedHashMap<>();
        for (Category c : Category.values()) map.put(c.name(), 0L);
        for (Object[] row : requestRepository.countGroupByCategory()) {
            Category c = (Category) row[0];
            Long count = (Long) row[1];
            if (c != null) map.put(c.name(), count);
        }
        List<CountByLabelResponse> out = new ArrayList<>();
        for (Map.Entry<String, Long> e : map.entrySet()) out.add(new CountByLabelResponse(e.getKey(), e.getValue()));
        return out;
    }

    @Transactional(readOnly = true)
    public List<CountByLabelResponse> getPriorityCounts() {
        Map<String, Long> map = new LinkedHashMap<>();
        for (Priority p : Priority.values()) map.put(p.name(), 0L);
        for (Object[] row : requestRepository.countGroupByPriority()) {
            Priority p = (Priority) row[0];
            Long count = (Long) row[1];
            if (p != null) map.put(p.name(), count);
        }
        List<CountByLabelResponse> out = new ArrayList<>();
        for (Map.Entry<String, Long> e : map.entrySet()) out.add(new CountByLabelResponse(e.getKey(), e.getValue()));
        return out;
    }

    @Transactional(readOnly = true)
    public List<DepartmentStatsResponse> getDepartmentCounts() {
        Map<String, DepartmentStatsResponse> map = new LinkedHashMap<>();
        departmentRepository.findAll().forEach(d -> map.put(d.getName(), new DepartmentStatsResponse(d.getName(), 0, 0)));
        // include any names not in dept table defensively
        for (Object[] row : requestRepository.countGroupBySuggestedDepartment()) {
            String name = (String) row[0];
            Long count = (Long) row[1];
            map.computeIfAbsent(name, n -> new DepartmentStatsResponse(n, 0, 0)).setSuggestedCount(count);
        }
        for (Object[] row : requestRepository.countGroupByAssignedDepartment()) {
            String name = (String) row[0];
            Long count = (Long) row[1];
            map.computeIfAbsent(name, n -> new DepartmentStatsResponse(n, 0, 0)).setAssignedCount(count);
        }
        return new ArrayList<>(map.values());
    }
}