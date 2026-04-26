package com.example.kyc.repository;

import com.example.kyc.model.KycApplication;
import com.example.kyc.model.KycStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface KycApplicationRepository extends JpaRepository<KycApplication, String> {
    Optional<KycApplication> findByUserId(String userId);

    List<KycApplication> findByStatus(KycStatus status);
}
