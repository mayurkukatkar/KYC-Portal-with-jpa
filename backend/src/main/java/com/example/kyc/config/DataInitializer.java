package com.example.kyc.config;

import com.example.kyc.model.Role;
import com.example.kyc.model.User;
import com.example.kyc.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check if an admin user already exists
        boolean adminExists = userRepository.findAll().stream()
                .anyMatch(user -> user.getRole() == Role.ROLE_ADMIN);

        if (!adminExists) {
            User adminUser = User.builder()
                    .username("admin")
                    .email("admin@trustportal.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ROLE_ADMIN)
                    .createdAt(LocalDateTime.now())
                    .build();

            userRepository.save(adminUser);
            System.out.println("Default admin user created successfully! Username: admin | Password: admin123");
        }
    }
}
