package com.careercompass.config;

import com.careercompass.model.User;
import com.careercompass.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Seeds default admin and teacher users on startup (skips if they already exist).
 * Passwords are BCrypt-encoded at runtime so they always match.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedUser("Authorized Admin", "admin@school.com", "admin123", User.Role.ADMIN);
        seedUser("Teacher One", "teacher@school.com", "teacher123", User.Role.TEACHER);
    }

    @SuppressWarnings("null")
    private void seedUser(String name, String email, String rawPassword, User.Role role) {
        if (userRepository.existsByEmail(email)) {
            log.info("User {} already exists, skipping seed.", email);
            return;
        }
        User user = User.builder()
                .name(name)
                .email(email)
                .password(passwordEncoder.encode(rawPassword))
                .role(role)
                .build();
        userRepository.save(user);
        log.info("Seeded {} user: {}", role, email);
    }
}
