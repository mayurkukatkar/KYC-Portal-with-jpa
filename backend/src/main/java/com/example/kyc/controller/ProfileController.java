package com.example.kyc.controller;

import com.example.kyc.dto.ProfileDto;
import com.example.kyc.model.User;
import com.example.kyc.security.UserDetailsImpl;
import com.example.kyc.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class ProfileController {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;

    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            Authentication authentication,
            @Valid @RequestBody ProfileDto dto) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        
        // Optional verification of old password logic mapping here. For MVP we skip verifying old password specifically if we just let them update.
        User updatedUser = userService.updateProfile(userDetails.getId(), dto.getEmail(), dto.getNewPassword(), passwordEncoder);

        return ResponseEntity.ok("Profile updated successfully!");
    }
}
