package com.smartwell.repository;

import com.smartwell.entity.Category;
import com.smartwell.entity.Priority;
import com.smartwell.entity.RequestStatus;
import com.smartwell.entity.SupportRequest;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface SupportRequestRepository extends JpaRepository<SupportRequest, Long> {
    Optional<SupportRequest> findByReferenceNumber(String referenceNumber);
    boolean existsByReferenceNumber(String referenceNumber);
    List<SupportRequest> findByStudentIdOrderByCreatedAtDesc(Long studentId);
    List<SupportRequest> findByStatusOrderByCreatedAtDesc(RequestStatus status);
    List<SupportRequest> findByAssignedDepartmentIdOrderByCreatedAtDesc(Long departmentId);
    List<SupportRequest> findTop20ByOrderByCreatedAtDesc();

    @Query("SELECT r FROM SupportRequest r " +
            "WHERE (:status IS NULL OR r.status = :status) " +
            "AND (:category IS NULL OR r.category = :category) " +
            "ORDER BY r.createdAt DESC")
    List<SupportRequest> findForStaff(@Param("status") RequestStatus status,
                                      @Param("category") Category category);

    long countByStatus(RequestStatus status);
    long countByPriority(Priority priority);
    long countByHumanReviewRequiredTrue();

    @Query("SELECT r.category, COUNT(r) FROM SupportRequest r GROUP BY r.category")
    List<Object[]> countGroupByCategory();

    @Query("SELECT r.priority, COUNT(r) FROM SupportRequest r GROUP BY r.priority")
    List<Object[]> countGroupByPriority();

    @Query("SELECT d.name, COUNT(r) FROM SupportRequest r JOIN r.suggestedDepartment d GROUP BY d.name")
    List<Object[]> countGroupBySuggestedDepartment();

    @Query("SELECT d.name, COUNT(r) FROM SupportRequest r JOIN r.assignedDepartment d GROUP BY d.name")
    List<Object[]> countGroupByAssignedDepartment();
}