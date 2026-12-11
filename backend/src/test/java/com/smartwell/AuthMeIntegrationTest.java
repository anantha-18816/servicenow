package com.smartwell;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.smartwell.entity.Role;
import com.smartwell.entity.User;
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
class AuthMeIntegrationTest {

    @Autowired MockMvc mockMvc;
    @Autowired ObjectMapper objectMapper;
    @Autowired UserRepository userRepository;
    @Autowired PasswordEncoder passwordEncoder;

    @Value("${app.jwt.secret}")
    String jwtSecret;

    User student;
    User staff;
    User admin;
    String studentToken;
    String staffToken;
    String adminToken;

    @BeforeEach
    void setup() throws Exception {
        student = ensureUser("me.student@smartwell.edu", "Me Student", Role.STUDENT);
        staff = ensureUser("me.staff@smartwell.edu", "Me Staff", Role.STAFF);
        admin = ensureUser("me.admin@smartwell.edu", "Me Admin", Role.ADMIN);
        studentToken = login(student.getEmail());
        staffToken = login(staff.getEmail());
        adminToken = login(admin.getEmail());
    }

    @Test
    void me_withoutJwt_returns401() throws Exception {
        mockMvc.perform(get("/api/auth/me"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    void me_withInvalidJwt_returns401() throws Exception {
        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer not-a-real-token"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void me_withExpiredJwt_returns401() throws Exception {
        SecretKey key = Keys.hmacShaKeyFor(jwtSecret.getBytes(StandardCharsets.UTF_8));
        Instant past = Instant.now().minusSeconds(3600);
        String expired = Jwts.builder()
                .subject(student.getEmail())
                .claim("uid", student.getId())
                .claim("role", "STUDENT")
                .issuedAt(Date.from(past.minusSeconds(60)))
                .expiration(Date.from(past))
                .signWith(key)
                .compact();

        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer " + expired))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void me_withWronglySignedJwt_returns401() throws Exception {
        SecretKey wrongKey = Keys.hmacShaKeyFor("another-secret-that-is-long-enough-123456".getBytes(StandardCharsets.UTF_8));
        String wrongSigned = Jwts.builder()
                .subject(student.getEmail())
                .claim("uid", student.getId())
                .claim("role", "STUDENT")
                .issuedAt(Date.from(Instant.now()))
                .expiration(Date.from(Instant.now().plusSeconds(600)))
                .signWith(wrongKey)
                .compact();

        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer " + wrongSigned))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void me_withValidStudentJwt_returns200() throws Exception {
        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value(student.getEmail()))
                .andExpect(jsonPath("$.role").value("STUDENT"))
                .andExpect(jsonPath("$.id").value(student.getId()));
    }

    @Test
    void me_withValidStaffAndAdminJwt_returns200() throws Exception {
        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer " + staffToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("STAFF"));

        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("ADMIN"));
    }

    @Test
    void loginRegisterLogoutRemainPublic() throws Exception {
        String email = "public.flow@smartwell.edu";
        if (userRepository.findByEmail(email).isEmpty()) {
            mockMvc.perform(post("/api/auth/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("{\"fullName\":\"Public Flow\",\"email\":\""+email+"\",\"password\":\"TestPass!123\"}"))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.token").exists());
        }

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\""+email+"\",\"password\":\"TestPass!123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").exists());

        mockMvc.perform(post("/api/auth/logout"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Logged out successfully"));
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
        JsonNode node = objectMapper.readTree(result.getResponse().getContentAsString());
        return node.get("token").asText();
    }
}
