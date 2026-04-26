package com.example.kyc.service;

import com.example.kyc.dto.KycApplicationDto;
import com.example.kyc.dto.KycStatusUpdateDto;
import com.example.kyc.model.KycApplication;
import com.example.kyc.model.KycStatus;
import com.example.kyc.repository.KycApplicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class KycService {

    private final KycApplicationRepository kycRepository;

    public KycApplication submitApplication(String userId, KycApplicationDto dto) {
        // Check if user already has an application
        Optional<KycApplication> existing = kycRepository.findByUserId(userId);
        if (existing.isPresent()) {
            throw new IllegalStateException("User already has a KYC application");
        }

        KycApplication application = KycApplication.builder()
                .userId(userId)
                .kycType(dto.getKycType())
                .firstName(dto.getFirstName())
                .lastName(dto.getLastName())
                .dateOfBirth(dto.getDateOfBirth())
                .address(dto.getAddress())
                .documentId(dto.getDocumentId())
                .status(KycStatus.PENDING)
                .submittedAt(LocalDateTime.now())
                .build();

        return kycRepository.save(application);
    }

    public Optional<KycApplication> getApplicationByUserId(String userId) {
        return kycRepository.findByUserId(userId);
    }

    public Optional<KycApplication> getApplicationById(String id) {
        return kycRepository.findById(id);
    }

    public List<KycApplication> getAllApplications() {
        return kycRepository.findAll();
    }

    public List<KycApplication> getApplicationsByStatus(KycStatus status) {
        return kycRepository.findByStatus(status);
    }

    public KycApplication updateApplicationStatus(String applicationId, KycStatusUpdateDto dto) {
        KycApplication application = kycRepository.findById(applicationId)
                .orElseThrow(() -> new IllegalArgumentException("Application not found"));

        application.setStatus(dto.getStatus());
        application.setAdminComments(dto.getAdminComments());
        application.setReviewedAt(LocalDateTime.now());

        return kycRepository.save(application);
    }

    public KycApplication updateApplication(String userId, KycApplicationDto dto) {
        KycApplication application = kycRepository.findByUserId(userId)
                .orElseThrow(() -> new IllegalArgumentException("Application not found"));

        if (application.getStatus() != KycStatus.REJECTED) {
            throw new IllegalStateException("Only rejected applications can be updated");
        }

        application.setKycType(dto.getKycType());
        application.setFirstName(dto.getFirstName());
        application.setLastName(dto.getLastName());
        application.setDateOfBirth(dto.getDateOfBirth());
        application.setAddress(dto.getAddress());
        application.setDocumentId(dto.getDocumentId());
        application.setStatus(KycStatus.PENDING);
        application.setSubmittedAt(LocalDateTime.now());
        application.setAdminComments(null);

        return kycRepository.save(application);
    }

    public void withdrawApplication(String userId) {
        KycApplication application = kycRepository.findByUserId(userId)
                .orElseThrow(() -> new IllegalArgumentException("Application not found"));

        if (application.getStatus() == KycStatus.APPROVED) {
            throw new IllegalStateException("Approved applications cannot be withdrawn");
        }

        kycRepository.delete(application);
    }
}
