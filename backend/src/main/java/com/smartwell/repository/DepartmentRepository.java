package com.smartwell.repository;

import com.smartwell.entity.Department;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
    Optional<Department> findByNameIgnoreCase(String name);
    List<Department> findByActiveTrueOrderByNameAsc();
}