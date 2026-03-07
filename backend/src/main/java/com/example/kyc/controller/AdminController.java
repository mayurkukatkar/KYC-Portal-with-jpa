package com.example.kyc.controller;

import com.example.kyc.dto.KycStatusUpdateDto;
import com.example.kyc.model.KycApplication;
import com.example.kyc.model.KycStatus;
import com.example.kyc.service.KycService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/kyc")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final KycService kycService;

    @GetMapping
    public ResponseEntity<List<KycApplication>> getAllApplications() {
        return ResponseEntity.ok(kycService.getAllApplications());
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<KycApplication>> getApplicationsByStatus(@PathVariable KycStatus status) {
        return ResponseEntity.ok(kycService.getApplicationsByStatus(status));
    }

    @PostMapping("/{applicationId}/status")
    public ResponseEntity<KycApplication> updateApplicationStatus(
            @PathVariable String applicationId,
            @Valid @RequestBody KycStatusUpdateDto dto) {

        KycApplication updatedApplication = kycService.updateApplicationStatus(applicationId, dto);
        return ResponseEntity.ok(updatedApplication);
    }
}
