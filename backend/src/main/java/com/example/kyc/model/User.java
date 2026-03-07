package com.example.kyc.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "users")
public class User {

    @Id
    private String id;

    private String username;
    private String password; // In a real app, this should be encrypted
    private String email;
    private Role role; // ROLE_USER or ROLE_ADMIN

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
