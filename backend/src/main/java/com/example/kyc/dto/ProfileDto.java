package com.example.kyc.dto;

import lombok.Data;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Data
public class ProfileDto {

    @NotBlank(message = "Email is required")
    @Email(message = "Format must be valid email")
    private String email;

    private String oldPassword;
    private String newPassword;
}
