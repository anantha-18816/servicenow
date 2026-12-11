package com.smartwell.config;

import com.smartwell.entity.Department;
import com.smartwell.entity.Role;
import com.smartwell.entity.User;
import com.smartwell.repository.DepartmentRepository;
import com.smartwell.repository.UserRepository;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {
    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    @Bean
    CommandLineRunner seedData(DepartmentRepository departmentRepository,
                               UserRepository userRepository,
                               PasswordEncoder passwordEncoder,
                               @Value("${app.seed.demo-password:DemoPass!123}") String demoPassword) {
        return args -> {
            seedDepartments(departmentRepository);
            seedDemoUsers(userRepository, passwordEncoder, demoPassword);
        };
    }

    private void seedDepartments(DepartmentRepository repo) {
        List<DepartmentSeed> seeds = List.of(
                new DepartmentSeed("Academic Support", "Course advising, extensions, academic skills, and study support."),
                new DepartmentSeed("Counselling and Wellbeing", "Wellbeing support and counselling referrals (human-reviewed)."),
                new DepartmentSeed("Financial Aid", "Fees, hardship support, payments, and financial guidance."),
                new DepartmentSeed("Accessibility Services", "Accessibility adjustments, assistive support, and inclusion services."),
                new DepartmentSeed("Accommodation Support", "Housing, residence issues, and accommodation guidance."),
                new DepartmentSeed("General Student Services", "General enquiries and routing to the right student service.")
        );
        for (DepartmentSeed seed : seeds) {
            repo.findByNameIgnoreCase(seed.name()).orElseGet(() -> {
                Department d = new Department();
                d.setName(seed.name());
                d.setDescription(seed.description());
                d.setActive(true);
                log.info("Seeding department: {}", seed.name());
                return repo.save(d);
            });
        }
    }

    private void seedDemoUsers(UserRepository repo, PasswordEncoder passwordEncoder, String demoPassword) {
        seedUser(repo, passwordEncoder, "Demo Student", "student.demo@smartwell.edu", Role.STUDENT, demoPassword);
        seedUser(repo, passwordEncoder, "Demo Staff", "staff.demo@smartwell.edu", Role.STAFF, demoPassword);
        seedUser(repo, passwordEncoder, "Demo Admin", "admin.demo@smartwell.edu", Role.ADMIN, demoPassword);
    }

    private void seedUser(UserRepository repo, PasswordEncoder passwordEncoder, String name, String email, Role role, String demoPassword) {
        User u = repo.findByEmail(email).orElse(null);
        if (u == null) {
            User created = new User();
            created.setFullName(name);
            created.setEmail(email);
            created.setRole(role);
            created.setPasswordHash(passwordEncoder.encode(demoPassword));
            repo.save(created);
            log.info("Seeded demo user: {} ({})", email, role);
            return;
        }
        // Preserve existing user data; only set password hash if missing (legacy DB rows).
        if (u.getPasswordHash() == null || u.getPasswordHash().isBlank()) {
            u.setPasswordHash(passwordEncoder.encode(demoPassword));
            repo.save(u);
            log.info("Updated demo user password hash: {}", email);
        }
    }

    private record DepartmentSeed(String name, String description) {}
}