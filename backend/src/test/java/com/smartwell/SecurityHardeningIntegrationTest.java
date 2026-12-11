package com.smartwell;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.smartwell.entity.Role;
import com.smartwell.entity.User;
import com.smartwell.repository.RequestUpdateRepository;
import com.smartwell.repository.SupportRequestRepository;
import com.smartwell.repository.UserRepository;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;
import javax.crypto.SecretKey;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
class SecurityHardeningIntegrationTest {

    @Autowired MockMvc mockMvc;
    @Autowired ObjectMapper objectMapper;
    @Autowired UserRepository userRepository;
    @Autowired SupportRequestRepository supportRequestRepository;
    @Autowired RequestUpdateRepository requestUpdateRepository;
    @Autowired PasswordEncoder passwordEncoder;

    @Value("${app.jwt.secret}")
    String jwtSecret;

    User studentA;
    User studentB;
    User staff;
    String studentAToken;
    String studentBToken;
    String staffToken;

    @BeforeEach
    void setup() throws Exception {
        studentA = ensureUser("hardening.student.a@smartwell.edu", "Student A", Role.STUDENT);
        studentB = ensureUser("hardening.student.b@smartwell.edu", "Student B", Role.STUDENT);
        staff = ensureUser("hardening.staff@smartwell.edu", "Staff User", Role.STAFF);
        studentAToken = login(studentA.getEmail());
        studentBToken = login(studentB.getEmail());
        staffToken = login(staff.getEmail());
    }

    @Test
    void expiredJwt_isRejected() throws Exception {
        SecretKey key = Keys.hmacShaKeyFor(jwtSecret.getBytes(StandardCharsets.UTF_8));
        Instant past = Instant.now().minusSeconds(3600);
        String expired = Jwts.builder()
                .subject(studentA.getEmail())
                .claim("uid", studentA.getId())
                .claim("role", "STUDENT")
                .issuedAt(Date.from(past.minusSeconds(60)))
                .expiration(Date.from(past))
                .signWith(key)
                .compact();

        mockMvc.perform(get("/api/students/" + studentA.getId() + "/requests")
                        .header("Authorization", "Bearer " + expired))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void tamperedJwt_isRejected() throws Exception {
        String tampered = studentAToken + "tampered";
        mockMvc.perform(get("/api/students/" + studentA.getId() + "/requests")
                        .header("Authorization", "Bearer " + tampered))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void wronglySignedJwt_isRejected() throws Exception {
        SecretKey wrongKey = Keys.hmacShaKeyFor("another-secret-that-is-long-enough-123456".getBytes(StandardCharsets.UTF_8));
        String wrongSigned = Jwts.builder()
                .subject(studentA.getEmail())
                .claim("uid", studentA.getId())
                .claim("role", "STUDENT")
                .issuedAt(Date.from(Instant.now()))
                .expiration(Date.from(Instant.now().plusSeconds(600)))
                .signWith(wrongKey)
                .compact();

        mockMvc.perform(get("/api/students/" + studentA.getId() + "/requests")
                        .header("Authorization", "Bearer " + wrongSigned))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void studentCannotAccessOtherStudentsRequestByReference() throws Exception {
        String body = "{\"subject\":\"Ref test\",\"description\":\"Need help with a course issue reference.\",\"category\":\"ACADEMIC\"}";
        MvcResult result = mockMvc.perform(post("/api/requests")
                        .header("Authorization", "Bearer " + studentAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andReturn();
        String reference = objectMapper.readTree(result.getResponse().getContentAsString()).get("referenceNumber").asText();

        mockMvc.perform(get("/api/requests/reference/" + reference)
                        .header("Authorization", "Bearer " + studentBToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void staffAuditUsesAuthenticatedStaffIdentity() throws Exception {
        String body = "{\"subject\":\"Audit test\",\"description\":\"Need assignment for audit identity check.\",\"category\":\"ACADEMIC\"}";
        MvcResult result = mockMvc.perform(post("/api/requests")
                        .header("Authorization", "Bearer " + studentAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andReturn();
        JsonNode created = objectMapper.readTree(result.getResponse().getContentAsString());
        long requestId = created.get("id").asLong();

        // get a department id
        MvcResult deps = mockMvc.perform(get("/api/departments"))
                .andExpect(status().isOk())
                .andReturn();
        JsonNode depArr = objectMapper.readTree(deps.getResponse().getContentAsString());
        long deptId = depArr.get(0).get("id").asLong();

        mockMvc.perform(patch("/api/staff/requests/" + requestId + "/assignment")
                        .header("Authorization", "Bearer " + staffToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"departmentId\":" + deptId + ",\"comment\":\"routing\"}"))
                .andExpect(status().isOk());

        mockMvc.perform(patch("/api/staff/requests/" + requestId + "/status")
                        .header("Authorization", "Bearer " + staffToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"IN_PROGRESS\",\"comment\":\"working\"}"))
                .andExpect(status().isOk());

        var updates = requestUpdateRepository.findBySupportRequestIdOrderByCreatedAtDesc(requestId);
        assertThat(updates).isNotEmpty();
        assertThat(updates.stream().filter(u -> u.getUpdatedBy() != null).count()).isGreaterThanOrEqualTo(2);
        assertThat(updates.stream().filter(u -> u.getUpdatedBy() != null)
                .allMatch(u -> u.getUpdatedBy().getId().equals(staff.getId()))).isTrue();
    }

    @Test
    void registrationCannotCreatePrivilegedRole_evenIfRoleFieldSubmitted() throws Exception {
        String email = "privilege.attempt@smartwell.edu";
        userRepository.findByEmail(email).ifPresent(u -> {});

        if (userRepository.findByEmail(email).isEmpty()) {
            mockMvc.perform(post("/api/auth/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("{\"fullName\":\"Bad Actor\",\"email\":\""+email+"\",\"password\":\"TestPass!123\",\"role\":\"ADMIN\"}"))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.user.role").value("STUDENT"));
        }
        User saved = userRepository.findByEmail(email).orElseThrow();
        assertThat(saved.getRole()).isEqualTo(Role.STUDENT);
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
