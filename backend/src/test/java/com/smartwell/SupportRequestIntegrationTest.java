package com.smartwell;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.smartwell.entity.Role;
import com.smartwell.entity.User;
import com.smartwell.repository.DepartmentRepository;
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
class SupportRequestIntegrationTest {

    @Autowired MockMvc mockMvc;
    @Autowired ObjectMapper objectMapper;
    @Autowired UserRepository userRepository;
    @Autowired DepartmentRepository departmentRepository;
    @Autowired PasswordEncoder passwordEncoder;

    User student;
    User staff;
    String studentToken;
    String staffToken;

    @BeforeEach
    void setUp() throws Exception {
        student = ensureUser("integration.student@smartwell.edu", "Integration Student", Role.STUDENT);
        staff = ensureUser("integration.staff@smartwell.edu", "Integration Staff", Role.STAFF);
        studentToken = loginAndGetToken(student.getEmail(), "TestPass!123");
        staffToken = loginAndGetToken(staff.getEmail(), "TestPass!123");
    }

    @Test
    void createRequest_returnsCreatedWithReferenceAndTriage() throws Exception {
        String body = "{" +
                "\"subject\":\"Need help with timetable\"," +
                "\"description\":\"I am struggling to register for my modules and need guidance.\"," +
                "\"category\":\"ACADEMIC\"}";

        mockMvc.perform(post("/api/requests")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.referenceNumber", startsWith("SWR-")))
                .andExpect(jsonPath("$.status").value("SUBMITTED"))
                .andExpect(jsonPath("$.studentId").value(student.getId()))
                .andExpect(jsonPath("$.priority").value("MEDIUM"))
                .andExpect(jsonPath("$.humanReviewRequired").value(false))
                .andExpect(jsonPath("$.suggestedDepartment.name").value("Academic Support"))
                .andExpect(jsonPath("$.updates", hasSize(2)));
    }

    @Test
    void createRequest_validationError() throws Exception {
        String body = "{\"subject\":\"\",\"description\":\"\"}";
        mockMvc.perform(post("/api/requests")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Validation failed"))
                .andExpect(jsonPath("$.details", not(empty())));
    }

    @Test
    void getById_and_getByReference() throws Exception {
        long id = createSampleRequest("Test subject", "This is a test support request description with enough detail.", "OTHER");
        MvcResult get = mockMvc.perform(get("/api/requests/" + id)
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(id))
                .andExpect(jsonPath("$.referenceNumber", not(emptyString())))
                .andReturn();
        String ref = objectMapper.readTree(get.getResponse().getContentAsString()).get("referenceNumber").asText();

        mockMvc.perform(get("/api/requests/reference/" + ref)
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(id));
    }

    @Test
    void getMissingRequest_returns404() throws Exception {
        mockMvc.perform(get("/api/requests/999999")
                        .header("Authorization", "Bearer " + staffToken))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message", containsString("not found")));
    }

    @Test
    void studentHistory_returnsRequests() throws Exception {
        createSampleRequest("History subject", "History description long enough.", "OTHER");
        mockMvc.perform(get("/api/students/" + student.getId() + "/requests")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", not(empty())))
                .andExpect(jsonPath("$[0].studentId").value(student.getId()));
    }

    @Test
    void staffList_filtersByStatus() throws Exception {
        createSampleRequest("Filter subject", "Filter description long enough.", "OTHER");
        mockMvc.perform(get("/api/staff/requests").param("status", "SUBMITTED")
                        .header("Authorization", "Bearer " + staffToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].status", everyItem(is("SUBMITTED"))));
    }

    @Test
    void assignDepartment_and_updateStatus() throws Exception {
        long id = createSampleRequest("Assign subject", "Assign description long enough.", "ACADEMIC");
        Long deptId = departmentRepository.findByNameIgnoreCase("Academic Support").orElseThrow().getId();

        mockMvc.perform(patch("/api/staff/requests/" + id + "/assignment")
                        .header("Authorization", "Bearer " + staffToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"departmentId\":" + deptId + ",\"comment\":\"Routed to academic team\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.assignedDepartment.id").value(deptId))
                .andExpect(jsonPath("$.status").value("ASSIGNED"));

        mockMvc.perform(patch("/api/staff/requests/" + id + "/status")
                        .header("Authorization", "Bearer " + staffToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"IN_PROGRESS\",\"comment\":\"Advisor reviewing\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("IN_PROGRESS"))
                .andExpect(jsonPath("$.updates.length()", greaterThanOrEqualTo(3)));
    }

    @Test
    void invalidStatusValue_returnsBadRequest() throws Exception {
        long id = createSampleRequest("Bad status", "Description long enough.", "OTHER");
        mockMvc.perform(patch("/api/staff/requests/" + id + "/status")
                        .header("Authorization", "Bearer " + staffToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"NOT_A_STATUS\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void triage_setsWellbeingToHumanReviewAndSuggestedDept() throws Exception {
        String body = "{" +
                "\"subject\":\"Feeling overwhelmed\"," +
                "\"description\":\"I need support with stress and wellbeing.\"," +
                "\"category\":\"WELLBEING\"}";

        mockMvc.perform(post("/api/requests")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.category").value("WELLBEING"))
                .andExpect(jsonPath("$.suggestedDepartment.name").value("Counselling and Wellbeing"))
                .andExpect(jsonPath("$.priority").value("MEDIUM"))
                .andExpect(jsonPath("$.humanReviewRequired").value(true));
    }

    @Test
    void triage_detectsUrgentSafetyIndicators() throws Exception {
        String body = "{" +
                "\"subject\":\"Need help\"," +
                "\"description\":\"I feel unsafe right now and need immediate danger support.\"," +
                "\"category\":\"OTHER\"}";

        mockMvc.perform(post("/api/requests")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.priority").value("URGENT"))
                .andExpect(jsonPath("$.humanReviewRequired").value(true))
                .andExpect(jsonPath("$.suggestedDepartment.name").value("General Student Services"));
    }

    @Test
    void triage_detectsHighDeadlineIndicators() throws Exception {
        String body = "{" +
                "\"subject\":\"Assignment deadline today\"," +
                "\"description\":\"My submission is overdue and I need an extension.\"," +
                "\"category\":\"ACADEMIC\"}";

        mockMvc.perform(post("/api/requests")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.priority").value("HIGH"))
                .andExpect(jsonPath("$.humanReviewRequired").value(true))
                .andExpect(jsonPath("$.suggestedDepartment.name").value("Academic Support"));
    }

    private long createSampleRequest(String subject, String description, String category) throws Exception {
        String body = "{" +
                "\"subject\":\"" + subject + "\"," +
                "\"description\":\"" + description + "\"," +
                "\"category\":\"" + category + "\"}";
        MvcResult result = mockMvc.perform(post("/api/requests")
                        .header("Authorization", "Bearer " + studentToken)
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
                return userRepository.save(u);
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

    private String loginAndGetToken(String email, String password) throws Exception {
        MvcResult result = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"" + email + "\",\"password\":\"" + password + "\"}"))
                .andExpect(status().isOk())
                .andReturn();
        return objectMapper.readTree(result.getResponse().getContentAsString()).get("token").asText();
    }
}