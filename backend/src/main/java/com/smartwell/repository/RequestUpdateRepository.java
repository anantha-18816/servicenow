package com.smartwell.repository;

import com.smartwell.entity.RequestUpdate;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RequestUpdateRepository extends JpaRepository<RequestUpdate, Long> {
    List<RequestUpdate> findBySupportRequestIdOrderByCreatedAtDesc(Long supportRequestId);
}