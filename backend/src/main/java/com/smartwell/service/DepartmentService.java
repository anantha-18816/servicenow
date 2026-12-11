package com.smartwell.service;

import com.smartwell.dto.DepartmentResponse;
import com.smartwell.entity.Department;
import com.smartwell.exception.ResourceNotFoundException;
import com.smartwell.repository.DepartmentRepository;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DepartmentService {
    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    @Transactional(readOnly = true)
    public List<DepartmentResponse> getActiveDepartments() {
        return departmentRepository.findByActiveTrueOrderByNameAsc().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Department getActiveById(Long id) {
        Department dept = departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found: " + id));
        if (!dept.isActive()) {
            throw new ResourceNotFoundException("Department is not active: " + id);
        }
        return dept;
    }

    public DepartmentResponse toResponse(Department d) {
        if (d == null) return null;
        return new DepartmentResponse(d.getId(), d.getName(), d.getDescription(), d.isActive());
    }
}