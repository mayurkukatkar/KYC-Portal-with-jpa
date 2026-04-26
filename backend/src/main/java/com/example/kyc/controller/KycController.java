package com.example.kyc.controller;

import com.example.kyc.dto.KycApplicationDto;
import com.example.kyc.model.KycApplication;
import com.example.kyc.service.KycService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import com.example.kyc.security.UserDetailsImpl;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/kyc")
@RequiredArgsConstructor
public class KycController {

    private final KycService kycService;

    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    @PostMapping("/submit")
    public ResponseEntity<KycApplication> submitApplication(
            Authentication authentication,
            @Valid @RequestBody KycApplicationDto dto) {

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        KycApplication application = kycService.submitApplication(userDetails.getId(), dto);
        return new ResponseEntity<>(application, HttpStatus.CREATED);
    }

    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    @GetMapping("/status")
    public ResponseEntity<KycApplication> getApplicationStatus(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return kycService.getApplicationByUserId(userDetails.getId())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/status/id/{id}")
    public ResponseEntity<KycApplication> getApplicationStatusById(@PathVariable String id) {
        return kycService.getApplicationById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasRole('USER')")
    @PutMapping("/update")
    public ResponseEntity<KycApplication> updateApplication(
            Authentication authentication,
            @Valid @RequestBody KycApplicationDto dto) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        KycApplication application = kycService.updateApplication(userDetails.getId(), dto);
        return ResponseEntity.ok(application);
    }

    @PreAuthorize("hasRole('USER')")
    @DeleteMapping("/withdraw")
    public ResponseEntity<Void> withdrawApplication(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        kycService.withdrawApplication(userDetails.getId());
        return ResponseEntity.ok().build();
    }
}
