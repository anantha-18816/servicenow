package com.smartwell;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.smartwell.entity.Category;
import com.smartwell.entity.Priority;
import com.smartwell.entity.Role;
import com.smartwell.entity.SupportRequest;
import com.smartwell.entity.User;
import com.smartwell.repository.DepartmentRepository;
import com.smartwell.repository.SupportRequestRepository;
import com.smartwell.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
class SecurityAndAdminIntegrationTest {

    @Autowired MockMvc mockMvc;
    @Autowired ObjectMapper objectMapper;
    @Autowired UserRepository userRepository;
    @Autowired SupportRequestRepository supportRequestRepository;
    @Autowired DepartmentRepository departmentRepository;
    @Autowired PasswordEncoder passwordEncoder;

    User studentA;
    User studentB;
    User staff;
    User admin;
    String studentAToken;
    String studentBToken;
    String staffToken;
    String adminToken;

    @BeforeEach
    void setup() throws Exception {
        studentA = ensureUser("student.a@smartwell.edu", "Student A", Role.STUDENT);
        studentB = ensureUser("student.b@smartwell.edu", "Student B", Role.STUDENT);
        staff = ensureUser("staff.a@smartwell.edu", "Staff A", Role.STAFF);
        admin = ensureUser("admin.a@smartwell.edu", "Admin A", Role.ADMIN);
        studentAToken = login(studentA.getEmail());
        studentBToken = login(studentB.getEmail());
        staffToken = login(staff.getEmail());
        adminToken = login(admin.getEmail());
    }

    @Test
    void login_success_and_invalidCredentials() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"student.a@smartwell.edu\",\"password\":\"TestPass!123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token", not(emptyString())))
                .andExpect(jsonPath("$.user.role").value("STUDENT"));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"student.a@smartwell.edu\",\"password\":\"wrongpass\"}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void register_assignsStudentRole_and_hashesPassword() throws Exception {
        String email = "new.student@smartwell.edu";
        // cleanup if exists from previous runs
        userRepository.findByEmail(email).ifPresent(u -> { /* keep */ });

        if (userRepository.findByEmail(email).isEmpty()) {
            mockMvc.perform(post("/api/auth/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("{\"fullName\":\"New Student\",\"email\":\""+email+"\",\"password\":\"TestPass!123\"}"))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.user.role").value("STUDENT"))
                    .andExpect(jsonPath("$.token", not(emptyString())));
        }
        User saved = userRepository.findByEmail(email).orElseThrow();
        assertThat(saved.getRole()).isEqualTo(Role.STUDENT);
        assertThat(saved.getPasswordHash()).isNotBlank();
        assertThat(saved.getPasswordHash()).isNotEqualTo("TestPass!123");
    }

    @Test
    void student_canAccessOwn_butNotOthersRequest() throws Exception {
        long ownId = createRequestAs(studentAToken);

        mockMvc.perform(get("/api/requests/" + ownId)
                        .header("Authorization", "Bearer " + studentAToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(ownId));

        mockMvc.perform(get("/api/requests/" + ownId)
                        .header("Authorization", "Bearer " + studentBToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void student_blockedFromStaffAndAdminApis() throws Exception {
        mockMvc.perform(get("/api/staff/requests")
                        .header("Authorization", "Bearer " + studentAToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/dashboard/summary")
                        .header("Authorization", "Bearer " + studentAToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void staff_canAccessStaffApis_butBlockedFromAdmin() throws Exception {
        mockMvc.perform(get("/api/staff/requests")
                        .header("Authorization", "Bearer " + staffToken))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/admin/dashboard/summary")
                        .header("Authorization", "Bearer " + staffToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void admin_canAccessAnalytics_and_summaryAccurate() throws Exception {
        // seed a known request
        long id = createRequestAs(studentAToken);
        SupportRequest r = supportRequestRepository.findById(id).orElseThrow();
        r.setPriority(Priority.URGENT);
        r.setHumanReviewRequired(true);
        supportRequestRepository.save(r);

        mockMvc.perform(get("/api/admin/dashboard/summary")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalRequests", greaterThanOrEqualTo(1)))
                .andExpect(jsonPath("$.urgentPriorityRequests", greaterThanOrEqualTo(1)))
                .andExpect(jsonPath("$.humanReviewRequiredCount", greaterThanOrEqualTo(1)));

        mockMvc.perform(get("/api/admin/dashboard/categories")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", not(empty())));

        mockMvc.perform(get("/api/admin/dashboard/departments")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].department", not(emptyString())));

        mockMvc.perform(get("/api/admin/dashboard/priorities")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].label", hasItems("LOW","MEDIUM","HIGH","URGENT")));
    }

    @Test
    void protectedEndpoint_requiresAuth() throws Exception {
        mockMvc.perform(get("/api/staff/requests"))
                .andExpect(status().isUnauthorized());
    }

    private long createRequestAs(String token) throws Exception {
        String body = "{\"subject\":\"Help\",\"description\":\"Need help with a course issue.\",\"category\":\"ACADEMIC\"}";
        MvcResult result = mockMvc.perform(post("/api/requests")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andReturn();
        JsonNode node = objectMapper.readTree(result.getResponse().getContentAsString());
        return node.get("id").asLong();
    }

    private User ensureUser(String email, String name, Role role) {
        return userRepository.findByEmail(email).map(u -> {
            if (u.getPasswordHash() == null) {
                u.setPasswordHash(passwordEncoder.encode("TestPass!123"));
                u = userRepository.save(u);
            }
            return u;
        }).orElseGet(() -> {
            User u = new User();
            u.setFullName(name);
            u.setEmail(email);
            u.setRole(role);
            u.setPasswordHash(passwordEncoder.encode("TestPass!123"));
            return userRepository.save(u);
        });
    }

    private String login(String email) throws Exception {
        MvcResult result = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"" + email + "\",\"password\":\"TestPass!123\"}"))
                .andExpect(status().isOk())
                .andReturn();
        return objectMapper.readTree(result.getResponse().getContentAsString()).get("token").asText();
    }
}
