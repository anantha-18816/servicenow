package com.smartwell;

import static org.assertj.core.api.Assertions.assertThat;

import com.smartwell.entity.Category;
import com.smartwell.entity.Department;
import com.smartwell.entity.Priority;
import com.smartwell.entity.RequestStatus;
import com.smartwell.entity.Role;
import com.smartwell.entity.SupportRequest;
import com.smartwell.entity.User;
import com.smartwell.repository.DepartmentRepository;
import com.smartwell.repository.SupportRequestRepository;
import com.smartwell.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

@DataJpaTest
class RepositoryPersistenceTest {

    @Autowired UserRepository userRepository;
    @Autowired DepartmentRepository departmentRepository;
    @Autowired SupportRequestRepository supportRequestRepository;

    @Test
    void persistsRequestWithRelations() {
        User student = new User();
        student.setFullName("Persist Student");
        student.setEmail("persist.student@smartwell.edu");
        student.setRole(Role.STUDENT);
        student = userRepository.save(student);

        Department dept = new Department();
        dept.setName("Test Dept");
        dept.setDescription("desc");
        dept.setActive(true);
        dept = departmentRepository.save(dept);

        SupportRequest req = new SupportRequest();
        req.setReferenceNumber("SWR-TEST-000001");
        req.setStudent(student);
        req.setSubject("Subject");
        req.setDescription("Description");
        req.setCategory(Category.ACADEMIC);
        req.setPriority(Priority.MEDIUM);
        req.setStatus(RequestStatus.SUBMITTED);
        req.setSuggestedDepartment(dept);
        req.setHumanReviewRequired(true);
        req = supportRequestRepository.saveAndFlush(req);

        SupportRequest found = supportRequestRepository.findByReferenceNumber("SWR-TEST-000001").orElseThrow();
        assertThat(found.getStudent().getId()).isEqualTo(student.getId());
        assertThat(found.getSuggestedDepartment().getName()).isEqualTo("Test Dept");
        assertThat(found.getCreatedAt()).isNotNull();
    }
}